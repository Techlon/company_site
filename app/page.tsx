import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  HAS_BOOKING,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "./ui";
import {
  AbTestChart,
  CannibalizationChart,
  CnnChart,
  FraudChart,
  RocCurveChart,
} from "./graphics";
import { DiscoverySprint } from "./discovery-sprint";
import { SITE_URL, pageMetadata } from "./site";

const DESCRIPTION =
  "Techlon is a product engineering team for startups and small companies. We take an idea, a rough spec, or a stalled project and turn it into something real, shipped, and running in production.";

export const metadata: Metadata = pageMetadata({
  title: "Techlon — Software & AI products, end to end",
  description: DESCRIPTION,
  path: "/",
});

const TEAM = [
  {
    name: "Oluwagbemi Lesi",
    role: "Founder",
    photo: "/team/oluwagbemi.jpg",
    bio: [
      "Oluwagbemi Lesi is a product developer, data scientist and AI/ML model builder with over a decade shipping websites and apps. He specializes in predictive modeling, deep learning, and NLP.",
      "He holds an MBA in Business Analytics from Case Western Reserve University and pairs rigorous technical execution with sharp model validation instincts, built over seven years across financial services, real estate, and FinTech regulation.",
      "Recent work includes an LSTM forecasting model that cut test error by 41% and an ensemble NLP fraud-detection system (SBERT, RoBERTa, XGBoost) with an LLM auditor stage. He is fluent in PyTorch, TensorFlow, AWS, and Spark, and has a legal foundation in FinTech compliance and model risk governance.",
    ],
  },
  {
    name: "Emeka Osuagwu",
    role: "Global Engineering Manager",
    photo: "/team/emeka.jpg",
    bio: [
      "Emeka Osuagwu is an engineering leader with over a decade shipping web, mobile, and platform products across fintech, payments, and healthcare.",
      "He has led engineering teams of twenty and more, architected banking services covering loans, investments, and KYC, and run cloud migrations that cut operating costs by 30% while lifting platform performance by 40%. He builds to PCI-DSS and GDPR standards where money and patient data are involved.",
      "At Techlon he leads web and app development and product development, working across C#/.NET, Python, Go, Java, React, and React Native on AWS and GCP — microservices, Kafka, Terraform, and Docker.",
    ],
  },
];

const CAPABILITIES = [
  {
    title: "Product Development",
    body: "We start before the code. Scoping, user flows, architecture decisions, and a build plan that survives contact with reality. If you know the problem but not the shape of the solution yet, this is where we begin.",
  },
  {
    title: "Web & App Development",
    body: "Production web applications and mobile apps. Modern stack, tested, documented, and handed over in a state your own engineers can pick up. No black boxes.",
  },
  {
    title: "Data Science",
    body: "Getting answers out of data you already have. Pipelines, analysis, forecasting, dashboards your team will actually open. We start with the decision you're trying to make and work backwards.",
  },
  {
    title: "AI & Model Building",
    body: "Custom models, LLM applications, RAG systems, and evaluation to prove they work. We build AI that ships to real users — not demos that fall apart the first week under load.",
  },
  {
    title: "Digital & Social Media Marketing",
    body: "Getting what you've built in front of the people it's for. Strategy, content, social media, and paid campaigns, measured by the sign-ups and sales they bring in, not by likes.",
  },
];

const PRINCIPLES = [
  {
    title: "We scope before we quote.",
    body: "Fixed prices on vague requirements are how projects get 40% built and abandoned. We do discovery first, then quote against something real.",
  },
  {
    title: "You see working software every week.",
    body: "Not status reports. A deployed environment you can click through, from week one. If we are going the wrong direction, you will know in seven days instead of three months.",
  },
  {
    title: "One team, start to finish.",
    body: "The people on your first call are the people writing the code. No handoff to a junior team after you sign.",
  },
  {
    title: "The bill is never a surprise.",
    body: "Fixed-price sprints and a running total you can check any time. If something threatens the budget, you hear it from us first — before it costs you anything.",
  },
];

const RULEALIGN_LINKS = [
  { label: "Visit rulealign.com", href: "https://rulealign.com" },
  {
    label: "Get it on the App Store",
    href: "https://apps.apple.com/us/app/rulealign/id6844859565",
  },
];

const PROJECTS = [
  {
    title: "Sales Cannibalization",
    year: "2026",
    metric: "Adj. R² 0.9250",
    body: "A nested logit model to find the primary drivers of a company's sales — and what share of a new product's sales came from cannibalizing existing ones.",
    chart: CannibalizationChart,
  },
  {
    title: "Fake Review Detection",
    year: "2026",
    metric: "ROC-AUC 0.761 · Acc 0.744",
    body: "An ensemble of SBERT, XGBoost, and RoBERTa that detects fake product and service reviews, with an LLM auditor checking the model's calls.",
    chart: RocCurveChart,
  },
  {
    title: "A/B Testing",
    year: "2025",
    metric: "No significant lift",
    body: "A one-tailed t-test on whether a new page increased conversion. It didn't — and the null held across every heterogeneity analysis. Knowing that before rollout is the point.",
    chart: AbTestChart,
  },
  {
    title: "Image Recognition",
    year: "2023",
    metric: "Accuracy 0.9875",
    body: "A convolutional neural network for object classification, built with TensorFlow and Keras.",
    chart: CnnChart,
  },
  {
    title: "Credit Card Fraud Detection",
    year: "2022",
    metric: "F1 0.847",
    body: "A fraud pipeline in Scikit-learn comparing XGBoost, Random Forest, SVM, decision trees, and logistic regression on heavily imbalanced transaction data. Scored on F1, not accuracy — on data this skewed, accuracy flatters a model that never catches anything.",
    chart: FraudChart,
  },
];

const FAQS = [
  {
    q: "We're a startup — is this going to be too expensive?",
    a: "Depends what you need. An MVP scoped to prove one thing is a different project from a full platform, and we'll tell you which one you're actually asking for. The discovery sprint gives you a real number before you commit to anything.",
  },
  {
    q: "We have an internal team already.",
    a: "Plenty of our clients do. We come in for the piece the team doesn't have capacity or specialist depth for — an AI feature, a data pipeline, a rebuild of something creaking — and we work in your repos, your standards, your review process.",
  },
  {
    q: "Techlon is new. Why should we take the risk?",
    a: "Fair question. Three answers. You can try something we've shipped: RuleAlign, our own product, is live on the web and the App Store. The other projects above are our own work too, with the real numbers attached — including one where the honest result was that the change didn't help. And we scope in two-week increments, so you're never exposed for more than one sprint — if it isn't working, you stop, and you keep the build plan.",
  },
  {
    q: "How fast can you start?",
    a: "Usually within two weeks. Tell us your timeline on the call and we'll be straight with you about whether we can hit it.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Techlon",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/techlon-mark-light-1024.png`,
      description: DESCRIPTION,
      email: CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cleveland",
        addressRegion: "OH",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Techlon",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#questions`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <main className="flex-1">
        {/* 1. Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-24 pt-24 md:pt-36">
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            We build software and AI products end to end, from prototype to
            production.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            Techlon is a product engineering team for startups and small
            companies. We take an idea, a rough spec, or a stalled project and
            turn it into something real, shipped, and running in production —
            the design, the code, the models, and the infrastructure
            underneath.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BOOKING_URL}
              className="rounded bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-85"
            >
              Book a 30-minute call
            </a>
            <a
              href="#how-we-work"
              className="rounded border border-line px-6 py-3 font-medium transition-colors hover:border-foreground"
            >
              See how we work
            </a>
          </div>
        </section>

        {/* 2. Capabilities */}
        <section id="capabilities" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <SectionLabel n="01">Capabilities</SectionLabel>
            <p className="mb-14 max-w-2xl text-2xl font-medium tracking-tight md:text-3xl">
              Five things we do. Most projects use more than one.
            </p>
            <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title}>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{cap.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How we work */}
        <section id="how-we-work" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <SectionLabel n="02">How we work</SectionLabel>
            <p className="mb-14 max-w-2xl text-2xl font-medium tracking-tight md:text-3xl">
              Custom software goes wrong in predictable ways. Here&apos;s how we
              avoid them.
            </p>
            <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="bg-background p-8">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Discovery sprint — dark band */}
        <DiscoverySprint />

        {/* 5. What we've built */}
        <section id="work" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <SectionLabel n="04">Work</SectionLabel>
            <p className="mb-14 max-w-2xl text-2xl font-medium tracking-tight md:text-3xl">
              Things we&apos;ve made
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              {/* RuleAlign leads: it's live, so visitors can go and use it. */}
              <div className="overflow-hidden rounded-lg border border-line md:col-span-2 md:grid md:grid-cols-2">
                <div className="flex items-end justify-center border-b border-line bg-white/50 px-6 pt-8 md:border-b-0 md:border-r">
                  <Image
                    src="/work/rulealign.webp"
                    alt="The RuleAlign iPhone app, asking: Which US laws may potentially apply to your app?"
                    width={816}
                    height={1097}
                    className="w-full max-w-68"
                  />
                </div>
                <div className="p-6 md:self-center md:p-8">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">
                    2026 · <span className="text-accent">Live on web and iPhone</span>
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    RuleAlign
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    <span className="font-medium text-foreground">
                      We took RuleAlign from idea to App Store ourselves, the
                      same way we&apos;d build yours.
                    </span>{" "}
                    Answer plain questions about your app and get a dated report
                    on which US laws may apply, with steps to build and every
                    step traced to a law. It covers more than 120 federal and
                    state laws, starting with health apps.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                    {RULEALIGN_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="font-medium underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              {PROJECTS.map((project, i) => {
                const Chart = project.chart;
                return (
                  <div
                    key={project.title}
                    className={`overflow-hidden rounded-lg border border-line ${
                      i === PROJECTS.length - 1 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="border-b border-line bg-white/50 px-4 pt-4">
                      <Chart />
                    </div>
                    <div className="p-6">
                      <p className="font-mono text-xs uppercase tracking-widest text-muted">
                        {project.year} · <span className="text-accent">{project.metric}</span>
                      </p>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Who we are */}
        <section id="team" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <SectionLabel n="05">Team</SectionLabel>
            <p className="mb-6 max-w-2xl text-2xl font-medium tracking-tight md:text-3xl">
              The people who&apos;ll be building it
            </p>
            <p className="max-w-2xl leading-relaxed text-muted">
              We started Techlon because we saw startups and small and
              mid-size companies struggling to build the products and services
              their customers needed, so we stepped in to close that gap.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {/* A member goes public only once their details are real and
                  their photo file exists — no half-finished cards on the
                  live site. Drop the photo into public/team/ and they appear
                  on the next deploy. */}
              {TEAM.filter(
                (member) =>
                  !`${member.role}${member.bio.join(" ")}`.includes("[") &&
                  existsSync(join(process.cwd(), "public", member.photo)),
              ).map((member) => (
                <div
                  key={member.name}
                  className="rounded-lg border border-line p-6"
                >
                  {/* Portrait frame: 4:5 with object-top keeps the whole face
                      and bust in shot whatever the source photo's ratio. */}
                  <Image
                    src={member.photo}
                    alt={member.name}
                    width={320}
                    height={400}
                    className="mb-5 aspect-[4/5] w-40 rounded-lg object-cover object-top"
                  />
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-muted">{member.role}</p>
                  {/* hyphens-auto keeps justified text from opening up rivers
                      of whitespace in a column this narrow. */}
                  <div className="mt-3 space-y-3 hyphens-auto text-justify text-sm leading-relaxed text-muted">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 leading-relaxed text-muted">
              Want to be one of them?{" "}
              <a
                href="/careers"
                className="font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                See how we work and what we value →
              </a>
            </p>
          </div>
        </section>

        {/* 7. Questions */}
        <section id="questions" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <SectionLabel n="06">Questions</SectionLabel>
            <div className="grid gap-12 md:grid-cols-2">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {faq.q}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Closing CTA */}
        <section id="contact" className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-28 text-center">
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Tell us what you&apos;re trying to build.
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">
              Thirty minutes, no pitch deck. Bring a problem, a half-formed
              idea, or a project that&apos;s stuck — you&apos;ll leave with a
              straight answer about whether it&apos;s worth building and roughly
              what it takes.
            </p>
            <div className="mt-10">
              {/* Falls back to email until a booking link is configured. */}
              <a
                href={HAS_BOOKING ? BOOKING_URL : `mailto:${CONTACT_EMAIL}`}
                className="inline-block rounded bg-accent px-8 py-4 font-medium text-white transition-opacity hover:opacity-85"
              >
                Book a call
              </a>
              {HAS_BOOKING && (
                <p className="mt-6 text-sm text-muted">
                  Or email us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline decoration-line underline-offset-4 transition-colors hover:text-foreground"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
