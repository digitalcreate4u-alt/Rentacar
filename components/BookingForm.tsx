"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CalendarIcon, CheckIcon, ArrowRightIcon } from "@/components/icons";

const DAY_MS = 24 * 60 * 60 * 1000;

function toISODate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function BookingForm({
  carId,
  carName,
  pricePerDay,
}: {
  carId: string;
  carName: string;
  pricePerDay: number;
}) {
  const router = useRouter();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);

  const today = useMemo(() => toISODate(new Date()), []);

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const diff = new Date(endDate).getTime() - new Date(startDate).getTime();
    return diff > 0 ? Math.max(1, Math.round(diff / DAY_MS)) : 0;
  }, [startDate, endDate]);

  const total = days * pricePerDay;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carId, startDate, endDate }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Booking failed. Please try again.");
        return;
      }
      setSuccess(true);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className="card-glow p-8 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-white">Booking confirmed!</h3>
        <p className="mt-2 text-sm text-slate-400">
          Your {carName} is reserved. We have sent the details to your account.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/my-bookings" className="btn-primary">
            View my bookings
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-glow space-y-6 p-8">
      <div className="flex items-center gap-3 border-b border-white/10 pb-5">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 text-indigo-300">
          <CalendarIcon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-lg font-bold text-white">Reserve this car</h3>
          <p className="text-xs text-slate-500">Instant confirmation · Free cancellation</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="start">Pickup date</label>
          <input
            id="start"
            type="date"
            min={today}
            required
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="label" htmlFor="end">Return date</label>
          <input
            id="end"
            type="date"
            min={startDate || today}
            required
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="flex justify-between text-sm text-slate-400">
          <span>${pricePerDay} × {days || "–"} day{days === 1 ? "" : "s"}</span>
          <span>${days ? total : "–"}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>Insurance</span>
          <span className="font-medium text-emerald-400">Included</span>
        </div>
        <div className="flex justify-between border-t border-white/10 pt-3">
          <span className="font-semibold text-white">Total</span>
          <span className="text-xl font-bold text-gradient">
            {days ? `$${total.toLocaleString()}` : "—"}
          </span>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending || days === 0} className="btn-primary w-full">
        {pending ? "Reserving…" : days ? `Book ${carName}` : "Select your dates"}
      </button>
      <p className="text-center text-xs text-slate-500">
        By booking you agree to our rental terms. Fully refundable before pickup.
      </p>
    </form>
  );
}