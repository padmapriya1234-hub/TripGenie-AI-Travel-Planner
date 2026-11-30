
"use client";

import { useState } from "react";

type Trip = {
  tripTitle: string;
  destination: string;
  overview: string;
  days: {
    day: number;
    title: string;
    morning: string;
    afternoon: string;
    evening: string;
  }[];
  budgetBreakdown: {
    transport: string;
    accommodation: string;
    food: string;
    activities: string;
    total: string;
  };
  travelTips: string[];
};

export default function TripForm() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [interests, setInterests] = useState("");
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateTrip(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setTrip(null);

    try {
      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          budget,
          duration,
          travelers,
          interests,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate trip.");
      }

      setTrip(data.trip);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={generateTrip} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Destination
          </label>
          <input
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Goa, Paris, Bali"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none focus:border-emerald-600"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Travel budget
            </label>
            <select
              required
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none focus:border-emerald-600"
            >
              <option value="">Select budget</option>
              <option value="Under ₹10,000">Under ₹10,000</option>
              <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
              <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
              <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
              <option value="Above ₹1,00,000">Above ₹1,00,000</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Duration
            </label>
            <select
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none focus:border-emerald-600"
            >
              <option value="">Select duration</option>
              <option value="2 days">2 days</option>
              <option value="3 days">3 days</option>
              <option value="4 days">4 days</option>
              <option value="5 days">5 days</option>
              <option value="7 days">7 days</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Number of travellers
          </label>
          <input
            required
            type="number"
            min="1"
            max="20"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Your interests
          </label>
          <input
            required
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="Beaches, adventure, food, shopping..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none focus:border-emerald-600"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-emerald-800 px-6 py-4 font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "✨ Creating your trip..." : "✨ Generate my AI trip"}
        </button>
      </form>

      {error && (
        <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {trip && (
        <section className="mt-10 space-y-7 border-t border-stone-200 pt-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
              Your AI itinerary
            </p>
            <h2 className="mt-2 text-3xl font-extrabold">
              {trip.tripTitle}
            </h2>
            <p className="mt-3 leading-7 text-stone-600">
              {trip.overview}
            </p>
          </div>

          <div className="space-y-5">
            {trip.days.map((day) => (
              <article
                key={day.day}
                className="rounded-2xl border border-stone-200 p-6"
              >
                <h3 className="text-xl font-bold text-emerald-800">
                  Day {day.day}: {day.title}
                </h3>
                <div className="mt-4 space-y-4 text-sm leading-7 text-stone-600">
                  <p><strong>🌅 Morning:</strong> {day.morning}</p>
                  <p><strong>☀️ Afternoon:</strong> {day.afternoon}</p>
                  <p><strong>🌙 Evening:</strong> {day.evening}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[#edf3ed] p-6">
            <h3 className="text-xl font-bold">💰 Estimated Budget</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p>Transport: {trip.budgetBreakdown.transport}</p>
              <p>Accommodation: {trip.budgetBreakdown.accommodation}</p>
              <p>Food: {trip.budgetBreakdown.food}</p>
              <p>Activities: {trip.budgetBreakdown.activities}</p>
              <p className="border-t border-stone-300 pt-3 text-lg font-extrabold text-emerald-800">
                Total: {trip.budgetBreakdown.total}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold">💡 Travel Tips</h3>
            <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-stone-600">
              {trip.travelTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-stone-400">
            AI-generated estimates and suggestions. Verify prices, travel
            arrangements and opening hours before your trip.
          </p>
        </section>
      )}
    </div>
  );
}
