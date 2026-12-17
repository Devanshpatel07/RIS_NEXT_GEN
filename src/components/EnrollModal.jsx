import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ShieldCheck, Sparkles, Calendar } from 'lucide-react';
import { courses, RESERVATION_BATCHES } from '../data/courses';
import { DISCOUNT_PERCENT, formatINR, getDiscountedPrice } from '../data/pricingConfig';
import CTAButton from './CTAButton';
import { ApiService } from '../services/api';
import { validateContactFields } from '../services/web3forms';

export default function EnrollModal({ isOpen, onClose, selectedCourse, onSuccess }) {
  const [courseId, setCourseId] = useState(selectedCourse?.id || courses[0]?.id);
  const [prevSelectedId, setPrevSelectedId] = useState(selectedCourse?.id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBatchId, setSelectedBatchId] = useState(RESERVATION_BATCHES[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [reservationReceipt, setReservationReceipt] = useState(null);

  if (selectedCourse?.id && selectedCourse.id !== prevSelectedId) {
    setPrevSelectedId(selectedCourse.id);
    setCourseId(selectedCourse.id);
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setErrorMsg('');
        setIsDone(false);
        setReservationReceipt(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCourse = courses.find((c) => c.id === courseId) || courses[0];
  const basePrice = currentCourse.originalPrice ?? currentCourse.oldPrice ?? 0;
  const discountedPrice = getDiscountedPrice(basePrice);
  const selectedBatch = RESERVATION_BATCHES.find((b) => b.id === selectedBatchId) || RESERVATION_BATCHES[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const validation = validateContactFields({ name, email, phone });
    if (!validation.valid) {
      setErrorMsg(validation.firstError);
      return;
    }

    setIsSubmitting(true);

    const reservationPayload = {
      courseId: currentCourse.id,
      courseTitle: currentCourse.title,
      fullName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      batchId: selectedBatch.id,
      batchLabel: selectedBatch.label,
      batchDate: selectedBatch.date,
      paymentOption: 'full',
      fee: discountedPrice,
    };

    try {
      const result = await ApiService.submitCourseReservation(reservationPayload);
      if (!result?.success) {
        setErrorMsg(result?.error || 'Unable to submit your reservation right now. Please try again.');
        return;
      }
      setReservationReceipt(result);
      setIsDone(true);
      if (onSuccess) onSuccess();
    } catch {
      setErrorMsg('Unable to submit your reservation right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setErrorMsg('');
    setIsDone(false);
    setReservationReceipt(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reserve Your Cohort Seat"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1A33]/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#D8E8F8] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#0B3A8C] via-[#1565C0] to-[#00A8F0] p-6 text-white relative">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close enrollment modal"
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#00A8F0]" />
            <span>Fast-Track Admission</span>
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl sm:text-3xl">
            Reserve Your Cohort Seat
          </h3>
          <p className="text-xs sm:text-sm text-blue-100/90 mt-1">
            Complete your application in 60 seconds. Our academic panel will verify your eligibility.
          </p>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {isDone ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-3xl text-[#0A1A33] mb-1">
                Seat Reserved Successfully!
              </h4>
              <p className="text-xs text-[#5B6B82] mb-5">
                Provisional enrollment confirmation &amp; academic verification receipt
              </p>

              <div className="p-4 rounded-2xl bg-[#F8FBFE] border border-[#D8E8F8] text-left max-w-md mx-auto mb-5 space-y-2.5 text-xs shadow-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#E1ECF8]">
                  <span className="text-[#5B6B82]">Reservation ID:</span>
                  <span className="font-mono font-bold text-[#0B3A8C]">
                    {reservationReceipt?.reservationId || reservationReceipt?.id || 'RSV-2026-CONFIRMED'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5B6B82]">Student Name:</span>
                  <span className="font-semibold text-[#0A1A33]">{name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5B6B82]">Program:</span>
                  <span className="font-semibold text-[#0A1A33] line-clamp-1">{currentCourse.title}</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#EAF5FF] border border-[#00A8F0]/40">
                  <span className="font-bold text-[#0B3A8C] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#1565C0]" />
                    Confirmed Batch:
                  </span>
                  <span className="font-bold text-[#0B3A8C] text-sm">
                    {selectedBatch.label}: {selectedBatch.date}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5B6B82]">Official Live Class Time:</span>
                  <span className="font-semibold text-[#0A1A33]">6:00 PM IST (Online)</span>
                </div>
              </div>

              <CTAButton variant="gradient" size="md" onClick={handleClose}>
                Done &amp; Return
              </CTAButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}
              <div>
                <label
                  htmlFor="enroll-modal-course"
                  className="block text-xs font-semibold text-[#0A1A33] uppercase tracking-wider mb-1"
                >
                  Selected Program
                </label>
                <select
                  id="enroll-modal-course"
                  name="course"
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D8E8F8] bg-slate-50 text-sm font-semibold text-[#0A1A33] focus:ring-2 focus:ring-[#1565C0] focus:outline-none cursor-pointer"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} — {formatINR(getDiscountedPrice(c.originalPrice))}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#EAF5FF] border border-[#CBE5FC]">
                <div>
                  <span className="text-xs text-[#5B6B82] block">Cohort Fee (After {DISCOUNT_PERCENT}% Discount)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0B3A8C]">
                      {formatINR(discountedPrice)}
                    </span>
                    {basePrice > 0 && (
                      <span className="text-xs text-[#5B6B82] line-through">
                        {formatINR(basePrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md inline-block">
                    {DISCOUNT_PERCENT}% OFF
                  </span>
                  <span className="block text-[10px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                    EMI Options – Coming Soon
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="enroll-modal-name" className="block text-xs font-semibold text-[#0A1A33] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="enroll-modal-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E8F8] text-sm focus:ring-2 focus:ring-[#1565C0] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enroll-modal-phone" className="block text-xs font-semibold text-[#0A1A33] mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    id="enroll-modal-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E8F8] text-sm focus:ring-2 focus:ring-[#1565C0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enroll-modal-email" className="block text-xs font-semibold text-[#0A1A33] mb-1">
                  Email Address *
                </label>
                <input
                  id="enroll-modal-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E8F8] text-sm focus:ring-2 focus:ring-[#1565C0] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="block text-xs font-semibold text-[#0A1A33]">
                    Select Cohort Timing
                  </span>
                  <span className="text-[11px] text-[#0B3A8C] font-semibold">
                    Live 6:00 PM IST
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  {RESERVATION_BATCHES.map((batch) => {
                    const isSelected = selectedBatchId === batch.id;
                    return (
                      <button
                        key={batch.id}
                        type="button"
                        onClick={() => setSelectedBatchId(batch.id)}
                        className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#1565C0] bg-[#EAF5FF] text-[#0B3A8C] font-bold shadow-xs ring-1 ring-[#1565C0]'
                            : 'border-[#D8E8F8] bg-white text-[#5B6B82] hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider">
                            {batch.label}
                          </span>
                          {isSelected ? (
                            <CheckCircle2 className="w-4 h-4 text-[#1565C0] shrink-0" />
                          ) : (
                            <span className="w-4 h-4 rounded-full border border-[#D8E8F8] shrink-0" />
                          )}
                        </div>
                        <span className="text-xs text-[#0A1A33] font-semibold">
                          {batch.date}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3">
                <CTAButton
                  type="submit"
                  variant="gradient"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Confirming Reservation...' : 'Confirm Seat Reservation'}
                </CTAButton>
              </div>

              <div className="flex items-center justify-center gap-4 text-[11px] text-[#5B6B82] pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  100% Online Live Cohorts
                </span>
                <span>&bull;</span>
                <span>Dedicated Placement Support</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
