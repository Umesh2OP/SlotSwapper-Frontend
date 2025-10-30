'use client';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { UserButton, useAuth } from "@clerk/nextjs";

export default function Navbar() {
  const { isSignedIn } = useAuth();
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white border-b shadow-sm">
      <div className="flex items-center gap-6">
        <Link href="/dashboard" className="text-lg font-semibold">SlotSwapper</Link>
        {isSignedIn && (
          <>
            <Link href="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Link href="/slots">
              <Button variant="ghost">Marketplace</Button>
            </Link>
            <Link href="/requests">
              <Button variant="ghost">Requests</Button>
            </Link>
          </>
        )}
      </div>
      <div>
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/sign-in" />
        ) : (
          <div className="flex gap-2">
            <Link href="/signin">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
