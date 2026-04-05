import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Fish, Calendar, ShoppingCart, CloudSun, User, MapPin } from 'lucide-react';

export default function FishingPlatformFinal() {
  const [email, setEmail] = useState('');
  const [trip, setTrip] = useState('');
  const [message, setMessage] = useState('');
  const [cart, setCart] = useState<string[]>([]);

  const trips = [
    { name: 'Deep Sea Adventure', price: '£180' },
    { name: 'River Fly Fishing', price: '£140' },
    { name: 'Lake Predator Session', price: '£95' },
  ];

  const products = ['Carbon Rod Pro', 'Predator Reel X', 'Premium Lure Pack'];

  const submitBooking = async () => {
    setMessage(`Booking submitted for ${trip} (${email})`);
  };

  const addToCart = (item: string) => {
    setCart([...cart, item]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto grid gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6 flex justify-between items-center">
              <h1 className="text-4xl font-bold flex items-center gap-2"><Fish /> Fishing Platform</h1>
              <div className="flex gap-3 text-sm text-slate-300">
                <span className="flex items-center gap-1"><Calendar size={16} /> Booking</span>
                <span className="flex items-center gap-1"><ShoppingCart size={16} /> Store</span>
                <span className="flex items-center gap-1"><CloudSun size={16} /> Weather</span>
                <span className="flex items-center gap-1"><User size={16} /> Dashboard</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6 grid gap-4">
              <h2 className="text-2xl font-semibold">Book a Fishing Trip</h2>
              <Input placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-slate-800 border-slate-700" />
              <Input placeholder="Trip Name" value={trip} onChange={(e) => setTrip(e.target.value)} className="bg-slate-800 border-slate-700" />
              <Button onClick={submitBooking}>Submit Booking</Button>
              {message && <p className="text-green-400">{message}</p>}
            </CardContent>
          </Card>

          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Trips</h2>
              <div className="space-y-3">
                {trips.map((t, i) => (
                  <div key={i} className="p-3 bg-slate-800 rounded-xl flex justify-between">
                    <span>{t.name}</span>
                    <span>{t.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Marketplace</h2>
              <div className="space-y-3">
                {products.map((p, i) => (
                  <div key={i} className="p-3 bg-slate-800 rounded-xl flex justify-between items-center">
                    <span>{p}</span>
                    <Button onClick={() => addToCart(p)}>Add</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><CloudSun size={18} /> Weather & Tide</h2>
              <p className="text-slate-300">12°C · Calm wind · Good tide window at 6:30 AM</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><MapPin size={18} /> Fishing Spots</h2>
              <p className="text-slate-300">Cornwall Coast · Lake District · Scottish Rivers</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-900 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Cart</h2>
            {cart.length === 0 ? <p className="text-slate-400">No items added.</p> : cart.map((item, i) => <div key={i} className="p-2 bg-slate-800 rounded mb-2">{item}</div>)}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
