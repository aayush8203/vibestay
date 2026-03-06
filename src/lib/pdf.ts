import { IBooking } from '@/models/Booking';
import { IProperty } from '@/models/Property';
import { IUser } from '@/models/User';

export const generateRentAgreement = async (
    booking: IBooking, // Populated Booking object
    property: IProperty, // Populated Property object
    renter: IUser, // Populated User object
    owner: IUser // Populated User object
) => {
    // Dynamic import to prevent main bundle bloat
    const { default: jsPDF } = await import('jspdf');
    await import('jspdf-autotable');

    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('RENT AGREEMENT', 105, 20, { align: 'center' });

    // Date
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    const today = new Date().toLocaleDateString();
    doc.text(`Date of Execution: ${today}`, 20, 35);

    // Parties
    doc.setFont('helvetica', 'bold');
    doc.text('BETWEEN', 20, 50);

    doc.setFont('helvetica', 'normal');
    doc.text(
        `Mr./Ms. ${owner.name}, Hereinafter referred to as the "OWNER/LANDLORD"`,
        20, 60
    );

    doc.setFont('helvetica', 'bold');
    doc.text('AND', 20, 75);

    doc.setFont('helvetica', 'normal');
    doc.text(
        `Mr./Ms. ${renter.name}, Hereinafter referred to as the "RENTER"`,
        20, 85
    );

    // Property details
    doc.setFont('helvetica', 'bold');
    doc.text('PREMISES', 20, 105);
    doc.setFont('helvetica', 'normal');
    doc.text(
        `The owner agrees to let out the property located at:\n${property.location.address}, ${property.location.city}, ${property.location.state} - ${property.location.zipCode}`,
        20, 115
    );

    // Terms
    doc.setFont('helvetica', 'bold');
    doc.text('TERMS AND CONDITIONS', 20, 140);

    const terms = [
        `1. The monthly rent for the premises is agreed upon as Rs. ${property.price}/- per month.`,
        `2. The tenancy shall commence from ${new Date(booking.startDate).toLocaleDateString()} to ${new Date(booking.endDate).toLocaleDateString()}.`,
        '3. The renter shall pay the rent via VibeStay platform or directly to the owner.',
        '4. The renter shall not sub-let the premises to any other party.',
        '5. Standard rules of the property regarding visitors, timings, and conduct apply.',
    ];

    doc.setFont('helvetica', 'normal');
    doc.text(terms, 20, 150);

    // Signatures
    doc.text('__________________', 30, 220);
    doc.text('OWNER SIGNATURE', 30, 225);

    doc.text('__________________', 130, 220);
    doc.text('RENTER SIGNATURE', 130, 225);

    // Save or return
    // return doc.output('blob'); // If uploading to cloud
    doc.save(`Rent_Agreement_${booking._id}.pdf`);
};
