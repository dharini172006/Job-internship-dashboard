import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { StructuredResumeData, ResumeOptimizationResult } from '../types';

export async function exportResumeToPdf(elementId: string = 'resume-document-root', filename: string = 'Optimized_Resume.pdf'): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element #${elementId} not found for PDF export.`);
    return false;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    const cleanFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    pdf.save(cleanFilename);
    return true;
  } catch (err) {
    console.error('PDF export failed:', err);
    // Fallback: trigger print dialog
    window.print();
    return false;
  }
}

export function exportResumeToDocx(
  data: StructuredResumeData,
  isOptimized: boolean = false,
  optimizationResult?: ResumeOptimizationResult | null,
  filename: string = 'Optimized_Resume.docx'
): boolean {
  try {
    const summary = isOptimized && optimizationResult?.optimizedSummary ? optimizationResult.optimizedSummary : data.summary;
    const skills = isOptimized && optimizationResult?.optimizedSkills && optimizationResult.optimizedSkills.length > 0
      ? optimizationResult.optimizedSkills
      : data.skills;
    const experiences = isOptimized && optimizationResult?.optimizedExperience && optimizationResult.optimizedExperience.length > 0
      ? optimizationResult.optimizedExperience
      : data.experience;
    const projects = isOptimized && optimizationResult?.optimizedProjects && optimizationResult.optimizedProjects.length > 0
      ? optimizationResult.optimizedProjects
      : data.projects;

    const content = `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>${data.name} - Resume</title>
<style>
  body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; line-height: 1.35; color: #111827; }
  h1 { font-size: 20pt; font-weight: bold; margin-bottom: 2pt; text-align: center; color: #0f172a; }
  .headline { font-size: 11pt; text-align: center; color: #334155; margin-bottom: 4pt; }
  .contact { font-size: 9.5pt; text-align: center; color: #64748b; margin-bottom: 14pt; border-bottom: 1pt solid #cbd5e1; padding-bottom: 6pt; }
  h2 { font-size: 12pt; font-weight: bold; text-transform: uppercase; border-bottom: 1pt solid #94a3b8; padding-bottom: 2pt; margin-top: 12pt; margin-bottom: 4pt; color: #1e293b; }
  .item-header { font-weight: bold; font-size: 10.5pt; }
  .item-sub { font-style: italic; font-size: 9.5pt; color: #475569; }
  ul { margin-top: 3pt; margin-bottom: 6pt; padding-left: 18pt; }
  li { font-size: 10pt; margin-bottom: 2pt; }
</style>
</head>
<body>
  <h1>${data.name}</h1>
  <div class="headline">${data.headline}</div>
  <div class="contact">
    ${data.email} | ${data.phone} | ${data.location} | ${data.linkedin || ''}
  </div>

  ${summary ? `<h2>Professional Summary</h2><p>${summary}</p>` : ''}

  ${skills.length > 0 ? `<h2>Core Competencies & Technologies</h2><p><strong>Technical Skills:</strong> ${skills.join(' • ')}</p>` : ''}

  ${experiences.length > 0 ? `<h2>Professional Experience</h2>
    ${experiences.map(e => `
      <div style="margin-bottom: 8pt;">
        <table style="width: 100%;">
          <tr>
            <td class="item-header">${e.title}</td>
            <td style="text-align: right; font-size: 9.5pt; color: #64748b;">${e.startDate} – ${e.endDate}</td>
          </tr>
          <tr>
            <td class="item-sub" colspan="2">${e.company} ${e.location ? `• ${e.location}` : ''}</td>
          </tr>
        </table>
        <ul>
          ${e.bulletPoints.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `).join('')}
  ` : ''}

  ${projects.length > 0 ? `<h2>Engineering Projects</h2>
    ${projects.map(p => `
      <div style="margin-bottom: 8pt;">
        <div class="item-header">${p.title} ${p.technologies && p.technologies.length > 0 ? `<span style="font-weight: normal; font-size: 9.5pt; color: #475569;">(${p.technologies.join(', ')})</span>` : ''}</div>
        <ul>
          ${p.bulletPoints.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `).join('')}
  ` : ''}

  ${data.education.length > 0 ? `<h2>Education</h2>
    ${data.education.map(ed => `
      <table style="width: 100%; margin-bottom: 4pt;">
        <tr>
          <td class="item-header">${ed.degree} in ${ed.fieldOfStudy}</td>
          <td style="text-align: right; font-size: 9.5pt; color: #64748b;">${ed.graduationYear}</td>
        </tr>
        <tr>
          <td class="item-sub" colspan="2">${ed.institution} ${ed.gradeGpa ? `(${ed.gradeGpa})` : ''}</td>
        </tr>
      </table>
    `).join('')}
  ` : ''}

  ${data.certifications && data.certifications.length > 0 ? `<h2>Certifications</h2>
    <ul>
      ${data.certifications.map(c => `<li><strong>${c.title}</strong> — ${c.issuer} (${c.issueDate})</li>`).join('')}
    </ul>
  ` : ''}
</body>
</html>
    `;

    const blob = new Blob([content], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename.endsWith('.docx') ? filename : `${filename}.docx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (err) {
    console.error('DOCX export failed:', err);
    return false;
  }
}
