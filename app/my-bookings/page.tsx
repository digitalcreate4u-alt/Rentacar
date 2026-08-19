import Link from "next/link";
import Navbar from "@/components/Navbar";
import CancelBookingButton from "@/components/CancelBookingButton";
import { CarIllustration } from "@/components/CarIllustration";
import { getBookingsForUser, findCarById } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";
import { CalendarIcon, ArrowRightIcon, CheckIcon, ClockIcon } from "@/components/icons";

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const statusStyles: Record<string, string> = {
  confirmed: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  cancelled: "border-rose-400/30 bg-rose-500/10 text-rose-300",
  pending: "border-amber-400/30 bg-amber-500/10 text-amber-300",
};

export default async function MyBookingsPage() {
  const user = await getCurrentUser();
  const bookings = getBookingsForUser(user?.id ?? "");

  const enriched = bookings.map((b) => ({
    ...b,
    car: findCarById(b.carId) ?? null,
  }));

  return (
    <div className="flex flex-1 flex-col">
      <Navbar userName={user?.name ?? "Guest"} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 lg:px-8">
        <div className="animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Your account
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-gradient">bookings</span>
          </h1>
          <p className="mt-3 text-slate-400">
            Track, review and manage every reservation in one place.
          </p>
        </div>

        {enriched.length === 0 ? (
          <div className="card-glow mt-12 p-14 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-indigo-500/15 text-indigo-300">
              <CalendarIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-white">No bookings yet</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
              Your next adventure is waiting. Pick a car from the fleet and reserve it in seconds.
            </p>
            <Link href="/cars" className="btn-primary mt-7">
              Browse the fleet
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {enriched.map((booking) => {
              const car = booking.car;
              const totalDays = booking.totalDays;
              return (
                <div
                  key={booking.id}
                  className="card-glow grid gap-6 overflow-hidden p-6 sm:grid-cols-[1fr_auto]"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {car && (
                      <div className={`relative h-32 w-full shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${car.imageTheme} sm:w-52`}>
                        <CarIllustration
                          gradient={car.imageTheme}
                          accent={car.accent}
                          className="absolute bottom-1 left-1/2 w-[80%] -translate-x-1/2"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-bold text-white">
                          {car ? `${car.brand} ${car.name}` : "Removed car"}
                        </h3>
                        <span
                          className={`chip capitalize ${statusStyles[booking.status] ?? statusStyles.pending}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400">
                        {formatDate(booking.startDate)} → {formatDate(booking.endDate)} · {totalDays} day{totalDays === 1 ? "" : "s"}
                      </p>
                      <p className="mt-3 text-xl font-bold text-gradient">
                        ${booking.totalPrice.toLocaleString()}
                        <span className="text-xs font-medium text-slate-500">
                          {" "}total
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:justify-center">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ClockIcon className="h-3.5 w-3.5" />
                      Booked {new Date(booking.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </div>
                    {booking.status === "confirmed" && (
                      <CancelBookingButton bookingId={booking.id} />
                    )}
                    {booking.status === "confirmed" && car && (
                      <Link
                        href={`/cars/${car.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
                      >
                        View car
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    {booking.status === "cancelled" && (
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <CheckIcon className="h-3.5 w-3.5" />
                        Refund processed
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row lg:px-8">
          <p className="flex items-center gap-2 text-sm font-bold">
            Veloce<span className="text-gradient">.</span>
          </p>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Veloce Car Rental. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}