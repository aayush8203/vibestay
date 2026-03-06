import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { Agreement } from '@/models/Agreement';

export async function POST(req: Request) {
    try {
        const body = await req.text(); // Note: Webhook signatures require raw body text

        // Get signature from headers
        const signature = req.headers.get('x-razorpay-signature');
        if (!signature) {
            return NextResponse.json({ message: 'Missing Razorpay signature' }, { status: 400 });
        }

        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_webhook_secret_fallback';

        // Validate webhook signature
        const expectedSignature = crypto
            .createHmac('sha256', webhookSecret)
            .update(body)
            .digest('hex');

        if (expectedSignature !== signature) {
            console.error('Invalid webhook signature');
            return NextResponse.json({ message: 'Invalid signature' }, { status: 400 });
        }

        const event = JSON.parse(body);
        await dbConnect();

        // Idempotency: Ignore events we already processed
        // In real environments, keep a dedicated WebhookEvent schema to record processed events
        switch (event.event) {
            case 'payment.captured': {
                const payment = event.payload.payment.entity;
                const razorpayOrderId = payment.order_id;

                // Find booking tied to this order
                const booking = await Booking.findOne({ razorpayOrderId });

                if (booking && booking.status !== 'approved') {
                    booking.status = 'approved';
                    booking.razorpayPaymentId = payment.id;
                    await booking.save();

                    // Activate corresponding agreement
                    await Agreement.updateOne(
                        { booking: booking._id },
                        { $set: { status: 'active', 'metadata.paymentStatus': 'paid_deposit' } }
                    );

                    console.log(`Webhook: Booking ${booking._id} marked as approved. Payment: ${payment.id}`);
                }
                break;
            }
            case 'payment.failed': {
                const failedPayment = event.payload.payment.entity;
                console.error(`Webhook: Payment failed for order ${failedPayment.order_id}. Reason: ${failedPayment.error_description}`);
                // Could notify user or mark booking as 'rejected'/'cancelled' here
                break;
            }
            default:
                console.log(`Unhandled Razorpay event type: ${event.event}`);
        }

        return NextResponse.json({ received: true }, { status: 200 });
    } catch (error) {
        console.error('Webhook processing error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
