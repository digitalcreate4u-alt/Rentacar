import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import BookingForm from "@/components/BookingForm";
import { CarIllustration } from "@/components/CarIllustration";
import { findCarById } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";
import {
  UsersIcon,
  DoorIcon,
  GearIcon,
  FuelIcon,
  StarIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/icons";

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  const { id } = await params;
  const car = findCarById(id);
  if (!car) notFound();

  const specs = [
    { icon: UsersIcon, label: "Seats", value: `${car.seats}` },
    { icon: DoorIcon, label: "Doors", value: `${car.doors}` },
    { icon: GearIcon, label: "Transmission", value: car.transmission },
    { icon: FuelIcon, label: "Fuel", value: car.fuel },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <Navbar userName={user?.name ?? "Guest"} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 lg:px-8">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Back to all cars
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className={`relative h-72 overflow-hidden rounded-[2rem] bg-gradient-to-br ${car.imageTheme} p-8 sm:h-96`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.28),transparent_60%)]" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="chip border-white/25 bg-black/25 text-white backdrop-blur">
                    {car.category}
                  </span>
                  <span className="flex items-center gap-1 chip border-white/25 bg-black/25 text-white backdrop-blur">
                    <StarIcon className="h-3 w-3 text-amber-300" />
                    {car.rating.toFixed(1)} ({car.reviews} reviews)
                  </span>
                </div>
                <CarIllustration
                  gradient={car.imageTheme}
                  accent={car.accent}
                  className="mx-auto w-full max-w-lg drop-shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {car.brand}
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{car.name}</h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">{car.description}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {specs.map((spec) => (
                <div key={spec.label} className="card-glow flex flex-col items-center gap-2 p-5 text-center">
                  <spec.icon className="h-5 w-5 text-indigo-300" />
                  <span className="text-sm font-bold text-white">{spec.value}</span>
                  <span className="text-xs text-slate-500">{spec.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-xl font-bold">Highlights & features</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {car.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="card-glow mb-6 flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-slate-400">Daily rate</p>
                <p className="text-3xl font-bold text-gradient">
                  ${car.pricePerDay.toLocaleString()}
                  <span className="text-base font-medium text-slate-500">/day</span>
                </p>
              </div>
              <span className="chip border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                Available now
              </span>
            </div>
            <BookingForm carId={car.id} carName={car.name} pricePerDay={car.pricePerDay} />
          </aside>
        </div>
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