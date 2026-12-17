import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  Tag,
} from 'lucide-react';
import { useCart } from '../context/useCart';
import { formatINR } from '../data/pricingConfig';
import SeoHead from '../components/SeoHead';
import RazorpayCheckoutButton from '../components/RazorpayCheckoutButton';
import CTAButton from '../components/CTAButton';

export default function Checkout() {
  const {
    cartIds,
    cartItems,
    cartCount,
    subtotal,
    totalDiscount,
    grandTotal,
    discountPercent,
  } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [paymentError, setPaymentError] = useState('');

  const validateForm = () => {
    const nextErrors = {};
    if (customer.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = customer.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-15 digit phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <div className="min-h-[75vh] bg-[#F8FBFE] py-12 md:py-16">
      <SeoHead
        title="Secure Checkout"
        description="Complete your RIS NextGen course enrollment securely via Razorpay."
        path="/checkout"
        noIndex
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3A8C] hover:underline mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Cart</span>
          </Link>
          <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-4xl text-[#0A1A33]">
            Secure Enrollment Checkout
          </h1>
          <p className="text-sm text-[#5B6B82] mt-1">
            All prices and the {discountPercent}% discount are verified server-side before creating your Razorpay order.
          </p>
        </div>

        {cartCount === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-[#D8E8F8] text-center max-w-lg mx-auto">
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-2">
              No Courses in Cart
            </h2>
            <p className="text-sm text-[#5B6B82] mb-6">
              Add at least one course to proceed with Razorpay checkout.
            </p>
            <CTAButton to="/courses" variant="gradient" size="md">
              Explore Courses
            </CTAButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Learner Billing Details */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#D8E8F8] shadow-sm space-y-6">
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] border-b border-[#E1ECF8] pb-3">
                1. Student Contact Details
              </h2>

              {paymentError && (
                <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold">
                  {paymentError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0A1A33] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      placeholder="e.g. Ananya Verma"
                      value={customer.name}
                      onChange={(e) => {
                        setCustomer({ ...customer, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border border-[#D8E8F8] focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0A1A33] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        placeholder="ananya@example.com"
                        value={customer.email}
                        onChange={(e) => {
                          setCustomer({ ...customer, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border border-[#D8E8F8] focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0A1A33] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#5B6B82] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={customer.phone}
                        onChange={(e) => {
                          setCustomer({ ...customer, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border border-[#D8E8F8] focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Method Section */}
              <div className="pt-4 border-t border-[#E1ECF8]">
                <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] mb-3">
                  2. Payment Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl border-2 border-[#0B3A8C] bg-[#EAF5FF]/60">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-[#0B3A8C]">Razorpay Checkout</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Active
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6B82]">
                      UPI, Credit/Debit Cards, Net Banking &amp; Wallets
                    </p>
                  </div>

                  {/* Disabled EMI Coming Soon card (Task 3d) */}
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="p-4 rounded-2xl border border-dashed border-slate-300 bg-slate-100 text-left opacity-75 cursor-not-allowed"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                        <span>EMI Options</span>
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                        Coming Soon
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      EMI Options – Coming Soon (disabled)
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary & Pay CTA */}
            <aside className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#D8E8F8] shadow-md space-y-5">
              <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#0A1A33] border-b border-[#E1ECF8] pb-3">
                Order Summary ({cartCount})
              </h2>

              <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-3 text-xs border-b border-[#F1F5F9] pb-2.5">
                    <div>
                      <p className="font-bold text-[#0A1A33] text-sm">{item.title}</p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-0.5">
                        <Tag className="w-3 h-3" />
                        {item.discountPercent}% OFF
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold text-[#0B3A8C] text-sm">
                        {formatINR(item.discountedPrice)}
                      </div>
                      <div className="text-[11px] text-[#5B6B82] line-through">
                        {formatINR(item.originalPrice)}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 text-sm pt-2">
                <div className="flex justify-between text-[#5B6B82]">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Flat {discountPercent}% Discount</span>
                  <span>-{formatINR(totalDiscount)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#E1ECF8]">
                  <span className="font-bold text-[#0A1A33]">Grand Total</span>
                  <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl text-[#0B3A8C]">
                    {formatINR(grandTotal)}
                  </span>
                </div>
              </div>

              <RazorpayCheckoutButton
                courseIds={cartIds}
                customer={{
                  name: customer.name.trim(),
                  email: customer.email.trim(),
                  phone: customer.phone.trim(),
                }}
                grandTotal={grandTotal}
                onValidationCheck={validateForm}
                onError={setPaymentError}
              />

              <div className="text-[11px] text-[#5B6B82] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1565C0]" />
                <span>Need assistance? <Link to="/contact" className="text-[#0B3A8C] font-bold hover:underline">Contact Admissions</Link></span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
