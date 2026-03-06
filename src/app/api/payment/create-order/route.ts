import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import { Booking } from '@/models/Booking';
import { Agreement } from '@/models/Agreement';
import Razorpay from 'razorpay';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json({ message: 'Unauthorized. You must be logged in to book.' }, { status: 401 });
        }

        const body = await req.json();
        const { propertyId, startDate, endDate, totalPrice } = body;

        if (!propertyId || !startDate || !endDate || !totalPrice) {
            return NextResponse.json({ message: 'Missing required booking fields.' }, { status: 400 });
        }

        // Initialize Razorpay
        // In real environments, these should be checked. using fallbacks for safety if missing.
        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_fallback_id',
            key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_fallback_secret',
        });

        await dbConnect();

        // Security: Create the Booking Document strictly in 'pending' state
        const newBooking = await Booking.create({
            property: propertyId,
            renter: session.user.id,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            totalPrice,
            status: 'pending' // DO NOT APPROVE UNTIL RAZORPAY VERIFIES
        });

        // Generate the corresponding Digital Agreement in Draft state
        const newAgreement = await Agreement.create({
            booking: newBooking._id,
            status: 'draft',
            metadata: {
                paymentStatus: 'pending_deposit',
                termsAccepted: true
            }
        });

        // Calculate amount in Paise format for Razorpay (1 INR = 100 paise)
        const amountInPaise = Math.round(totalPrice * 100);

        // Generate Razorpay Order
        const paymentOptions = {
            amount: amountInPaise,
            currency: 'INR',
            receipt: `rcpt_${newBooking._id}`,
            notes: {
                bookingId: newBooking._id.toString(),
                renterId: session.user.id.toString(),
            }
        };

        const order = await razorpay.orders.create(paymentOptions);

        // Save order ID to booking to preserve intention integrity
        newBooking.razorpayOrderId = order.id;
        await newBooking.save();

        return NextResponse.json(
            {
                message: 'Order created successfully',
                bookingId: newBooking._id,
                agreementId: newAgreement._id,
                order, // Send order securely down to client to map Razorpay widget
            },
            { status: 201 }
        );

    } catch (error: unknown) {
        console.error('Error creating Razorpay order:', error);
        return NextResponse.json({ message: 'Failed to initiate payment gateway.' }, { status: 500 });
    }
}
