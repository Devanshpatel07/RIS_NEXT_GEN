import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { ApiService } from '../services/api';
import { formatINR } from '../data/pricingConfig';
import CTAButton from './CTAButton';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false);
    if (window.Razorpay) return resolve(true);
    const existing = document.getElementById('razorpay-checkout-js');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-checkout-js';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RazorpayCheckoutButton({
  courseIds,
  customer,
  grandTotal,
  onValidationCheck,
  onError,
  disabled = false,
}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handlePay = async () => {
    if (onError) onError('');
    if (onValidationCheck && !onValidationCheck()) {
      return;
    }
    if (!courseIds || courseIds.length === 0) {
      if (onError) onError('Your cart is empty.');
      return;
    }

    setIsProcessing(true);
    try {
      const orderData = await ApiService.createRazorpayOrder(courseIds, customer);

      if (orderData.mockMode) {
        if (onError) {
          onError(
            'Razorpay gateway is in local mock mode because live/test gateway keys are not configured on the server.'
          );
        }
        setIsProcessing(false);
        return;
      }

      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        throw new Error('Unable to load Razorpay Checkout SDK. Please check your connection and try again.');
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'RIS NextGen',
        description: `Course Enrollment (${orderData.courses?.length || courseIds.length} program${
          (orderData.courses?.length || courseIds.length) > 1 ? 's' : ''
        })`,
        order_id: orderData.orderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        theme: {
          color: '#0B3A8C',
        },
        handler: async (rzpResponse) => {
          try {
            const verified = await ApiService.verifyRazorpayPayment({
              razorpay_order_id: rzpResponse.razorpay_order_id,
              razorpay_payment_id: rzpResponse.razorpay_payment_id,
              razorpay_signature: rzpResponse.razorpay_signature,
              courseIds,
              customer,
            });
            navigate('/payment/success', {
              state: {
                receipt: verified,
              },
            });
          } catch (verifyErr) {
            navigate('/payment/failure', {
              state: {
                reason: verifyErr.message || 'Payment verification failed on server.',
                orderId: rzpResponse?.razorpay_order_id || orderData.orderId,
                paymentId: rzpResponse?.razorpay_payment_id || '',
              },
            });
          } finally {
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (failureResp) => {
        setIsProcessing(false);
        navigate('/payment/failure', {
          state: {
            reason:
              failureResp?.error?.description ||
              failureResp?.error?.reason ||
              'Payment authorization failed or was declined.',
            orderId: failureResp?.error?.metadata?.order_id || orderData.orderId,
            paymentId: failureResp?.error?.metadata?.payment_id || '',
          },
        });
      });

      rzp.open();
    } catch (err) {
      setIsProcessing(false);
      if (onError) {
        onError(err.message || 'Unable to initiate Razorpay Checkout.');
      }
    }
  };

  return (
    <div className="space-y-3">
      <CTAButton
        type="button"
        variant="gradient"
        size="lg"
        fullWidth
        disabled={disabled || isProcessing}
        onClick={handlePay}
        icon={isProcessing ? Loader2 : CreditCard}
        iconPosition="left"
        className={isProcessing ? '[&_svg]:animate-spin' : ''}
      >
        {isProcessing
          ? 'Initializing Razorpay...'
          : `Pay ${formatINR(grandTotal)} with Razorpay`}
      </CTAButton>

      <p className="text-[11px] text-[#5B6B82] flex items-center justify-center gap-1.5 text-center">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>256-bit encrypted checkout • Server-verified HMAC SHA256 payment signature</span>
      </p>
    </div>
  );
}
