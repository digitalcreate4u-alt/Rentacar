import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { CarIllustration } from "@/components/CarIllustration";
import { CheckIcon, ShieldIcon, ClockIcon } from "@/components/icons";

const perks = [
  { icon: ShieldIcon, title: "Fully insured", text: "Every rental covered" },
  { icon: ClockIcon, title: "Instant booking", text: "Confirm in seconds" },
  { icon: CheckIcon, title: "No hidden fees", text: "Transparent pricing" },
];

export const metadata = {
  title: "Sign in — Veloce",
};

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen w-full lg:grid-cols-2">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-mesh absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-indigo-600/25 blur-3xl" />
        <div className="animate-mesh absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/20 blur-3xl [animation-delay:-6s]" />
        <div className="animate-mesh absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-cyan-500/15 blur-3xl [animation-delay:-12s]" />
      </div>

      <section className="relative hidden flex-col justify-between overflow-hidden p-12 lg:flex">
        <Link href="/" className="relative flex w-fit items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 shadow-lg shadow-indigo-500/40">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white">
              <path
                d="M4 16 6 10a2 2 0 0 1 1.9-1.4h8.2A2 2 0 0 1 18 10l2 6v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Z"
                fill="currentColor"
              />
              <circle cx="8" cy="14" r="1.4" fill="#05060f" />
              <circle cx="16" cy="14" r="1.4" fill="#05060f" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight">
            Veloce<span className="text-gradient">.</span>
          </span>
        </Link>

        <div className="relative">
          <div className="mb-6 flex gap-2">
            <span className="chip">Supercars</span>
            <span className="chip">Luxury SUVs</span>
            <span className="chip">Electric</span>
          </div>
          <h2 className="max-w-md text-5xl font-bold leading-[1.1] tracking-tight">
            Drive the <span className="text-gradient">extraordinary</span>, every single day.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-400">
            Hand-picked performance machines, delivered to your door with full insurance and zero hidden costs.
          </p>

          <div className="mt-14">
            <CarIllustration
              gradient="from-indigo-500 via-violet-500 to-cyan-500"
              accent="#818cf8"
              className="animate-float w-[420px] drop-shadow-[0_20px_60px_rgba(99,102,241,0.35)]"
            />
          </div>
        </div>

        <div className="relative flex items-center gap-8">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-indigo-300">
                <perk.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-200">{perk.title}</p>
                <p className="text-xs text-slate-500">{perk.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative flex items-center justify-center px-5 py-16 lg:px-12">
        <AuthForm />
      </section>
    </main>
  );
}