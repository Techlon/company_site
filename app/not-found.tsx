import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SiteFooter, SiteHeader } from "./ui";

export const metadata: Metadata = {
  title: "Page not found — Techlon",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pb-24 pt-24 md:pt-36">
          <p className="mb-10 font-mono text-sm uppercase tracking-widest text-accent">
            404
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            There&apos;s nothing at this address.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            The link may be old or mistyped. If you were looking for something
            specific, write to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline decoration-line underline-offset-4 transition-colors hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <div className="mt-10">
            <Link
              href="/"
              className="inline-block rounded bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-85"
            >
              Go to the homepage
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
