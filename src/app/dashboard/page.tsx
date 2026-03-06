import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardIndexPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    const role = session.user.role || 'renter';

    if (role === 'owner' || role === 'admin') {
        redirect("/dashboard/owner");
    } else {
        redirect("/dashboard/renter");
    }

    return null; // Should not reach here due to redirects
}
