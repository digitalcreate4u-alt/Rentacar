import Link from "next/link";
import { CarIllustration } from "@/components/CarIllustration";
import type { Car } from "@/lib/types";
import { GaugeIcon, FuelIcon, UsersIcon, StarIcon, ArrowRightIcon, GearIcon } from "@/components/icons";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/cars/${car.id}`}
      className="card-glow group flex flex-col overflow-hidden"
    >
      <div className={`relative h-52 bg-gradient-to-br ${car.imageTheme} p-6`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
        <span className="absolute left-4 top-4 chip border-white/25 bg-black/25 text-white backdrop-blur">
          {car.category}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1 chip border-white/25 bg-black/25 text-white backdrop-blur">
          <StarIcon className="h-3 w-3 text-amber-300" />
          {car.rating.toFixed(1)}
        </span>
        <CarIllustration
          gradient={car.imageTheme}
          accent={car.accent}
          className="absolute bottom-2 left-1/2 w-[86%] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              {car.brand}
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-gradient">
              ${car.pricePerDay}
            </p>
            <p className="text-xs text-slate-500">/ day</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <UsersIcon className="h-4 w-4 text-indigo-300" />
            <span className="text-xs font-medium">{car.seats} seats</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <GearIcon className="h-4 w-4 text-indigo-300" />
            <span className="text-xs font-medium">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <FuelIcon className="h-4 w-4 text-indigo-300" />
            <span className="text-xs font-medium">{car.fuel}</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-300 transition-colors group-hover:bg-indigo-500/20">
            Book now
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <GaugeIcon className="h-3.5 w-3.5" />
            {car.features[0]}
          </span>
        </div>
      </div>
    </Link>
  );
}