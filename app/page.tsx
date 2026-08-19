import Link from "next/link";
import Navbar from "@/components/Navbar";
import { CarCard } from "@/components/CarCard";
import { CarIllustration } from "@/components/CarIllustration";
import { getCars } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";
import {
  ArrowRightIcon,
  ShieldIcon,
  ClockIcon,
  CheckIcon,
  MapPinIcon,
  KeyIcon,
  BoltIcon,
} from "@/components/icons";

const categories = [
  { name: "Sports", emoji: "M4", from: "from-sky-500 to-indigo-700" },
  { name: "Supercar", emoji: "V10", from: "from-amber-400 to-red-600" },
  { name: "Electric", emoji: "EV", from: "from-violet-500 to-fuchsia-600" },
  { name: "SUV", emoji: "4x4", from: "from-emerald-400 to-teal-600" },
  { name: "Grand Tourer", emoji: "GT", from: "from-slate-300 to-slate-600" },
];

const perks = [
  {
    icon: ShieldIcon,
    title: "Full insurance included",
    text: "Every booking comes with comprehensive cover and zero excess drama.",
  },
  {
    icon: ClockIcon,
    title: "Instant confirmation",
    text: "Reserve your car in seconds and pick it up on the spot.",
  },
  {
    icon: CheckIcon,
    title: "Transparent pricing",
    text: "One clear daily rate. No deposits, no surprises, no hidden fees.",
  },
  {
    icon: MapPinIcon,
    title: "Delivered to you",
    text: "Airport, hotel or doorstep — we bring the keys wherever you are.",
  },
  {
    icon: KeyIcon,
    title: "Flexible cancellation",
    text: "Life happens. Change or cancel your booking up to 24h before pickup.",
  },
  {
    icon: BoltIcon,
    title: "24/7 roadside care",
    text: "Real humans on call around the clock, wherever your drive takes you.",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();
  const cars = getCars();
  const featured = cars.slice(0, 4);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar userName={user?.name ?? "Guest"} />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="grid-lines pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-0">
            <div className="animate-mesh absolute -top-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="animate-mesh absolute right-0 top-1/4 h-[26rem] w-[26rem] rounded-full bg-fuchsia-600/15 blur-3xl [animation-delay:-8s]" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-20 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-24">
            <div className="animate-fade-up">
              <span className="chip mb-6 border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
                <BoltIcon className="h-3.5 w-3.5" />
                The premium fleet, now online
              </span>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Rent the drive
                <br />
                you have been
                <br />
                <span className="text-gradient">dreaming of.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
                From blistering supercars to silent electric flagships — Veloce puts
                the world&apos;s most exciting cars in your hands, with insurance, delivery
                and total transparency included.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/cars" className="btn-primary">
                  Browse the fleet
                  <ArrowRightIcon className="h-4.5 w-4.5" />
                </Link>
                <Link href="/my-bookings" className="btn-ghost">
                  My bookings
                </Link>
              </div>

              <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
                <div>
                  <p className="text-3xl font-bold text-gradient">500+</p>
                  <p className="mt-1 text-sm text-slate-500">Premium cars</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gradient">4.9</p>
                  <p className="mt-1 text-sm text-slate-500">Average rating</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gradient">24/7</p>
                  <p className="mt-1 text-sm text-slate-500">Roadside care</p>
                </div>
              </div>
            </div>

            <div className="relative hidden animate-fade-up [animation-delay:150ms] lg:block">
              <div className="card-glow relative overflow-hidden p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-600 opacity-90" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="relative">
                  <div className="flex items-center justify-between px-2">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
                        Lamborghini
                      </p>
                      <p className="mt-1 text-2xl font-bold text-white">
                        Huracán EVO
                      </p>
                    </div>
                    <span className="rounded-full bg-black/30 px-4 py-2 text-sm font-bold text-white backdrop-blur">
                      $1,800<span className="text-xs font-medium text-white/70">/day</span>
                    </span>
                  </div>
                  <CarIllustration
                    gradient="from-amber-400 to-red-600"
                    accent="#fbbf24"
                    className="animate-float mt-6 w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
                  />
                  <div className="mt-6 flex items-center justify-between text-sm text-white/85">
                    <span>640 HP · V10</span>
                    <span>0–100 in 2.9s</span>
                    <span>★ 5.0 (96)</span>
                  </div>
                </div>
              </div>
              <div className="glass absolute -bottom-6 -left-10 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Booking confirmed</p>
                  <p className="text-xs text-slate-400">Pickup in 2 hours</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Featured fleet
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Cars our members <span className="text-gradient">love most</span>
              </h2>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
            >
              View all cars
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Explore by type
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Find your <span className="text-gradient">perfect match</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/cars?category=${encodeURIComponent(cat.name)}`}
                className={`group relative flex h-40 flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br ${cat.from} p-5`}
              >
                <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/0" />
                <span className="text-lg font-extrabold text-white drop-shadow">{cat.emoji}</span>
                <span className="mt-1 text-lg font-bold text-white drop-shadow">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-white/10 py-20">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/40 to-transparent" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Why Veloce
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Luxury without the <span className="text-gradient">hassle</span>
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {perks.map((perk) => (
                <div key={perk.title} className="card-glow p-7">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 text-indigo-300">
                    <perk.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{perk.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{perk.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-10 text-center sm:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2),transparent_55%)]" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Your next drive is one click away
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                Join thousands of drivers who swapped the ordinary for the extraordinary.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/cars"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-indigo-700 shadow-xl transition-transform hover:scale-105"
                >
                  Reserve a car
                  <ArrowRightIcon className="h-4.5 w-4.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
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