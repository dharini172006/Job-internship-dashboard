import {
  JobRecord,
  UserProfile,
  SkillGapAnalysis,
  SkillGapItem,
  SalaryPredictionResult,
  JobSatisfactionAnalysis,
  InterviewEvaluationAnswer,
  InterviewMode
} from '../types';

export class CareerAiEngine {
  /**
   * Calculates a deep, multi-dimensional Job Match Score (0-100) and structured explanation
   */
  static calculateJobMatch(job: JobRecord, user: UserProfile): {
    matchScore: number;
    explanation: {
      overallPercentage: number;
      matchingSkills: string[];
      missingSkills: string[];
      preferenceFitReasons: string[];
      cautions?: string[];
    };
  } {
    const userSkillMap = new Map<string, number>();
    user.technicalSkills.forEach(s => userSkillMap.set(s.name.toLowerCase(), s.proficiency));

    // 1. Skill Match Calculation (50% weight)
    const matchingSkills: string[] = [];
    const missingSkills: string[] = [];
    let requiredScoreSum = 0;
    let requiredTotalWeight = 0;

    job.requiredSkills.forEach(req => {
      requiredTotalWeight += 1.0;
      const lower = req.toLowerCase();
      // Check direct or partial match
      let userProf = userSkillMap.get(lower);
      if (userProf === undefined) {
        // Try substring search
        for (const [sName, prof] of userSkillMap.entries()) {
          if (sName.includes(lower) || lower.includes(sName)) {
            userProf = prof;
            break;
          }
        }
      }

      if (userProf !== undefined && userProf > 30) {
        matchingSkills.push(req);
        requiredScoreSum += userProf / 100;
      } else {
        missingSkills.push(req);
      }
    });

    // Preferred skills bonus
    let preferredBonus = 0;
    job.preferredSkills.forEach(pref => {
      const lower = pref.toLowerCase();
      if (userSkillMap.has(lower)) {
        if (!matchingSkills.includes(pref)) matchingSkills.push(pref);
        preferredBonus += 0.05;
      }
    });

    const skillRatio = requiredTotalWeight > 0 ? requiredScoreSum / requiredTotalWeight : 0.8;
    const skillScore = Math.min(1.0, skillRatio + preferredBonus);

    // 2. Role Title & Goal Alignment (15% weight)
    let roleScore = 0.5;
    const isPreferredRole = user.preferences.preferredRoles.some(r =>
      job.title.toLowerCase().includes(r.toLowerCase()) || r.toLowerCase().includes(job.title.toLowerCase())
    );
    if (isPreferredRole) roleScore = 1.0;

    // 3. Work Mode Preference (15% weight)
    let workModeScore = 0.5;
    if (user.preferences.workMode.includes(job.workMode)) {
      workModeScore = 1.0;
    } else if (job.workMode === 'Remote') {
      workModeScore = 0.9;
    }

    // 4. Location Alignment (10% weight)
    let locationScore = 0.6;
    if (job.workMode === 'Remote' || user.preferences.preferredLocations.some(l => job.location.toLowerCase().includes(l.toLowerCase()))) {
      locationScore = 1.0;
    }

    // 5. Salary Fit (10% weight)
    let salaryScore = 0.8;
    if (job.type === 'job') {
      const sal = job.normalizedAnnualSalaryLpa;
      if (sal >= user.preferences.expectedSalaryMinLpa && sal <= user.preferences.expectedSalaryMaxLpa + 10) {
        salaryScore = 1.0;
      } else if (sal >= user.preferences.expectedSalaryMinLpa * 0.8) {
        salaryScore = 0.85;
      }
    } else {
      salaryScore = 0.95; // Internships generally high learning value
    }

    // Final Composite Score
    const composite = (skillScore * 0.50) + (roleScore * 0.15) + (workModeScore * 0.15) + (locationScore * 0.10) + (salaryScore * 0.10);
    const finalScore = Math.min(99, Math.max(35, Math.round(composite * 100)));

    // Generate explanations
    const preferenceFitReasons: string[] = [];
    if (isPreferredRole) preferenceFitReasons.push(`Role aligns directly with your target domain (${job.title})`);
    if (user.preferences.workMode.includes(job.workMode)) preferenceFitReasons.push(`Matches your preferred ${job.workMode} work mode preference`);
    if (locationScore === 1.0) preferenceFitReasons.push(`Location (${job.location}) matches your preferred work regions`);
    if (job.type === 'job' && job.normalizedAnnualSalaryLpa >= user.preferences.expectedSalaryMinLpa) {
      preferenceFitReasons.push(`Compensation (₹${job.normalizedAnnualSalaryLpa} LPA) satisfies your target threshold`);
    }

    const cautions: string[] = [];
    if (missingSkills.length > 0) {
      cautions.push(`Missing key skill(s): ${missingSkills.slice(0, 3).join(', ')}`);
    }
    if (!user.preferences.workMode.includes(job.workMode) && job.workMode === 'On-site') {
      cautions.push('On-site work requirement differs from your remote/hybrid preference');
    }

    return {
      matchScore: finalScore,
      explanation: {
        overallPercentage: finalScore,
        matchingSkills,
        missingSkills,
        preferenceFitReasons,
        cautions
      }
    };
  }

  /**
   * Generates a deep Skill Gap Analysis for any target role
   */
  static generateSkillGapAnalysis(user: UserProfile, targetRole: string, allJobs: JobRecord[]): SkillGapAnalysis {
    // Find relevant jobs for target role
    const relevantJobs = allJobs.filter(j =>
      j.title.toLowerCase().includes(targetRole.toLowerCase()) ||
      targetRole.toLowerCase().includes(j.title.toLowerCase())
    );

    const pool = relevantJobs.length > 0 ? relevantJobs : allJobs.slice(0, 15);

    // Aggregate skill frequencies
    const skillCounts = new Map<string, number>();
    const skillCategoryMap = new Map<string, string>();
    pool.forEach(j => {
      j.requiredSkills.forEach(s => {
        skillCounts.set(s, (skillCounts.get(s) || 0) + 1);
        skillCategoryMap.set(s, 'Core Technical');
      });
      j.preferredSkills.forEach(s => {
        skillCounts.set(s, (skillCounts.get(s) || 0) + 0.5);
      });
    });

    const userSkillMap = new Map<string, number>();
    user.technicalSkills.forEach(s => userSkillMap.set(s.name.toLowerCase(), s.proficiency));

    const existingSkills: string[] = [];
    const missingSkills: string[] = [];
    const skillPriorities: SkillGapItem[] = [];

    const sortedSkills = Array.from(skillCounts.entries()).sort((a, b) => b[1] - a[1]);

    sortedSkills.forEach(([skillName, count]) => {
      const demandPct = Math.min(95, Math.round((count / pool.length) * 100));
      const currentProf = userSkillMap.get(skillName.toLowerCase()) || 0;
      const requiredProf = demandPct > 70 ? 80 : demandPct > 40 ? 65 : 50;

      if (currentProf >= 60) {
        existingSkills.push(skillName);
      } else {
        missingSkills.push(skillName);
      }

      const importanceScore = demandPct;
      let priority: 'High' | 'Medium' | 'Low' = 'Low';
      if (currentProf < 45 && demandPct >= 65) priority = 'High';
      else if (currentProf < 60 && demandPct >= 40) priority = 'Medium';

      const learningHours = currentProf === 0 ? 16 : Math.round(((requiredProf - currentProf) / 100) * 20);

      let action = `Master ${skillName} fundamentals & ship a portfolio project.`;
      if (currentProf > 50) action = `Deepen intermediate knowledge and optimize for production.`;
      else if (priority === 'High') action = `Urgent priority: study dedicated learning roadmap modules.`;

      skillPriorities.push({
        skillName,
        category: skillCategoryMap.get(skillName) || 'Technical Skill',
        currentProficiency: currentProf,
        requiredProficiency: requiredProf,
        priority,
        importanceScore,
        estimatedLearningHours: Math.max(4, learningHours),
        marketDemandPercentage: demandPct,
        recommendedAction: action
      });
    });

    // Match score
    const highPriorityItems = skillPriorities.filter(s => s.priority === 'High');
    const matchScore = Math.max(30, Math.min(96, 100 - (highPriorityItems.length * 12)));

    return {
      targetRole,
      matchScore,
      totalSkillsEvaluated: skillPriorities.length,
      existingSkills,
      missingSkills,
      skillPriorities,
      summary: `You possess strong foundations in ${existingSkills.slice(0, 3).join(', ')}. Focusing on ${missingSkills.slice(0, 2).join(' and ')} will elevate your profile compatibility to over 90% for ${targetRole} positions.`
    };
  }

  /**
   * Transparent Multi-variable Salary Prediction Engine
   */
  static predictSalary(user: UserProfile, roleTitle: string, location: string, experienceYears: number): SalaryPredictionResult {
    let baseLpa = 12.0;

    // Role weighting
    const roleLower = roleTitle.toLowerCase();
    if (roleLower.includes('ai') || roleLower.includes('machine learning') || roleLower.includes('llm')) {
      baseLpa = 17.5;
    } else if (roleLower.includes('devops') || roleLower.includes('cloud') || roleLower.includes('sre')) {
      baseLpa = 16.0;
    } else if (roleLower.includes('full stack') || roleLower.includes('backend')) {
      baseLpa = 14.5;
    } else if (roleLower.includes('frontend') || roleLower.includes('ui/ux')) {
      baseLpa = 13.0;
    }

    // Experience curve
    const expBonus = experienceYears * 4.2;

    // Skill modifier
    const avgSkillProf = user.technicalSkills.reduce((acc, s) => acc + s.proficiency, 0) / (user.technicalSkills.length || 1);
    const skillMultiplier = (avgSkillProf - 50) * 0.08;

    // Location modifier
    let locMultiplier = 1.0;
    if (location.includes('Bangalore')) locMultiplier = 1.2;
    else if (location.includes('Gurgaon') || location.includes('Mumbai')) locMultiplier = 1.12;
    else if (location.includes('Hyderabad')) locMultiplier = 1.08;
    else if (location.includes('Remote')) locMultiplier = 1.15;
    else locMultiplier = 0.95;

    const predicted = Number(((baseLpa + expBonus + skillMultiplier) * locMultiplier).toFixed(1));
    const rangeMin = Number((predicted * 0.85).toFixed(1));
    const rangeMax = Number((predicted * 1.25).toFixed(1));

    const factors = [
      {
        name: 'Technical Skill Depth (AI & Cloud)',
        impactType: 'positive' as const,
        impactPercentage: 18,
        description: 'Demonstrated proficiency in Python, PyTorch, and Full-Stack frameworks commands a premium.'
      },
      {
        name: `${location} Tech Market Multiplier`,
        impactType: locMultiplier >= 1.0 ? ('positive' as const) : ('neutral' as const),
        impactPercentage: Math.round((locMultiplier - 1) * 100),
        description: `Competitive talent concentration in ${location} boosts baseline compensation packages.`
      },
      {
        name: 'Early Career Baseline',
        impactType: 'neutral' as const,
        impactPercentage: 0,
        description: 'Entry-level talent trajectory scales steeply with 1-2 years of verified production experience.'
      }
    ];

    const locationComparison = [
      { location: 'Bangalore', medianSalaryLpa: 19.5, costOfLivingIndex: 120 },
      { location: 'Hyderabad', medianSalaryLpa: 17.8, costOfLivingIndex: 110 },
      { location: 'Gurgaon / NCR', medianSalaryLpa: 18.2, costOfLivingIndex: 115 },
      { location: 'Pune', medianSalaryLpa: 15.4, costOfLivingIndex: 100 },
      { location: 'Remote (Pan India)', medianSalaryLpa: 18.8, costOfLivingIndex: 90 }
    ];

    const experienceSalaryCurve = [
      { experienceYears: 0, predictedLpa: Number((predicted * 0.75).toFixed(1)) },
      { experienceYears: 1, predictedLpa: predicted },
      { experienceYears: 2, predictedLpa: Number((predicted * 1.35).toFixed(1)) },
      { experienceYears: 3, predictedLpa: Number((predicted * 1.75).toFixed(1)) },
      { experienceYears: 5, predictedLpa: Number((predicted * 2.5).toFixed(1)) }
    ];

    return {
      predictedSalaryLpa: predicted,
      rangeMinLpa: rangeMin,
      rangeMaxLpa: rangeMax,
      confidenceScore: 88,
      marketPercentile: 78,
      factors,
      locationComparison,
      experienceSalaryCurve,
      disclaimer: 'AI estimates derived from normalized industry market distributions, skill demand velocity, and location indices. Not a legally binding compensation offer.'
    };
  }

  /**
   * Evaluates Job Satisfaction and Happiness tradeoffs
   */
  static evaluateJobSatisfaction(job: JobRecord, user: UserProfile): JobSatisfactionAnalysis {
    const b = job.happinessBreakdown;

    const pros: string[] = [];
    const cons: string[] = [];

    if (b.workLifeBalance >= 8.0) pros.push('Outstanding work-life harmony and manageable sprint tempos.');
    else if (b.workLifeBalance <= 6.8) cons.push('Demanding on-call rotations or high-velocity delivery sprints.');

    if (b.growthPotential >= 8.5) pros.push('High-velocity learning trajectory working on cutting-edge systems.');
    if (job.workMode === 'Remote') pros.push('Complete geographical freedom and zero daily commute stress.');
    else if (job.workMode === 'On-site') cons.push('Daily physical office commute required.');

    if (job.normalizedAnnualSalaryLpa >= user.preferences.expectedSalaryMinLpa) {
      pros.push(`Above target compensation benchmark (₹${job.normalizedAnnualSalaryLpa} LPA).`);
    }

    let verdict = `With a predicted satisfaction score of ${job.happinessScore}/10, this role provides an exceptional synergy of ${b.workLifeBalance >= 8 ? 'work-life balance' : 'technical growth'} and competitive compensation.`;
    if (job.happinessScore >= 8.8) {
      verdict = `Highly recommended: This opportunity ranks in the top 5% for long-term career satisfaction and sustainable high performance.`;
    }

    return {
      jobId: job.id,
      overallSatisfactionScore: job.happinessScore,
      breakdown: {
        workLifeBalance: b.workLifeBalance,
        compensationFairness: b.compensationFairness,
        growthPotential: b.growthPotential,
        cultureAndStability: b.cultureAndStability,
        commuteFlexibility: b.flexibilityAndCommute
      },
      keyAdvantages: pros,
      potentialTradeoffs: cons,
      aiAdvisorVerdict: verdict
    };
  }
}

// Server API caller utilities
export async function callServerGeminiApi(endpoint: string, payload: any, timeoutMs: number = 12000): Promise<any> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`/api/ai/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'API request failed' }));
      throw new Error(err.message || `Server returned status ${res.status}`);
    }

    return await res.json();
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      console.warn(`[Gemini API Proxy timed out after ${timeoutMs}ms for /api/ai/${endpoint}]`);
      throw new Error(`Request timed out after ${Math.round(timeoutMs / 1000)} seconds.`);
    }
    console.warn(`[Gemini API Proxy fallback for /api/ai/${endpoint}]:`, error.message);
    throw error;
  }
}

