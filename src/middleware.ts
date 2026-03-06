import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // Admin only routes
        if (path.startsWith('/dashboard/admin') && token?.role !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', req.url));
        }

        // Owner only routes (or Admin)
        if (path.startsWith('/dashboard/owner') && token?.role !== 'owner' && token?.role !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', req.url));
        }

        // Renter dashboard (or Admin)
        if (path.startsWith('/dashboard/renter') && token?.role !== 'renter' && token?.role !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', req.url));
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

// Apply middleware to these specific routes
export const config = {
    matcher: ['/dashboard/:path*'],
};
