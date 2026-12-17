import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, RotateCcw, ShoppingCart, PhoneCall } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import CTAButton from '../components/CTAButton';

export default function PaymentFailure() {
  const location = useLocation();
  const state = location.state || {};
  const reason = state.reason || 'Your payment could not be completed or verified. No charges were confirmed.';

  return (
    <div className="min-h-[75vh] bg-[#F8FBFE] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <SeoHead
        title="Payment Failed"
        description="Payment could not be completed. Retry checkout or contact RIS NextGen admissions support."
        path="/payment/failure"
        noIndex
      />

      <div className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-10 border border-rose-200 shadow-xl text-center">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-700 mx-auto flex items-center justify-center mb-5">
          <AlertCircle className="w-10 h-10" />
        </div>

        <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0A1A33] mb-2">
          Payment Not Completed
        </h1>
        <p className="text-sm sm:text-base text-[#5B6B82] mb-6 leading-relaxed">
          {reason}
        </p>

        {(state.orderId || state.paymentId) && (
          <div className="bg-rose-50/70 rounded-2xl p-4 border border-rose-200 text-xs text-left space-y-1.5 mb-6">
            {state.orderId && (
              <div className="flex justify-between">
                <span className="text-rose-800">Order Reference:</span>
                <span className="font-mono font-bold text-rose-950">{state.orderId}</span>
              </div>
            )}
            {state.paymentId && (
              <div className="flex justify-between">
                <span className="text-rose-800">Payment Reference:</span>
                <span className="font-mono font-bold text-rose-950">{state.paymentId}</span>
              </div>
            )}
          </div>
        )}

        <p className="text-xs text-[#5B6B82] mb-6">
          Your selected courses are still saved in your cart so you can retry immediately.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <CTAButton to="/checkout" variant="gradient" size="md" icon={RotateCcw} iconPosition="left">
            Retry Checkout
          </CTAButton>
          <CTAButton to="/cart" variant="outline" size="md" icon={ShoppingCart} iconPosition="left">
            Review Cart
          </CTAButton>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#0B3A8C] hover:underline"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Need Help?</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
