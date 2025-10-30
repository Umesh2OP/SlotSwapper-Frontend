'use client';
import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const API_URL = "https://slotswapper-backend.onrender.com";

type Slot = {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  swappable: boolean;
  userId: string;
};

export default function DashboardPage() {
  const { user } = useUser();
  const userId = user?.id;
  const [slots, setSlots] = useState<Slot[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDatetime, setNewDatetime] = useState('');
  const [editingSlot, setEditingSlot] = useState<Slot | null>(null);

  // Fetch slots on mount and when userId changes
  useEffect(() => {
    if (userId) {
      fetch(`${API_URL}/users/${userId}/slots`)
        .then((res) => res.json())
        .then((data) => setSlots(data));
    }
  }, [userId]);

  // Add new slot (POST)
  const handleAddSlot = async () => {
    if (!userId) return;
    const res = await fetch(`${API_URL}/slots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle,
        startTime: newDatetime,
        endTime: newDatetime,
        swappable: false,
        userId,
      }),
    });
    const slot = await res.json();
    setSlots([...slots, slot]);
    setDialogOpen(false);
    setNewTitle('');
    setNewDatetime('');
  };

  // Toggle swappable status (PATCH)
  const toggleSwappable = async (id: string) => {
    const slot = slots.find((s) => s.id === id);
    if (!slot) return;
    await fetch(`${API_URL}/slots/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ swappable: !slot.swappable }),
    });
    setSlots(
      slots.map((slot) =>
        slot.id === id ? { ...slot, swappable: !slot.swappable } : slot
      )
    );
  };

  // Delete slot (DELETE)
  const handleDelete = async (id: string) => {
    await fetch(`${API_URL}/slots/${id}`, {
      method: 'DELETE',
    });
    setSlots(slots.filter((slot) => slot.id !== id));
  };

  // Edit slot (open modal)
  const handleEditSlot = (slot: Slot) => {
    setEditingSlot(slot);
    setNewTitle(slot.title);
    setNewDatetime(slot.startTime); // or slot.endTime if you track both
    setEditDialogOpen(true);
  };

  // Save edit changes (PATCH)
  const handleUpdateSlot = async () => {
    if (editingSlot) {
      await fetch(`${API_URL}/slots/${editingSlot.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          startTime: newDatetime,
          endTime: newDatetime,
        }),
      });
      setSlots(
        slots.map((slot) =>
          slot.id === editingSlot.id
            ? { ...slot, title: newTitle, startTime: newDatetime, endTime: newDatetime }
            : slot
        )
      );
    }
    setEditingSlot(null);
    setEditDialogOpen(false);
    setNewTitle('');
    setNewDatetime('');
  };

  // Loading/require login fallback
  if (!userId) {
    return <div className="max-w-2xl mx-auto p-6">Please sign in to see your slots.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="mb-8 text-2xl font-bold">Your Slots</h1>
      <div className="space-y-6">
        {slots.map((slot) => (
          <Card key={slot.id} className="flex justify-between items-center p-4">
            <div>
              <div className="font-semibold">{slot.title}</div>
              <div className="text-sm text-gray-500">{slot.startTime}</div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={slot.swappable}
                onCheckedChange={() => toggleSwappable(slot.id)}
              />
              <span className="text-xs">
                {slot.swappable ? 'Swappable' : 'Busy'}
              </span>
              <Button size="sm" variant="outline" onClick={() => handleEditSlot(slot)}>
                Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleDelete(slot.id)}>
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
      {/* Add Slot Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger asChild>
          <Button className="mt-8" variant="default">
            Add Slot
          </Button>
        </DialogTrigger>
        <DialogContent>
          <h2 className="text-lg font-bold mb-4">Add Slot</h2>
          <Input
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <Input
            type="datetime-local"
            value={newDatetime}
            onChange={(e) => setNewDatetime(e.target.value)}
          />
          <Button className="mt-4 w-full" onClick={handleAddSlot}>
            Add
          </Button>
        </DialogContent>
      </Dialog>
      {/* Edit Slot Modal */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <h2 className="text-lg font-bold mb-4">Edit Slot</h2>
          <Input
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <Input
            type="datetime-local"
            value={newDatetime}
            onChange={(e) => setNewDatetime(e.target.value)}
          />
          <Button className="mt-4 w-full" onClick={handleUpdateSlot}>
            Save Changes
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
