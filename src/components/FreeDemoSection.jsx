import React, { useState } from 'react';
import {
  Play,
  CheckCircle2,
  BookOpen,
  Video,
  User,
  Mail,
  Phone,
  Send,
  Clock,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { courses } from '../data/courses';
import { ApiService } from '../services/api';
import { validateContactFields } from '../services/web3forms';

export default function FreeDemoSection({
  initialCourseId = '',
  lockedCourse = false,
  sectionId = 'free-demo',
  headingBadge = 'EXPERIENCE A LIVE CLASS FIRST',
  headingTitle = 'Free Demo Lesson & Syllabus Preview',
}) {
  const defaultCourseId =
    (initialCourseId && courses.some((c) => c.id === initialCourseId) && initialCourseId) ||
    courses.find((c) => c.id === 'java-core-adv-13')?.id ||
    courses[0]?.id ||
    '';

  const [selectedCourseId, setSelectedCourseId] = useState(defaultCourseId);
  const [prevInitialId, setPrevInitialId] = useState(initialCourseId);

  // Sync if parent course route changes
  if (initialCourseId && initialCourseId !== prevInitialId) {
    setPrevInitialId(initialCourseId);
    setSelectedCourseId(initialCourseId);
    setFormData((prev) => ({ ...prev, course: initialCourseId }));
  }

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: defaultCourseId,
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const configuredVideoUrl =
    activeCourse?.demoPreview?.videoUrl ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_DEMO_VIDEO_URL) ||
    '';

  const validateClient = () => {
    const contactValidation = validateContactFields({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    });
    const nextErrors = { ...contactValidation.errors };
    if (!formData.course) {
      nextErrors.course = 'Please select a course.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCourseSelect = (cid) => {
    setSelectedCourseId(cid);
    setFormData((prev) => ({ ...prev, course: cid }));
    setErrors((prev) => ({ ...prev, course: undefined }));
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (field === 'course' && value) setSelectedCourseId(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const targetCourseObj = courses.find((c) => c.id === formData.course) || activeCourse;
      const response = await ApiService.bookFreeDemo({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        course: targetCourseObj?.title || formData.course,
        courseId: targetCourseObj?.id || formData.course,
        source: lockedCourse ? `course-page:${targetCourseObj?.slug}` : 'courses-free-demo',
      });

      if (!response.success) {
        if (response.errors) setErrors(response.errors);
        setSubmitError(response.error || 'Could not submit your demo booking.');
        return;
      }

      setBookingSuccess({
        demoId: response.demoId || response.booking?.id || 'DEMO-CONFIRMED',
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        courseTitle: targetCourseObj?.title || formData.course,
      });
    } catch (err) {
      setSubmitError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEmbedVideo =
    configuredVideoUrl &&
    (configuredVideoUrl.includes('youtube.com') ||
      configuredVideoUrl.includes('youtu.be') ||
      configuredVideoUrl.includes('vimeo.com'));

  const inputBase =
    'w-full pl-10 pr-3 py-2.5 rounded-xl border bg-white text-sm text-[#0A1A33] placeholder:text-[#9AA8BC] focus:outline-none focus:ring-2 focus:ring-[#00A8F0]/40 focus:border-[#1565C0] transition';

  const fieldClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-400' : 'border-[#D8E8F8]'}`;

  return (
    <section id={sectionId} className="py-16 md:py-24 bg-[#F8FBFE] border-y border-[#D8E8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5FF] border border-[#00A8F0]/30 text-[#0B3A8C] text-xs font-bold tracking-wider uppercase mb-4">
            <Video className="w-3.5 h-3.5 text-[#0B5ED7]" />
            <span>{headingBadge}</span>
          </div>
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0A1A33] leading-tight">
            {headingTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#5B6B82] mt-2 leading-relaxed">
            Watch a hands-on lesson preview, inspect the Core → Advanced syllabus structure, and book a free live interactive demo session with our practitioners before enrolling.
          </p>
        </div>

        {/* Course Switcher Pills */}
        {!lockedCourse && (
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3A8C] mb-3">
              Select a Course to Preview Demo & Syllabus:
            </p>
            <div className="flex flex-wrap gap-2">
              {courses.slice(0, 8).map((c) => {
                const isSelected = activeCourse?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCourseSelect(c.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${isSelected
                        ? 'bg-[#0B3A8C] text-white shadow-sm'
                        : 'bg-white text-[#5B6B82] border border-[#D8E8F8] hover:border-[#1565C0] hover:text-[#0B3A8C]'
                      }`}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Demo Video / Lesson Preview + Syllabus Preview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-[#D8E8F8] overflow-hidden shadow-md">
              {configuredVideoUrl ? (
                <div className="aspect-video w-full bg-[#07152A]">
                  {isEmbedVideo ? (
                    <iframe
                      src={configuredVideoUrl}
                      title={`${activeCourse.title} Free Demo Video`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      controls
                      poster={activeCourse.image}
                      src={configuredVideoUrl}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ) : (
                <div className="relative bg-gradient-to-br from-[#07152A] via-[#0B3A8C] to-[#1565C0] p-6 sm:p-8 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-cyan-200 border border-white/20">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Demo Lesson Preview</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100">
                      <Clock className="w-3.5 h-3.5 text-[#00A8F0]" />
                      <span>{activeCourse?.demoPreview?.lessonDuration || '18 Mins Preview'}</span>
                    </span>
                  </div>

                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-white mb-2">
                    {activeCourse?.demoPreview?.lessonTitle ||
                      `Introductory Live Session: ${activeCourse?.title}`}
                  </h3>
                  <p className="text-sm text-blue-100/90 leading-relaxed mb-5">
                    {activeCourse?.demoPreview?.lessonSummary || activeCourse?.description}
                  </p>

                  {activeCourse?.demoPreview?.codeSample && (
                    <div className="rounded-2xl bg-[#040D1A]/80 border border-white/15 p-4 mb-5">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300 mb-2">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Live Walkthrough Snippet — {activeCourse.title}</span>
                      </div>
                      <pre className="font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                        <code>{activeCourse.demoPreview.codeSample}</code>
                      </pre>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(activeCourse?.demoPreview?.highlights || []).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 rounded-xl bg-white/10 border border-white/15 text-xs text-blue-50"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Syllabus Preview inside card */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#0A1A33] flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#1565C0]" />
                    <span>Syllabus Preview — {activeCourse?.title}</span>
                  </h3>
                  <span className="text-xs font-bold text-[#0B3A8C] bg-[#EAF5FF] px-3 py-1 rounded-full">
                    {activeCourse?.duration} &bull; {activeCourse?.level}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(activeCourse?.curriculum || []).map((mod, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#F8FBFE] border border-[#D8E8F8]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B3A8C] bg-[#EAF5FF] px-2 py-0.5 rounded-md">
                          {mod.levelTag || `Module ${idx + 1}`}
                        </span>
                      </div>
                      <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#0A1A33] mb-1.5">
                        {mod.title}
                      </h4>
                      <ul className="space-y-1 text-xs text-[#5B6B82]">
                        {(mod.topics || []).slice(0, 2).map((t, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Book Free Demo Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8E8F8] shadow-xl shadow-[#0B3A8C]/8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Free Interactive Live Demo</span>
              </div>

              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl text-[#0A1A33] mb-1">
                Book Free Demo
              </h3>
              <p className="text-xs sm:text-sm text-[#5B6B82] mb-6">
                Reserve a complimentary live class and speak directly with a mentor.
              </p>

              {bookingSuccess ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-6 rounded-2xl bg-[#EAF5FF] border border-[#CBE5FC] text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33]">
                    Free Demo Booked!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5B6B82]">
                    Thank you, <strong className="text-[#0A1A33]">{bookingSuccess.name}</strong>. Your demo for{' '}
                    <strong className="text-[#0B3A8C]">{bookingSuccess.courseTitle}</strong> is logged under ID{' '}
                    <code className="font-mono font-bold text-[#0B3A8C]">{bookingSuccess.demoId}</code>.
                  </p>
                  <p className="text-xs text-[#0B3A8C]">
                    We will send your live demo link to <strong>{bookingSuccess.email}</strong> &amp; WhatsApp{' '}
                    <strong>{bookingSuccess.phone}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSuccess(null);
                      setFormData((prev) => ({ ...prev, name: '', email: '', phone: '' }));
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-white border border-[#D8E8F8] text-xs font-bold text-[#0B3A8C] hover:bg-slate-50 cursor-pointer"
                  >
                    Book Another Demo
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor={`${sectionId}-name`} className="block text-xs font-bold text-[#0B3A8C] mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id={`${sectionId}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange('name')}
                        className={fieldClass('name')}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor={`${sectionId}-email`} className="block text-xs font-bold text-[#0B3A8C] mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id={`${sectionId}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange('email')}
                        className={fieldClass('email')}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor={`${sectionId}-phone`} className="block text-xs font-bold text-[#0B3A8C] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id={`${sectionId}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        className={fieldClass('phone')}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Course */}
                  <div>
                    <label htmlFor={`${sectionId}-course`} className="block text-xs font-bold text-[#0B3A8C] mb-1.5">
                      Course
                    </label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        id={`${sectionId}-course`}
                        name="course"
                        value={formData.course}
                        onChange={handleChange('course')}
                        disabled={lockedCourse}
                        className={`${fieldClass('course')} disabled:bg-[#F1F6FC] disabled:cursor-not-allowed`}
                      >
                        <option value="">Select a course</option>
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.course && <p className="text-xs text-red-600 mt-1">{errors.course}</p>}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B3A8C] hover:bg-[#1565C0] text-white text-sm font-bold shadow-md transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Booking...' : 'Book My Free Demo'}</span>
                  </button>

                  <p className="text-[11px] text-center text-[#5B6B82]">
                    No payment required. We'll contact you with your live demo link.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}