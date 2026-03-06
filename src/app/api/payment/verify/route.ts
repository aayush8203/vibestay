import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { Agreement } from '@/models/Agreement';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            bookingId
        } = body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !bookingId) {
            return NextResponse.json({ message: 'Missing parameters' }, { status: 400 });
        }

        const secret = process.env.RAZORPAY_KEY_SECRET || 'rzp_test_fallback_secret';

        // 1. Generate the expected signature using HMAC SHA256
        const shasum = crypto.createHmac('sha256', secret);
        shasum.update(`${razorpay_order_id}|${razorpay_payment_id}`);
        const expectedSignature = shasum.digest('hex');

        // 2. Validate cryptographic signature
        if (expectedSignature !== razorpay_signature) {
            // Suspicious transaction, potentially spoofed
            console.error('Invalid Razorpay signature detected');
            return NextResponse.json({ message: 'Invalid payment signature' }, { status: 400 });
        }

        await dbConnect();

        // 3. Find booking & verify it hasn't been double-confirmed (Idempotent check)
        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return NextResponse.json({ message: 'Booking not found' }, { status: 404 });
        }

        if (booking.status === 'approved' || booking.razorpayPaymentId === razorpay_payment_id) {
            return NextResponse.json({ message: 'Payment already processed' }, { status: 200 }); // Graceful
        }

        // 4. Mark Booking & Contract as Paid/Approved securely inside DB transaction (simulated sequentially here)
        booking.status = 'approved';
        booking.razorpayPaymentId = razorpay_payment_id;
        booking.razorpaySignature = razorpay_signature;
        await booking.save();

        // Update corresponding Draft Agreement
        await Agreement.updateOne(
            { booking: booking._id },
            {
                $set: {
                    status: 'active',
                    'metadata.paymentStatus': 'paid_deposit'
                }
            }
        );

        return NextResponse.json(
            { message: 'Payment verified and booking confirmed successfully.' },
            { status: 200 }
        );

    } catch (error: unknown) {
        console.error('Error verifying payment:', error);
        return NextResponse.json({ message: 'Failed to verify payment.' }, { status: 500 });
    }
}
