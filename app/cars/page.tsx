import Link from "next/link";
import Navbar from "@/components/Navbar";
import { CarCard } from "@/components/CarCard";
import CarSortSelect from "@/components/CarSortSelect";
import { getCars } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";
import { CalendarIcon } from "@/components/icons";

const categories = ["All", "Sports", "Supercar", "Electric", "SUV", "Grand Tourer"];

export default async function CarsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const user = await getCurrentUser();
  const { category, sort } = await searchParams;
  const cars = getCars();

  const filtered = category && category !== "All" ? cars.filter((c) => c.category === category) : [...cars];

  if (sort === "price-asc") filtered.sort((a, b) => a.pricePerDay - b.pricePerDay);
  else if (sort === "price-desc") filtered.sort((a, b) => b.pricePerDay - a.pricePerDay);
  else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar userName={user?.name ?? "Guest"} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 lg:px-8">
        <div className="animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            The fleet
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Browse <span className="text-gradient">every drive</span>
          </h1>
          <p className="mt-3 max-w-xl text-slate-400">
            {cars.length} hand-picked machines. Filter by type, or sort by price and rating.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {categories.map((cat) => {
            const active = (category ?? "All") === cat;
            return (
              <Link
                key={cat}
                href={cat === "All" ? "/cars" : `/cars?category=${encodeURIComponent(cat)}`}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </Link>
            );
          })}

          <div className="ml-auto">
            <CarSortSelect currentSort={sort} />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-indigo-500/15 text-indigo-300">
              <CalendarIcon className="h-7 w-7" />
            </span>
            <p className="mt-4 text-lg font-semibold text-white">No cars in this category yet</p>
            <Link href="/cars" className="btn-ghost mt-6">
              Show all cars
            </Link>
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