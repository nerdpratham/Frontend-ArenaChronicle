import { useState } from "react";

function BrandMark() {
  return (
    <div className="flex items-center gap-2">
      <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="currentColor" />
        <path d="M10 10 L14 7 L18 10 L16 16 H12 Z" fill="var(--color-brand-cream)" />
      </svg>
      <span className="text-sm font-extrabold uppercase tracking-[0.18em]">Arena Chronicle</span>
    </div>
  );
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-brand-cream text-brand-ink lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-brand-green-dark lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="absolute -right-28 top-20 h-96 w-96 rounded-full border-[56px] border-brand-orange/20" />
        <div className="absolute -bottom-36 -left-28 h-[30rem] w-[30rem] rounded-full border-[72px] border-white/5" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(/greenline.png)", backgroundSize: "cover" }} />

        <div className="relative z-10 text-white"><BrandMark /></div>

        <div className="relative z-10 max-w-xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-brand-orange">Your season starts here</p>
          <h1 className="max-w-lg text-5xl font-black leading-[0.98] tracking-tight text-white xl:text-7xl">
            Stay close to the game.
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-white/65">
            Live scores, sharp analysis and the stories behind every result — all in one place.
          </p>

          <div className="mt-12 flex items-end gap-5">
            <div className="hex-clip h-28 w-24 rotate-[-8deg] overflow-hidden border-4 border-brand-orange shadow-2xl xl:h-36 xl:w-32">
              <img src="/Messi.png" alt="Football player" className="h-full w-full object-cover object-top" />
            </div>
            <div className="mb-3 h-16 w-16 hex-clip bg-brand-orange/90" />
            <div className="mb-1 h-9 w-9 hex-clip bg-white/20" />
          </div>
        </div>

        <p className="relative z-10 text-xs font-medium uppercase tracking-widest text-white/35">News · scores · stories</p>
      </section>

      <section className="flex min-h-screen flex-col px-6 py-7 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden"><BrandMark /></div>
          <p className="text-xs font-semibold text-brand-ink/50">New here? <a href="#" className="font-bold text-brand-orange hover:underline">Create account</a></p>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <a href="/" className="mb-6 w-fit text-sm font-bold text-brand-green hover:underline">
            <span aria-hidden="true">← </span>Back to home
          </a>
          <div className="mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-green">Welcome back</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Sign in to your arena.</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-ink/60">Pick up where you left off and never miss a moment.</p>
          </div>

          <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-brand-ink/70">Email address</span>
              <input type="email" placeholder="you@example.com" className="h-14 w-full rounded-lg border border-brand-ink/15 bg-white px-4 text-sm outline-none transition placeholder:text-brand-ink/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15" />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-brand-ink/70">Password</span>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} placeholder="Enter your password" className="h-14 w-full rounded-lg border border-brand-ink/15 bg-white px-4 pr-20 text-sm outline-none transition placeholder:text-brand-ink/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/15" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-widest text-brand-green hover:text-brand-orange">{showPassword ? "Hide" : "Show"}</button>
              </div>
            </label>

            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="flex items-center gap-2 text-brand-ink/60"><input type="checkbox" className="h-4 w-4 accent-brand-orange" /> Remember me</label>
              <a href="#" className="font-bold text-brand-orange hover:underline">Forgot password?</a>
            </div>

            <button type="submit" className="mt-3 flex h-14 w-full items-center justify-center rounded-lg bg-brand-orange text-sm font-extrabold uppercase tracking-[0.18em] text-white shadow-lg shadow-brand-orange/20 transition hover:bg-brand-orange-dark hover:shadow-xl">Sign in <span className="ml-3 text-lg">→</span></button>
          </form>

          <div className="my-8 flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-brand-ink/35"><span className="h-px flex-1 bg-brand-ink/10" /> Or continue with <span className="h-px flex-1 bg-brand-ink/10" /></div>
          <button type="button" className="flex h-13 w-full items-center justify-center gap-3 rounded-lg border border-brand-ink/15 bg-white text-sm font-bold text-brand-ink transition hover:border-brand-green hover:bg-brand-green/5"><span className="text-base font-black">G</span> Continue with Google</button>
        </div>

        <p className="text-center text-[10px] font-medium uppercase tracking-widest text-brand-ink/35">By continuing, you agree to our Terms and Privacy Policy.</p>
      </section>
    </main>
  );
}
