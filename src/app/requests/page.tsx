'use client';
import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const API_URL = "https://slotswapper-backend.onrender.com";

type SwapRequest = {
  id: string;
  fromUserId: string;
  toUserId: string;
  fromSlotId: string;
  toSlotId: string;
  status: string;
  createdAt: string;
};

export default function RequestsPage() {
  const { user } = useUser();
  const userId = user?.id;
  const [incoming, setIncoming] = useState<SwapRequest[]>([]);
  const [outgoing, setOutgoing] = useState<SwapRequest[]>([]);

  // Fetch incoming and outgoing requests
  useEffect(() => {
    if (!userId) return;
    // Incoming requests (where you are the recipient)
    fetch(`${API_URL}/swap-requests/incoming/${userId}`)
      .then(res => res.json())
      .then(setIncoming);
    // Outgoing requests (where you are the sender)
    fetch(`${API_URL}/swap-requests/outgoing/${userId}`)
      .then(res => res.json())
      .then(setOutgoing);
  }, [userId]);

  // Accept/reject request
  const handleRespond = async (id: string, status: string) => {
    await fetch(`${API_URL}/swap-requests/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setIncoming(incoming.map(req => req.id === id ? { ...req, status } : req));
  };

  if (!userId) return <div className="max-w-2xl mx-auto p-6">Please sign in to view requests.</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Requests</h1>
      <h2 className="text-lg font-semibold mb-2">Incoming Requests</h2>
      <div className="space-y-4 mb-8">
        {incoming.length === 0 ? (
          <div className="text-sm text-gray-500">No incoming requests</div>
        ) : incoming.map(req => (
          <Card key={req.id} className="p-4 flex justify-between items-center">
            <span>
              {req.fromUserId} wants your <b>{req.toSlotId}</b>—offering <b>{req.fromSlotId}</b>
              <span className="ml-2 align-middle text-xs">({req.status})</span>
            </span>
            {req.status === 'Pending' && (
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleRespond(req.id, 'Accepted')}>Accept</Button>
                <Button size="sm" variant="destructive" onClick={() => handleRespond(req.id, 'Rejected')}>Reject</Button>
              </div>
            )}
          </Card>
        ))}
      </div>
      <h2 className="text-lg font-semibold mb-2">Outgoing Requests</h2>
      <div className="space-y-4">
        {outgoing.length === 0 ? (
          <div className="text-sm text-gray-500">No outgoing requests</div>
        ) : outgoing.map(req => (
          <Card key={req.id} className="p-4 flex justify-between items-center">
            <span>
              To {req.toUserId}: you want <b>{req.toSlotId}</b>—you offered <b>{req.fromSlotId}</b>
              <span className="ml-2 align-middle text-xs">({req.status})</span>
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
}
