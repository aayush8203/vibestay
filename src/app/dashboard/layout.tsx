import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Home, List, Calendar, FileText, Settings, User } from "lucide-react";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    const role = session.user.role || 'renter';
    const isOwner = role === 'owner' || role === 'admin';

    const renderNavLinks = () => {
        if (isOwner) {
            return (
                <>
                    <Link href="/dashboard/owner" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                        <Home className="h-4 w-4" />
                        Overview
                    </Link>
                    <Link href="/dashboard/owner/properties" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                        <List className="h-4 w-4" />
                        My Properties
                    </Link>
                    <Link href="/dashboard/owner/bookings" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                        <Calendar className="h-4 w-4" />
                        Booking Requests
                    </Link>
                </>
            );
        }

        return (
            <>
                <Link href="/dashboard/renter" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                    <Home className="h-4 w-4" />
                    Overview
                </Link>
                <Link href="/dashboard/renter/bookings" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                    <Calendar className="h-4 w-4" />
                    My Stays
                </Link>
                <Link href="/dashboard/renter/agreements" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                    <FileText className="h-4 w-4" />
                    Agreements
                </Link>
            </>
        );
    };

    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row bg-muted/40 mt-16">
            <aside className="hidden border-r bg-background md:block md:w-64 lg:w-72">
                <div className="flex h-full flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                            <User className="h-5 w-5" />
                            <span className="capitalize">{role} Portal</span>
                        </Link>
                    </div>
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
                            {renderNavLinks()}
                        </nav>
                    </div>
                    <div className="mt-auto p-4 border-t">
                        <nav className="grid items-start text-sm font-medium">
                            <Link href="/profile" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
                                <Settings className="h-4 w-4" />
                                Settings
                            </Link>
                        </nav>
                    </div>
                </div>
            </aside>
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background rounded-tl-xl border-t border-l shadow-sm">
                {children}
            </main>
        </div>
    );
}
