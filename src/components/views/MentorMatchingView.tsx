import React, { useState } from 'react';
import {
  Users,
  Sparkles,
  Star,
  Building,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { Mentor, UserProfile } from '../../types';
import { INITIAL_MENTORS } from '../../data/mockDataset';

interface MentorMatchingViewProps {
  userProfile: UserProfile;
  isHighContrast: boolean;
}

export const MentorMatchingView: React.FC<MentorMatchingViewProps> = ({
  userProfile,
  isHighContrast
}) => {
  const [mentors, setMentors] = useState<Mentor[]>(INITIAL_MENTORS);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Calculate dynamic match scores based on mentor expertise vs user profile skills & gaps
  const scoredMentors = mentors.map(m => {
    let matchScore = 80;
    const userSkills = userProfile.technicalSkills.map(s => s.name.toLowerCase());
    m.expertiseSkills.forEach(exp => {
      if (userSkills.some(us => us.includes(exp.toLowerCase()) || exp.toLowerCase().includes(us))) {
        matchScore += 4;
      }
    });
    return {
      ...m,
      dynamicMatchScore: Math.min(99, matchScore)
    };
  }).sort((a, b) => b.dynamicMatchScore - a.dynamicMatchScore);

  const handleBookSession = () => {
    if (!selectedSlot) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedMentor(null);
      setSelectedSlot('');
    }, 2500);
  };

  return (
    <div id="mentor-matching-view" className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                1-on-1 Engineering Mentorship
              </span>
              <span className="text-xs text-slate-400">Verified Tech Leaders</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>AI Mentor Matching & Career Guidance</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
              Connect directly with verified senior engineers, staff architects, and hiring managers from top tech companies to review your portfolio and accelerate your career.
            </p>
          </div>
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {scoredMentors.map(mentor => (
          <div
            key={mentor.id}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 transition-all flex flex-col justify-between space-y-4 shadow-md group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={mentor.avatarUrl}
                    alt={mentor.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {mentor.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">{mentor.role}</p>
                    <p className="text-xs text-cyan-400 font-semibold flex items-center space-x-1 mt-0.5">
                      <Building className="w-3 h-3" />
                      <span>{mentor.company}</span>
                    </p>
                  </div>
                </div>

                <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {mentor.dynamicMatchScore}% Fit
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{mentor.bio}</p>

              {/* Rating & Sessions */}
              <div className="flex items-center space-x-4 text-xs text-slate-400 pt-1">
                <span className="flex items-center space-x-1 text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{mentor.rating}</span>
                </span>
                <span>•</span>
                <span>{mentor.reviewsCount}+ reviews</span>
                <span>•</span>
                <span>{mentor.experienceYears} yrs exp</span>
              </div>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {mentor.expertiseSkills.map(exp => (
                  <span
                    key={exp}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            {/* Book CTA */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">{mentor.hourlyRate}</span>
              <button
                onClick={() => setSelectedMentor(mentor)}
                className="px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs flex items-center space-x-1 shadow-sm"
              >
                <span>Book 1:1 Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedMentor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4 shadow-2xl">
            {bookingSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-lg font-bold text-white">Mentorship Session Confirmed!</h3>
                <p className="text-xs text-slate-300">
                  Calendar invitation & Google Meet link sent to your registered email ({userProfile.email}).
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <img
                    src={selectedMentor.avatarUrl}
                    alt={selectedMentor.name}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white">Book Session with {selectedMentor.name}</h3>
                    <p className="text-xs text-slate-400">{selectedMentor.role} @ {selectedMentor.company}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-300">Select Available Time Slot</label>
                  <div className="space-y-2">
                    {selectedMentor.sessionSlots.map(slot => (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`w-full p-2.5 rounded-xl border text-xs font-medium text-left flex items-center justify-between transition-all ${
                          selectedSlot === slot
                            ? 'bg-cyan-600/20 border-cyan-500 text-cyan-200'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <span className="flex items-center space-x-2">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{slot}</span>
                        </span>
                        {selectedSlot === slot && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBookSession}
                    disabled={!selectedSlot}
                    className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs disabled:opacity-50 shadow-md"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
