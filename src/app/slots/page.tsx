'use client';
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const API_URL = "https://slotswapper-backend.onrender.com";

type Slot = {
  id: string;
  userId: string;
  title: string;
  startTime: string;
  swappable: boolean;
};

export default function MarketplacePage() {
  const { user } = useUser();
  const userId = user?.id;
  const [swappableSlots, setSwappableSlots] = useState<Slot[]>([]);
  const [mySwappableSlots, setMySwappableSlots] = useState<Slot[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [targetSlot, setTargetSlot] = useState<Slot | null>(null);

  // Fetch marketplace slots and user's swappable slots
  useEffect(() => {
    if (!userId) return;
    // Get swappable slots from others
    fetch(`${API_URL}/swappable-slots/${userId}`)
      .then(res => res.json())
      .then(data => setSwappableSlots(data));
    // Get my own swappable slots
    fetch(`${API_URL}/users/${userId}/slots`)
      .then(res => res.json())
      .then(data =>
        setMySwappableSlots(data.filter((slot: Slot) => slot.swappable))
      );
  }, [userId]);

  const onRequestSwap = (slot: Slot) => {
    setTargetSlot(slot);
    setRequestDialogOpen(true);
  };

  // Send actual swap request
  const handleSubmit = async () => {
    if (!selectedSlotId || !userId || !targetSlot) return;
    await fetch(`${API_URL}/swap-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fromUserId: userId,
        toUserId: targetSlot.userId,
        fromSlotId: selectedSlotId,
        toSlotId: targetSlot.id,
      })
    });
    alert("Swap request sent!");
    setRequestDialogOpen(false);
    setSelectedSlotId(null);
  };

  if (!userId) return <div className="max-w-2xl mx-auto p-6">Please sign in to see the marketplace.</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="mb-8 text-2xl font-bold">Marketplace</h1>
      <div className="space-y-6">
        {swappableSlots.map(slot => (
          <Card key={slot.id} className="flex justify-between items-center p-4">
            <div>
              <div className="font-semibold">{slot.title}</div>
              <div className="text-sm text-gray-500">{slot.startTime}</div>
            </div>
            <Button onClick={() => onRequestSwap(slot)}>Request Swap</Button>
          </Card>
        ))}
      </div>
      {/* Swap Request Modal */}
      <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
        <DialogContent>
          <DialogTitle>Offer a Slot in Exchange</DialogTitle>
          <Select onValueChange={setSelectedSlotId}>
            <SelectTrigger>
              <SelectValue placeholder="Select Your Slot" />
            </SelectTrigger>
            <SelectContent>
              {mySwappableSlots.map(slot => (
                <SelectItem key={slot.id} value={slot.id}>
                  {slot.title} ({slot.startTime})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            className="mt-4 w-full"
            onClick={handleSubmit}
            disabled={!selectedSlotId}
          >
            Send Request
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
