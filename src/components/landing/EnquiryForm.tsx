import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const steps = [
  {
    id: "name",
    label: "First, what's your name?",
    type: "text" as const,
    placeholder: "Your name",
  },
  {
    id: "duration",
    label: "How long have you been trying to lose weight?",
    type: "choice" as const,
    options: ["Less than 6 months", "6–12 months", "1–3 years", "More than 3 years"],
  },
  {
    id: "hurdle",
    label: "What has been your biggest hurdle in doing it?",
    type: "textarea" as const,
    placeholder: "e.g. consistency, knowing what to eat, lack of time...",
  },
  {
    id: "extra",
    label: "Anything else you want me to know before our call?",
    type: "textarea" as const,
    placeholder: "Optional — anything that might be useful",
  },
  {
    id: "phone",
    label: "What's your mobile number?",
    type: "tel" as const,
    placeholder: "Your mobile number",
  },
  {
    id: "email",
    label: "Finally, your email address?",
    type: "email" as const,
    placeholder: "Your email",
  },
];

export function EnquiryForm() {
  const [current, setCurrent] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const step = steps[current];
  const value = values[step.id] ?? "";
  const isLast = current === steps.length - 1;
  const progress = ((current) / steps.length) * 100;

  async function handleNext() {
    if (isLast) {
      setSubmitting(true);
      try {
        await fetch("https://services.leadconnectorhq.com/hooks/FmSt47hINB4PxwmdJ5Ik/webhook-trigger/cf6c1440-3cd5-4030-8040-3d6d6d81eb68", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values["name"] ?? "",
            email: values["email"] ?? "",
            phone: (values["phone"] ?? "").replace(/^0/, "+44"),
            mobile: (values["phone"] ?? "").replace(/^0/, "+44"),
            duration: values["duration"] ?? "",
            hurdle: values["hurdle"] ?? "",
            extra: values["extra"] ?? "",
          }),
        });
      } catch (_) {
        // fail silently — still show success to user
      }
      setSubmitted(true);
      setSubmitting(false);
    } else {
      setCurrent((c) => c + 1);
    }
  }

  function handleChoice(option: string) {
    setValues((v) => ({ ...v, [step.id]: option }));
  }

  const canAdvance =
    step.id === "extra" ? true : value.trim().length > 0;

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-brand">
          <Check className="size-7 text-brand-foreground" />
        </div>
        <p className="font-editorial text-xl font-bold text-foreground">You're on the list.</p>
        <p className="text-sm text-muted-foreground max-w-xs">
          I'll be in touch shortly to book our call. Talk soon.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="font-editorial text-lg font-bold text-brand">Work 1-1 with me:</p>
        <p className="font-editorial text-xl font-bold text-foreground leading-snug">
          {step.label}
        </p>
      </div>

      {step.type === "text" || step.type === "email" || step.type === "tel" ? (
        <input
          key={step.id}
          type={step.type}
          autoFocus
          value={value}
          onChange={(e) => setValues((v) => ({ ...v, [step.id]: e.target.value }))}
          onKeyDown={(e) => e.key === "Enter" && canAdvance && handleNext()}
          placeholder={step.placeholder}
          className="w-full rounded-xl bg-white/5 px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-brand"
        />
      ) : step.type === "textarea" ? (
        <textarea
          key={step.id}
          autoFocus
          rows={4}
          value={value}
          onChange={(e) => setValues((v) => ({ ...v, [step.id]: e.target.value }))}
          placeholder={step.placeholder}
          className="w-full rounded-xl bg-white/5 px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-brand resize-none"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {step.options!.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleChoice(option)}
              className={`w-full rounded-xl px-4 py-3.5 text-left text-sm font-medium ring-1 transition-all duration-150 ${
                value === option
                  ? "bg-brand text-brand-foreground ring-brand"
                  : "bg-white/5 text-foreground ring-white/10 hover:ring-white/30"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleNext}
        disabled={!canAdvance || submitting}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-9 py-4 text-[0.95rem] font-semibold tracking-[0.04em] text-brand-foreground transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 disabled:opacity-40 disabled:pointer-events-none"
      >
        {submitting ? "Sending…" : isLast ? "Submit" : "Next"}
        {!isLast && !submitting && <ArrowRight className="size-4" />}
      </button>

      {/* Progress bar */}
      <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-brand transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
