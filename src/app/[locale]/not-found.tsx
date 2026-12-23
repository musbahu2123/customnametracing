// src/app/[locale]/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32 bg-paper">
      <div className="max-w-xl mx-auto px-4 text-center">
        <span className="inline-flex rounded-full bg-lilac border border-line px-3 py-1 text-xs font-semibold text-violet mb-4">
          404
        </span>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-ink mb-4">
          Page not found
        </h1>
        <p className="text-lg text-ink-soft mb-6">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-pill bg-violet text-white font-bold px-6 py-2.5 hover:bg-violet-hover transition-colors"
          >
            Go home
          </Link>
          <Link
            href="/name-tracing"
            className="rounded-pill border-2 border-line bg-surface text-ink font-bold px-6 py-2.5 hover:border-violet transition-colors"
          >
            Name tracing
          </Link>
        </div>
      </div>
    </section>
  );
}
