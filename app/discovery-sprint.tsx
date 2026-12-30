"use client";

import { useSyncExternalStore } from "react";
import { SPRINT_BOOKING_URL } from "./ui";

const LIST_PRICE = "$2,000";
const OFFER_END_LABEL = "June 30, 2027";
/** First moment the offer is over: midnight in Cleveland after the last day. */
const OFFER_END = Date.parse("2027-07-01T00:00:00-04:00");

const subscribe = () => () => {};
const isOfferOn = () => Date.now() < OFFER_END;

/**
 * The site is a static export, so a date check at build time alone would keep
 * advertising the offer until the next deploy. Checking again in the browser
 * ends it on time; the list price takes over by itself.
 */
export function DiscoverySprint() {
  const free = useSyncExternalStore(subscribe, isOfferOn, () => true);

  return (
    <section className="bg-panel text-panel-fg">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="mb-10 font-mono text-sm uppercase tracking-widest text-panel-muted">
          <span className="text-accent">03</span> — Discovery sprint
        </p>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Not sure what you need built yet? Start here.
        </h2>
        <div className="mt-8 max-w-2xl space-y-5 leading-relaxed text-panel-muted">
          <p>
            {free ? "Two weeks, no charge." : "Two weeks, fixed price."} We dig
            into the problem, map the technical approach, and hand you a
            complete build plan: architecture, scope, timeline, and a fixed
            quote for the full project.
          </p>
          <p>
            You keep the plan whether or not you build with us.
            {!free &&
              " If you do continue, the sprint fee comes off the project cost."}
          </p>
          <p>
            {free
              ? `A discovery sprint is normally ${LIST_PRICE}. Through ${OFFER_END_LABEL}, it's free. Use it`
              : `A discovery sprint is ${LIST_PRICE}. It's the cheapest way`}{" "}
            to find out whether your project is a three-month project or a
            nine-month one, before you commit to either.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={SPRINT_BOOKING_URL}
            className="rounded bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-85"
          >
            {free
              ? "Book a free discovery sprint"
              : `Book a discovery sprint · ${LIST_PRICE}`}
          </a>
          {free && (
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-panel-muted">
              <s>{LIST_PRICE}</s>
              <span className="rounded border border-panel-muted/40 px-2 py-1 text-xs uppercase tracking-widest">
                100% off · through {OFFER_END_LABEL}
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
