import { createFileRoute } from "@tanstack/react-router";
import {
  BatteryCharging,
  Check,
  Dumbbell,
  MessageCircle,
  Pizza,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";

import { CtaButton } from "@/components/landing/CtaButton";
import { EnquiryForm } from "@/components/landing/EnquiryForm";
import { LoopDiagram } from "@/components/landing/LoopDiagram";
import { SocialProof } from "@/components/landing/SocialProof";
import {
  Section,
  Eyebrow,
  SectionTitle,
  Rule,
  Curve,
  Card,
  Pill,
  Mark,
} from "@/components/landing/Section";
import { pillars, stack, forYou, notForYou, transformations } from "@/components/landing/data";

const pillarIcons = [Dumbbell, Pizza, BatteryCharging, MessageCircle];

const title = "Work 1-1 with me";
const description =
  "Build muscle, lose fat, regain your confidence";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Work 1-1 with me",
          description,
          offers: { "@type": "Offer", price: "299", priceCurrency: "GBP" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-10 sm:pt-14">
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-x-0 top-0 -z-30 h-[640px] w-full object-cover sm:h-[600px]"
        >
          <source src="/video/hero-intro.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[648px] sm:h-[608px]"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--background) 50%, transparent) 0%, var(--background) 63%, var(--background) 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(ellipse 55% 50% at 50% 0%, var(--brand), transparent 70%)",
          }}
        />
        <div className="fade-up mx-auto w-full max-w-2xl px-5 text-center">
          <SocialProof className="mb-8 sm:mb-10" />
          <h1 className="font-editorial text-4xl leading-[1.05] font-bold text-foreground sm:text-5xl">
            Lose 10kg+ and build muscle.
            <br />
            <span className="relative inline-block px-2 mt-0">
              <span className="absolute inset-0 -z-10 rounded-md bg-brand" />
              <span className="font-extrabold text-brand-foreground text-2xl sm:text-4xl">Without overcomplicating it.</span>
            </span>
          </h1>
          <p className="font-alt mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed tracking-tight text-foreground sm:text-xl">
            If you&apos;re tired of plans that fall apart every weekend, then I&apos;m your man.
          </p>

          {/* VSL placeholder */}
          <div id="enquiry-form" className="mt-8 w-full overflow-hidden rounded-3xl bg-surface ring-1 ring-white/10 px-6 py-7 text-left">
            <EnquiryForm />
          </div>

        </div>

        {/* Transformations — continuously auto-scrolling; gradient marks the dark-to-light seam */}
        <div className="fade-up group mt-4 overflow-hidden bg-[linear-gradient(to_bottom,var(--background)_50%,#f5f0e8_50%)] py-10 sm:mt-6 sm:py-12">
          <div className="marquee flex w-max gap-4 px-5 group-hover:[animation-play-state:paused]">
            {[...transformations, ...transformations].map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="relative aspect-square w-[56vw] shrink-0 overflow-hidden rounded-2xl bg-surface ring-1 ring-white/5 sm:w-[240px]"
              >
                <img
                  src={t.src}
                  alt={t.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent px-3 pt-8 pb-3">
                  <p className="text-sm font-semibold text-[#f5f0e8]">{t.name}</p>
                  <p className="text-xs font-semibold whitespace-nowrap text-[#f5f0e8]">
                    {t.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM — light */}
      <div className="theme-light bg-background text-foreground">
        <Section className="pt-14 pb-14 sm:pt-20 sm:pb-16">
          <Eyebrow>The Problem</Eyebrow>
          <SectionTitle>
            Fitness took a <Mark>backseat</Mark>
          </SectionTitle>
          <div className="mt-6 space-y-4 text-base leading-[1.65] text-muted-foreground sm:text-[1.0625rem]">
            <p>
              When you enter your 30's, life gets more serious. Work stress, bills and pressure get
              bigger, and your health and fitness takes a back seat.
            </p>
            <p>
              As a result, you let things slip. Year after year, the weight piles on. By the time
              you finish work you're exhausted, you fall asleep for 20 minutes on the sofa, and by
              the time you wake up you're not going to the gym. You're going to the chippy.
            </p>
          </div>

          <Card className="theme-dark mt-8 rounded-[1.75rem] bg-surface px-3 py-5 text-foreground sm:px-6">
            <p className="text-center text-[0.7rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              The exhaustion loop
            </p>
            <div className="mt-3">
              <LoopDiagram />
            </div>
          </Card>

          <p className="mx-auto mt-8 max-w-xl text-center text-base leading-relaxed text-foreground sm:text-lg">
            This is the exact exhaustion loop the men I work with go through. But just like every
            bad decision fuelled the next, better decisions build positive momentum - and that
            momentum will fuel the man you're going to become.
          </p>
        </Section>
        <Curve to="ink" />
      </div>

      {/* PILLARS — dark */}
      <div className="theme-dark bg-background text-foreground">
        <Section>
          <Eyebrow>The Method</Eyebrow>
          <SectionTitle>
            Fit After 30 Makes It <Mark>Simple</Mark>
          </SectionTitle>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              const bgImages = [
                "/images/efficiency-method-bg.jpg",
                "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=60",
                "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=60",
                "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=60",
              ];
              return (
                <Card
                  key={p.title}
                  className="relative isolate min-h-[220px] overflow-hidden p-5 hover:-translate-y-1 sm:p-6"
                >
                  <>
                    <img
                      src={bgImages[i]}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover blur-[2px] scale-110"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -z-10 bg-background/90"
                    />
                  </>
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-brand">
                      <Icon className="size-4 text-brand-foreground" aria-hidden />
                    </span>
                    <span className="text-[0.65rem] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                      {p.label}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-lg font-medium tracking-[-0.01em] text-foreground sm:text-xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-muted-foreground text-balance">
                    {p.body}
                  </p>
                </Card>
              );
            })}
          </div>
        </Section>
        <Curve to="cream" flip />
      </div>

      {/* GUARANTEE — light */}
      <div className="theme-light bg-background text-foreground">
        <Section>
          <div className="rounded-[1.75rem] border-2 border-brand-strong/40 bg-surface p-5 text-center sm:p-6">
            <span className="mx-auto flex size-9 items-center justify-center rounded-2xl bg-brand">
              <ShieldCheck className="size-4 text-brand-foreground" aria-hidden />
            </span>
            <h3 className="font-editorial mt-3 text-lg font-medium tracking-[-0.01em] text-foreground sm:text-xl">
              The Guarantee
            </h3>
            <div className="mx-auto mt-2 max-w-lg space-y-3 text-sm leading-[1.55] text-muted-foreground">
              <p>
                You're right to be skeptical, you've probably been burned before by 'fitness
                influencers' who spout nonsense for views. So here's the deal.
              </p>
              <p className="font-editorial text-base leading-relaxed text-foreground italic">
                If you sign up and aren't happy with your results after 6 weeks, I'll send every
                penny back.
              </p>
              <p>
                I'm in the business of changing lives. If I can't at least get you on that
                trajectory, I don't want your money.
              </p>
              <p>
                And I'm confident enough in what I do that this decision should be a no-brainer.
              </p>
            </div>
            <button
              onClick={() => document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-5 flex w-full items-center justify-center rounded-full bg-brand px-9 py-4 text-[0.95rem] font-semibold tracking-[0.04em] text-brand-foreground transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5"
            >
              Work 1-1 with me
            </button>
          </div>
        </Section>

      </div>
    </main>
  );
}
