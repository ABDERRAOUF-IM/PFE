import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';

export default function Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <Layout showNavbar={false}>
        <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-white/80 dark:bg-slate-900/80 sticky top-0 z-40">
          <h2 className="text-xl font-black text-primary cursor-pointer" onClick={() => window.location.href = '/'}>NutriWell</h2>
        </header>
        <main className="flex min-h-[80vh] items-center justify-center py-8 px-4">
          <div className="max-w-md w-full bg-white dark:bg-surface-dark rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 text-center animate-fade-in-up">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary mb-6">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h2 className="text-3xl font-black mb-2 tracking-tight">Payment Successful</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">Thank you for your purchase. Your order has been confirmed and a receipt has been sent to your email.</p>
            <Button href="/" className="w-full py-4">Return to Dashboard</Button>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout showNavbar={false}>
      <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-white/80 dark:bg-slate-900/80 sticky top-0 z-40">
        <h2 className="text-xl font-black text-primary cursor-pointer" onClick={() => window.location.href = '/'}>NutriWell</h2>
      </header>

      <main className="flex justify-center py-10 px-4 md:px-10 overflow-y-auto">
        <div className="max-w-[1024px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Payment Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-black mb-6 tracking-tight">Payment Details</h2>
              <p className="text-sm text-slate-500 mb-8 font-medium flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">lock</span>
                Secure payment powered by Stripe
              </p>

              <form onSubmit={handlePayment} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Payment Method</label>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <label className="relative cursor-pointer">
                      <input type="radio" name="payment_method" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="peer sr-only" />
                      <div className={`rounded-xl border-2 p-3 text-center transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 dark:bg-surface-dark hover:border-primary/50'}`}>
                        <span className={`material-symbols-outlined block text-2xl mb-1 ${paymentMethod === 'card' ? 'text-primary' : 'text-slate-400'}`}>credit_card</span>
                        <span className="block text-sm font-bold">Card</span>
                      </div>
                    </label>
                    <label className="relative cursor-pointer">
                      <input type="radio" name="payment_method" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} className="peer sr-only" />
                      <div className={`rounded-xl border-2 p-3 text-center transition-all ${paymentMethod === 'paypal' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 dark:bg-surface-dark hover:border-primary/50'}`}>
                        <span className={`material-symbols-outlined block text-2xl mb-1 ${paymentMethod === 'paypal' ? 'text-primary' : 'text-slate-400'}`}>account_balance_wallet</span>
                        <span className="block text-sm font-bold">PayPal</span>
                      </div>
                    </label>
                    <label className="relative cursor-pointer">
                      <input type="radio" name="payment_method" value="applepay" checked={paymentMethod === 'applepay'} onChange={() => setPaymentMethod('applepay')} className="peer sr-only" />
                      <div className={`rounded-xl border-2 p-3 text-center transition-all ${paymentMethod === 'applepay' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 dark:bg-surface-dark hover:border-primary/50'}`}>
                        <span className={`material-symbols-outlined block text-2xl mb-1 ${paymentMethod === 'applepay' ? 'text-primary' : 'text-slate-400'}`}>phone_iphone</span>
                        <span className="block text-sm font-bold">Apple Pay</span>
                      </div>
                    </label>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="animate-fade-in-up space-y-5">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Card Information</label>
                      <div className="relative">
                        <input 
                          required 
                          type="text" 
                          placeholder="0000 0000 0000 0000" 
                          maxLength="19"
                          className="block w-full rounded-xl border-0 py-3.5 pl-12 pr-10 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" 
                        />
                        <span className="material-symbols-outlined absolute left-4 top-3.5 text-slate-400">credit_card</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                        <input 
                          required 
                          type="text" 
                          placeholder="MM/YY" 
                          maxLength="5"
                          className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">CVC</label>
                        <input 
                          required 
                          type="text" 
                          placeholder="123" 
                          maxLength="4"
                          className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Name on Card</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="John Doe" 
                        className="block w-full rounded-xl border-0 py-3.5 px-4 shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-primary outline-none" 
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="animate-fade-in-up space-y-5 p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <span className="material-symbols-outlined text-5xl text-[#00457C] dark:text-[#0079C1] mb-2 block">account_balance_wallet</span>
                    <p className="text-slate-600 dark:text-slate-400 font-medium">You will be redirected to PayPal to complete your purchase securely.</p>
                  </div>
                )}

                {paymentMethod === 'applepay' && (
                  <div className="animate-fade-in-up space-y-5 p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <span className="material-symbols-outlined text-5xl text-slate-900 dark:text-white mb-2 block">phone_iphone</span>
                    <p className="text-slate-600 dark:text-slate-400 font-medium">Click the button below to authorize payment via Apple Pay.</p>
                  </div>
                )}

                <div className="pt-4">
                  <Button type="submit" disabled={isProcessing} className="w-full py-4 text-lg">
                    {isProcessing ? 'Processing...' : (paymentMethod === 'paypal' ? 'Pay with PayPal' : paymentMethod === 'applepay' ? 'Pay with Apple Pay' : 'Pay $75.00')}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm h-fit sticky top-24">
              <h3 className="text-xl font-extrabold mb-6 tracking-tight">Order Summary</h3>
              
              <div className="flex gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="size-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 flex-shrink-0">
                   <img className="w-full h-full object-cover" alt="Consultation" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"/>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-slate-900 dark:text-white">Expert Consultation</h4>
                  <p className="text-sm text-slate-500">Dr. Sarah Jenkins \u2022 45 mins</p>
                </div>
                <div className="ml-auto font-bold text-slate-900 dark:text-white flex items-center">
                  $75.00
                </div>
              </div>

              <div className="space-y-4 mb-6 text-sm font-medium">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>$75.00</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Taxes</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-800">
                <span className="font-bold text-lg text-slate-900 dark:text-white">Total</span>
                <span className="font-black text-3xl text-slate-900 dark:text-white">$75.00</span>
              </div>

              <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20 text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span className="font-bold text-slate-900 dark:text-white">Money Back Guarantee</span>
                </div>
                <p>If you are not satisfied with your consultation, let us know within 24 hours for a full refund.</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </Layout>
  );
}