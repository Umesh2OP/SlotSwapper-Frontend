import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

export const config = {
  matcher: ['/dashboard/:path*', '/slots/:path*', '/requests/:path*'], // require auth for these routes
};
