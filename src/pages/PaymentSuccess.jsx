import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, BookOpen, Home, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/useCart';
import { formatINR } from '../data/pricingConfig';
import SeoHead from '../components/SeoHead';
import CTAButton from '../components/CTAButton';

export default function PaymentSuccess() {
  const { clearCart } = useCart();
  const location = useLocation();
  const receipt = location.state?.receipt || null;

  // Clear persistent cart once payment verification succeeds
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-[75vh] bg-[#F8FBFE] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <SeoHead
        title="Payment Successful"
        description="Your RIS NextGen course enrollment payment has been verified."
        path="/payment/success"
        noIndex
      />

      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#D8E8F8] shadow-xl text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0A1A33] mb-2">
          Enrollment Payment Confirmed!
        </h1>
        <p className="text-sm sm:text-base text-[#5B6B82] mb-6">
          Your payment has been cryptographically verified on our server and your cart has been cleared. Welcome to RIS NextGen!
        </p>

        {receipt && (
          <div className="bg-[#F8FBFE] rounded-2xl p-5 border border-[#D8E8F8] text-left text-xs sm:text-sm space-y-2.5 mb-6">
            <div className="flex items-center justify-between border-b border-[#E1ECF8] pb-2">
              <span className="text-[#5B6B82]">Status</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                Paid &amp; Verified
              </span>
            </div>
            {receipt.orderId && (
              <div className="flex items-center justify-between">
                <span className="text-[#5B6B82]">Order ID</span>
                <span className="font-mono font-bold text-[#0A1A33]">{receipt.orderId}</span>
              </div>
            )}
            {receipt.paymentId && (
              <div className="flex items-center justify-between">
                <span className="text-[#5B6B82]">Payment ID</span>
                <span className="font-mono font-bold text-[#0B3A8C]">{receipt.paymentId}</span>
              </div>
            )}
            {receipt.amountInRupees > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-[#5B6B82]">Total Paid</span>
                <span className="font-bold text-[#0A1A33]">{formatINR(receipt.amountInRupees)}</span>
              </div>
            )}
            {Array.isArray(receipt.courses) && receipt.courses.length > 0 && (
              <div className="pt-2 border-t border-[#E1ECF8]">
                <p className="font-bold text-[#0A1A33] mb-1.5">Enrolled Programs:</p>
                <ul className="space-y-1">
                  {receipt.courses.map((c) => (
                    <li key={c.id} className="flex justify-between text-xs text-[#5B6B82]">
                      <span>{c.title}</span>
                      <span className="font-semibold text-[#0B3A8C]">{formatINR(c.discountedPrice)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <CTAButton to="/courses" variant="gradient" size="md" icon={BookOpen} iconPosition="left">
            Explore More Courses
          </CTAButton>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#D8E8F8] text-sm font-semibold text-[#0B3A8C] hover:bg-[#EAF5FF] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
