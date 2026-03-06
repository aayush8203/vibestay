'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ShieldCheck, CalendarRange, CheckCircle2 } from 'lucide-react';
import { useSession } from 'next-auth/react';

interface BookingFlowProps {
    propertyId: string;
    price: number;
    onSuccess?: () => void;
}

// Ensure TypeScript recognizes Razorpay globally
declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Razorpay: any;
    }
}

export function BookingFlow({ propertyId, price, onSuccess }: BookingFlowProps) {
    const { data: session, status } = useSession();
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // Pre-load Razorpay checkout script
    useEffect(() => {
        const loadRazorpayScript = () => {
            return new Promise((resolve) => {
                if (window.Razorpay) {
                    resolve(true);
                    return;
                }
                const script = document.createElement('script');
                script.src = 'https://checkout.razorpay.com/v1/checkout.js';
                script.onload = () => resolve(true);
                script.onerror = () => resolve(false);
                document.body.appendChild(script);
            });
        };
        loadRazorpayScript();
    }, []);

    const totalMonths = (start: string, end: string) => {
        if (!start || !end) return 0;
        const d1 = new Date(start);
        const d2 = new Date(end);
        let months = (d2.getFullYear() - d1.getFullYear()) * 12;
        months -= d1.getMonth();
        months += d2.getMonth();
        return months <= 0 ? 1 : months;
    };

    const months = totalMonths(startDate, endDate);
    // Real-world: Deposit is usually 1 month rent.
    const depositAmount = price;

    const handleNext = () => setStep((s) => (s + 1) as 1 | 2 | 3);
    const handleBack = () => {
        setErrorMessage('');
        setStep((s) => (s - 1) as 1 | 2 | 3);
    };

    // 1. Initialize Order Sequence
    const handleConfirmAndPay = async () => {
        setErrorMessage('');

        if (status !== 'authenticated') {
            setErrorMessage('You must be logged in to book a property.');
            return;
        }

        setIsProcessing(true);
        try {
            // STEP A: Request our Next.js backend to create a secure Razorpay order
            const orderRes = await fetch('/api/payment/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    propertyId,
                    startDate,
                    endDate,
                    totalPrice: depositAmount, // Sending exactly 1 month deposit price required
                })
            });

            const orderData = await orderRes.json();

            if (!orderRes.ok) throw new Error(orderData.message || 'Failed to initialize payment.');

            // STEP B: Unpack Razorpay Secure API Keys
            const { order, bookingId } = orderData;

            // Define Razorpay options
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_fallback_id',
                amount: order.amount,
                currency: order.currency,
                name: 'VibeStay Premium Stays',
                description: `Security Deposit for Booking`,
                order_id: order.id,
                theme: { color: '#2563EB' },
                handler: async function (response: any) {
                    // STEP C: Verification Callback - User successfully paid
                    verifySignature(response, bookingId);
                },
                prefill: {
                    name: session?.user?.name || '',
                    email: session?.user?.email || '',
                },
            };

            // Spawn Razorpay Popup
            const rzp = new (window.Razorpay as any)(options);

            rzp.on('payment.failed', function (response: any) {
                console.error('Payment Failed:', response.error.description);
                setErrorMessage('Payment failed or cancelled. Please try again.');
                setIsProcessing(false);
            });

            rzp.open();

        } catch (error: any) {
            console.error('Payment initialization error:', error);
            setErrorMessage(error.message || 'An unexpected error occurred.');
            setIsProcessing(false);
        }
    };

    // 2. Cryptographic Validation
    const verifySignature = async (checkoutResponse: any, bookingId: string) => {
        try {
            setErrorMessage('');

            const verifyRes = await fetch('/api/payment/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    razorpay_payment_id: checkoutResponse.razorpay_payment_id,
                    razorpay_order_id: checkoutResponse.razorpay_order_id,
                    razorpay_signature: checkoutResponse.razorpay_signature,
                    bookingId
                })
            });

            const verifyData = await verifyRes.json();

            if (!verifyRes.ok) throw new Error(verifyData.message || 'Payment Verification failed');

            // Success Transition
            setStep(3);
            if (onSuccess) onSuccess();

        } catch (error: any) {
            console.error('Payment verification error:', error);
            setErrorMessage('Payment was deducted but verification failed. Please contact support.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Step Indicators */}
            <div className="flex justify-between items-center mb-6 relative">
                <div className="absolute top-4 left-0 w-full h-[2px] bg-border z-0" />
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex flex-col items-center z-10 bg-card px-2">
                        <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${step > s ? 'bg-green-500 text-white' : step === s ? 'bg-primary text-primary-foreground ring-4 ring-primary/20' : 'bg-muted text-muted-foreground'
                                }`}
                        >
                            {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                        </div>
                        <span className={`text-xs mt-1 font-medium ${step >= s ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {s === 1 ? 'Schedule' : s === 2 ? 'Deposit' : 'Success'}
                        </span>
                    </div>
                ))}
            </div>

            <Card className="shadow-lg border-border/50">
                <CardContent className="p-6">
                    {errorMessage && (
                        <div className="mb-4 p-3 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-sm rounded-lg font-medium border border-red-200 dark:border-red-800 flex items-start gap-2">
                            <span>⚠️</span>
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    {/* STEP 1: DATES */}
                    {step === 1 && (
                        <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <h3 className="text-xl font-bold flex items-center gap-2"><CalendarRange className="w-5 h-5 text-primary" /> Select Dates</h3>

                            <div className="grid gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-foreground">Move-in Date</label>
                                    <Input
                                        type="date"
                                        min={new Date().toISOString().split('T')[0]} // Prevent past dates
                                        value={startDate}
                                        onChange={(e) => {
                                            setStartDate(e.target.value);
                                            // Auto-increment end date sanity check
                                            if (endDate && new Date(e.target.value) > new Date(endDate)) setEndDate('');
                                        }}
                                        className="bg-background focus:ring-primary h-11"
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-foreground">Move-out Date</label>
                                    <Input
                                        type="date"
                                        min={startDate || new Date().toISOString().split('T')[0]}
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        className="bg-background focus:ring-primary h-11"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground">Used for generating the digital rent agreement.</p>
                                </div>
                            </div>

                            <Button
                                className="w-full h-11 font-bold rounded-lg shadow-sm"
                                disabled={!startDate || !endDate}
                                onClick={handleNext}
                            >
                                Continue to Security Deposit
                            </Button>
                        </div>
                    )}

                    {/* STEP 2: PAYMENT */}
                    {step === 2 && (
                        <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-xl font-bold flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /> Secure Deposit</h3>

                            <div className="bg-muted/50 p-4 rounded-xl space-y-3 text-sm border border-border">
                                <div className="flex justify-between items-center text-muted-foreground">
                                    <span>Rent per month</span>
                                    <span className="font-semibold text-foreground">₹{price.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-border/50 pb-3 text-muted-foreground">
                                    <span>Contract Duration</span>
                                    <span className="font-semibold text-foreground">{months} {months === 1 ? 'month' : 'months'}</span>
                                </div>
                                <div className="flex justify-between pt-1">
                                    <span className="font-semibold">Security Deposit Required</span>
                                    <span className="font-bold text-lg text-blue-600 dark:text-blue-400">₹{depositAmount.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            <p className="px-1 text-xs text-muted-foreground text-center">
                                You are only paying the <strong className="text-foreground">1-month security deposit</strong> right now to lock this property permanently.
                            </p>

                            <div className="flex gap-3 pt-2">
                                <Button variant="outline" className="w-1/3 h-11 font-semibold" onClick={handleBack} disabled={isProcessing}>
                                    Back
                                </Button>
                                <Button
                                    className="flex-1 h-11 font-bold shadow-md hover:shadow-lg transition-all"
                                    onClick={handleConfirmAndPay}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <div className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                            Processing...
                                        </div>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Checkout (₹{depositAmount.toLocaleString('en-IN')})
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: SUCCESS */}
                    {step === 3 && (
                        <div className="text-center py-6 animate-in zoom-in-95 duration-500">
                            <div className="w-20 h-20 bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-4 border-green-50 dark:border-green-900/20">
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-foreground">Booking Confirmed!</h3>
                            <p className="text-muted-foreground mb-8 text-sm max-w-[250px] mx-auto leading-relaxed">
                                The property owner has been notified.
                                We are generating your <strong>Digital Rent Agreement</strong> using your deposit details.
                            </p>
                            <Button className="w-full h-11 font-bold" onClick={() => window.location.href = `/dashboard/${session?.user ? (session.user as { role?: string }).role || 'renter' : 'renter'}/bookings`}>
                                Go to My Bookings
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
