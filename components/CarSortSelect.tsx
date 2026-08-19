"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function CarSortSelect({ currentSort }: { currentSort?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const val = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (val === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", val);
    }
    const qs = params.toString();
    router.push(qs ? `/cars?${qs}` : "/cars");
  }

  return (
    <select
      defaultValue={currentSort ?? "featured"}
      onChange={handleChange}
      className="input-field w-auto cursor-pointer py-2.5 pr-10"
    >
      <option value="featured" className="bg-ink-900">Featured</option>
      <option value="price-asc" className="bg-ink-900">Price: low to high</option>
      <option value="price-desc" className="bg-ink-900">Price: high to low</option>
      <option value="rating" className="bg-ink-900">Top rated</option>
    </select>
  );
}