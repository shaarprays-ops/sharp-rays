"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Globe2,
  Loader2,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";

const auditAreas = [
  {
    icon: Globe2,
    number: "01",
    title: "Website",
    description:
      "We review your website structure, messaging, user journey and obvious conversion barriers.",
  },
  {
    icon: Search,
    number: "02",
    title: "SEO Visibility",
    description:
      "We look for basic search visibility issues, on-page gaps and opportunities worth exploring.",
  },
  {
    icon: Megaphone,
    number: "03",
    title: "Social Presence",
    description:
      "We review positioning, consistency, content direction and how clearly your brand communicates.",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Growth Opportunities",
    description:
      "We identify a few practical areas where your digital presence could work harder for the business.",
  },
];

const services = [
  "SEO",
  "Social Media",
  "Performance Marketing",
  "Website",
  "Content Marketing",
  "AI Automation",
  "Not Sure Yet",
];

const challengeOptions: Record<string, string[]> = {
  SEO: [
    "My website is not ranking on Google",
    "My website gets very little organic traffic",
    "My pages are not appearing in search results",
    "I am getting traffic but not enough enquiries",
    "I want to improve local search visibility",
  ],
  "Social Media": [
    "I am not getting enough reach or engagement",
    "I struggle to create consistent content",
    "My followers are not converting into enquiries",
    "My brand presence does not look professional",
    "I need a clear social media strategy",
  ],
  "Performance Marketing": [
    "My ads are not generating quality leads",
    "My cost per lead is too high",
    "I am getting clicks but not conversions",
    "I want to start running paid campaigns",
    "I need help improving campaign performance",
  ],
  Website: [
    "My website is not getting enough enquiries",
    "My website looks outdated",
    "My website is slow or difficult to use",
    "Visitors are leaving without taking action",
    "I need a new website for my business",
  ],
  "Content Marketing": [
    "I am not sure what content to post",
    "My content is not reaching the right audience",
    "I need content that builds trust and brings leads",
    "I struggle to maintain a content calendar",
    "My brand messaging is not clear",
  ],
  "AI Automation": [
    "I spend too much time on repetitive tasks",
    "I want to automate lead follow-ups",
    "I want to automate customer communication",
    "I need help connecting my business tools",
    "I am exploring where AI can help my business",
  ],
  "Not Sure Yet": [
    "I am not getting enough business enquiries",
    "My online presence is not generating results",
    "I want to grow but do not know where to start",
    "I need help identifying what is holding my business back",
  ],
};

const whatYouGet = [
  "Initial website and digital presence review",
  "Important issues we notice",
  "3–5 priority opportunities",
  "Recommended next steps",
  "No obligation to work with us",
];

const faqs = [
  {
    question: "Is the digital marketing audit really free?",
    answer:
      "Yes. The initial audit is complimentary and there is no obligation to purchase a service.",
  },
  {
    question: "What will Sharp Rays review?",
    answer:
      "The exact review depends on your business and selected service. We may review your website, SEO visibility, social presence, conversion journey, paid marketing setup or other relevant digital touchpoints.",
  },
  {
    question: "Is this a complete technical audit?",
    answer:
      "No. The free audit is an initial review designed to identify important issues and opportunities. A complete technical audit, implementation plan or detailed strategy may require a separate project scope.",
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "We review the information you provide and use it to understand where the most useful opportunities may exist. If appropriate, we can then discuss the findings and possible next steps.",
  },
];

type FormDataState = {
  name: string;
  website: string;
  service: string;
  goal: string;
  challenge: string;
};

const initialForm: FormDataState = {
  name: "",
  website: "",
  service: "",
  goal: "",
  challenge: "",
};

const auditGoals = [
  { title: "Get more leads", description: "Turn online visitors into enquiries", icon: Megaphone },
  { title: "Improve Google visibility", description: "Help customers find my business", icon: Search },
  { title: "Improve my website", description: "Make my website work better", icon: Globe2 },
  { title: "Grow on social media", description: "Build a stronger online presence", icon: BarChart3 },
  { title: "Not sure yet", description: "Help me identify what needs attention", icon: Sparkles },
];

export default function FreeAuditClient() {
  const [form, setForm] = useState<FormDataState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const [challengeSelections, setChallengeSelections] = useState<string[]>([]);
  const [challengeDetails, setChallengeDetails] = useState("");

  function updateField(
    field: keyof FormDataState,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.service) {
      setError("Please enter your name and select an audit area.");
      return;
    }

    // Open the tab during the submit click so the browser does not block it later.
    const whatsappWindow = window.open("about:blank", "_blank");

    const submittedData = {
      ...form,
      challenge: [
        ...challengeSelections,
        challengeDetails.trim(),
      ]
        .filter(Boolean)
        .join("; "),
    };

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/free-audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submittedData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      const whatsappMessage = [
        "*New Free Audit Request*",
        "",
        `*Name:* ${submittedData.name}`,
        `*Website / Domain:* ${submittedData.website || "Not provided"}`,
        `*Audit Service:* ${submittedData.service}`,
        `*Main Goal:* ${submittedData.goal || "Not selected"}`,
        `*Challenges:* ${submittedData.challenge || "Not provided"}`,
      ].join("\n");

      const whatsappUrl = `https://wa.me/919415951060?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        // Fallback if the browser blocks the new tab.
        window.location.href = whatsappUrl;
      }

      setIsSubmitted(true);
      setForm(initialForm);
      setChallengeSelections([]);
      setChallengeDetails("");
      setStep(1);
    } catch {
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }
      setError(
        "Something went wrong while submitting your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main
      className="overflow-hidden bg-white text-[#0B2A52]"
      style={{ fontFamily: '"New York", Georgia, serif' }}
    >
      {/* HERO + AUDIT FORM */}
      <section className="relative overflow-hidden border-b border-[#0B2A52]/10">
        <div className="pointer-events-none absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-[#EAF3FC]/80 blur-[110px]" />
        <div className="pointer-events-none absolute right-[-160px] top-[-120px] h-[480px] w-[480px] rounded-full bg-[#DDEBFA]/70 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-[1680px] min-w-0 grid-cols-1 items-start gap-8 px-4 pb-12 pt-20 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-24 md:px-8 lg:gap-12 lg:px-10 lg:pb-20 lg:pt-24 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:items-start xl:gap-14 xl:px-12 xl:pb-20 xl:pt-24 2xl:gap-16">
          <div className="mx-auto w-full min-w-0 max-w-[620px] xl:mx-0 xl:py-8 2xl:py-12">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#6285AD]/20 bg-[#F7FAFD]/90 px-4 py-2">
              <Sparkles size={14} strokeWidth={1.8} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]">Free Digital Marketing Audit</span>
            </div>

            <h1 className="max-w-[620px] text-[2.55rem] leading-[1.02] tracking-[-0.045em] sm:text-[3rem] md:text-[3.35rem] xl:text-[3.8rem]" style={{ fontFamily: "Georgia, serif" }}>
              Find Out What Is Holding Your <span className="text-[#6285AD]">Digital Growth</span> Back.
            </h1>

            <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-[#0B2A52]/65 sm:text-[16px] sm:leading-8">
              Get an initial review of your website and digital presence, with clear observations, priority opportunities and practical next steps for your business.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "An initial look at your website and online presence",
                "Important gaps and opportunities worth exploring",
                "Practical next steps — without a sales obligation",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-[13px] leading-6 text-[#0B2A52]/70 sm:text-[14px]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF3FC] text-[#315D88]"><Check size={12} strokeWidth={2.2} /></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#0B2A52]/10 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B2A52]/45 sm:text-[11px]">
              <span>No Payment</span><span className="h-1 w-1 rounded-full bg-[#6285AD]/50" />
              <span>No Obligation</span><span className="h-1 w-1 rounded-full bg-[#6285AD]/50" />
              <span>Clear Direction</span>
            </div>
          </div>

          <div id="audit-form" className="mx-auto w-full min-w-0 max-w-[860px] scroll-mt-8 overflow-hidden rounded-2xl border border-[#6285AD]/20 bg-white p-4 shadow-[0_20px_60px_rgba(11,42,82,0.08)] sm:rounded-[24px] sm:p-6 md:p-7 xl:mx-0 xl:max-w-none 2xl:p-8">
            {!isSubmitted && (
              <div className="mb-7 border-b border-[#0B2A52]/10 pb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6285AD]">Your Complimentary Review</p>
                <h2 className="mt-2 text-[27px] leading-tight tracking-[-0.035em] sm:text-[30px]" style={{ fontFamily: "Georgia, serif" }}>Request Your Free Audit</h2>
              </div>
            )}
            {isSubmitted ? (
              <div className="flex min-h-[420px] w-full min-w-0 flex-col items-center justify-center px-2 text-center sm:min-h-[500px] sm:px-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF4FD]">
                  <CheckCircle2 size={30} strokeWidth={1.6} />
                </div>

                <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6285AD]">
                  Request Received
                </p>

                <h3
                  className="mt-3 max-w-[500px] text-[2.2rem] leading-[1.08] tracking-[-0.035em] sm:text-[2.7rem]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Thanks. We Have Your Details.
                </h3>

                <p className="mt-5 max-w-[500px] text-[15px] leading-7 text-[#0B2A52]/60">
                  We can now review the information you submitted and identify
                  the most relevant areas to look at.
                </p>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 rounded-[16px] border border-[#6285AD]/30 bg-white px-6 py-3.5 text-[14px] font-semibold shadow-sm transition hover:-translate-y-1"
                >
                  Submit Another Website
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full min-w-0">
                <div className="mb-7">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6285AD]">Step {step} of 3</span>
                    <span className="text-[11px] text-[#0B2A52]/45">About 20 seconds</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#EAF1F8]">
                    <div className="h-full rounded-full bg-[#6285AD] transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
                  </div>
                </div>

                {step === 1 && (
                  <div key="audit-step-1" className="animate-in fade-in slide-in-from-right-3 duration-300">
                    <h3 className="text-[22px] leading-tight tracking-[-0.03em] sm:text-[25px]" style={{ fontFamily: "Georgia, serif" }}>What would you like us to review?</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#0B2A52]/55">Choose the area where you need the most help.</p>
                    <div className="mt-5 grid grid-cols-1 gap-3 min-[520px]:grid-cols-2">
                      {services.map((service) => {
                        const active = form.service === service;
                        const Icon = service === "SEO" ? Search : service === "Social Media" ? Megaphone : service === "Performance Marketing" ? BarChart3 : service === "Website" ? Globe2 : service === "AI Automation" ? Sparkles : ArrowRight;
                        return (
                          <button key={service} type="button" onClick={() => { updateField("service", service); setError(""); setStep(2); }} className={`group flex min-h-[72px] min-w-0 flex-row items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:min-h-[78px] sm:rounded-2xl sm:px-4 sm:py-3.5 ${active ? "border-[#0B2A52] bg-[#F0F6FC]" : "border-[#6285AD]/20 bg-[#FAFCFE] hover:border-[#6285AD]/55"}`}>
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${active ? "bg-[#0B2A52] text-white" : "bg-[#EAF3FC] text-[#315D88]"}`}><Icon size={17} strokeWidth={1.7} /></span>
                            <span className="min-w-0 flex-1 break-words text-[12px] font-semibold leading-5 sm:text-[13px]">{service}</span>
                            <ArrowRight size={15} className="shrink-0 text-[#8AA2B8] transition group-hover:translate-x-0.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div key="audit-step-2" className="animate-in fade-in slide-in-from-right-3 duration-300">
                    <h3 className="text-[22px] leading-tight tracking-[-0.03em] sm:text-[25px]" style={{ fontFamily: "Georgia, serif" }}>What is your main goal?</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#0B2A52]/55">Choose what you would most like to improve.</p>
                    <div className="mt-6 space-y-3">
                      {auditGoals.map((goal) => {
                        const Icon = goal.icon;
                        const active = form.goal === goal.title;
                        return (
                          <button key={goal.title} type="button" onClick={() => { updateField("goal", goal.title); setError(""); setStep(3); }} className={`flex w-full min-w-0 items-center gap-3 rounded-xl border p-3.5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:rounded-2xl sm:p-4 ${active ? "border-[#0B2A52] bg-[#F0F6FC]" : "border-[#6285AD]/20 bg-[#FAFCFE] hover:border-[#6285AD]/55"}`}>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FC] text-[#315D88]"><Icon size={18} strokeWidth={1.7} /></span>
                            <span className="min-w-0 flex-1"><span className="block text-[13px] font-semibold">{goal.title}</span><span className="mt-1 block text-[11px] leading-4 text-[#0B2A52]/50">{goal.description}</span></span>
                            <ArrowRight size={16} className="shrink-0 text-[#6285AD]" />
                          </button>
                        );
                      })}
                    </div>
                    <button type="button" onClick={() => setStep(1)} className="mt-5 text-[12px] font-semibold text-[#6285AD] hover:text-[#0B2A52]">← Back to audit area</button>
                  </div>
                )}

                {step === 3 && (
                  <div key="audit-step-3" className="animate-in fade-in slide-in-from-right-3 duration-300">
                    <h3 className="text-[22px] leading-tight tracking-[-0.03em] sm:text-[25px]" style={{ fontFamily: "Georgia, serif" }}>Where can we reach you?</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#0B2A52]/55">Share a few details so we can prepare a more relevant review.</p>
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <FormField label="Your Name *">
                        <input required type="text" autoComplete="name" value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Enter your name" className={inputClass} />
                      </FormField>
                      <div className="sm:col-span-2">
                        <FormField label="Website / Domain (Optional)">
                          <input type="text" inputMode="url" autoComplete="url" value={form.website} onChange={(e) => updateField("website", e.target.value)} placeholder="yourwebsite.com or https://yourwebsite.com" className={inputClass} />
                        </FormField>
                      </div>
                      <div className="sm:col-span-2">
                        <div>
                          <label className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B2A52]/65">
                            What Is Your Biggest Challenge Right Now?
                          </label>
                          <p className="mb-4 text-[12px] leading-5 text-[#0B2A52]/50">
                            Select all that apply. We have suggested a few based on the service you chose.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {(challengeOptions[form.service] || challengeOptions["Not Sure Yet"]).map((option) => {
                              const selected = challengeSelections.includes(option);
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setChallengeSelections((current) => selected ? current.filter((item) => item !== option) : [...current, option])}
                                  className={`max-w-full break-words rounded-xl border px-3 py-2.5 text-left text-[11px] leading-5 transition sm:px-3.5 sm:text-[12px] ${selected ? "border-[#0B2A52] bg-[#EDF4FB] text-[#0B2A52]" : "border-[#6285AD]/20 bg-[#FAFCFE] text-[#0B2A52]/65 hover:border-[#6285AD]/55"}`}
                                >
                                  <span className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded border align-[-3px]" style={{ borderColor: selected ? "#0B2A52" : "#9AAFC4", background: selected ? "#0B2A52" : "transparent", color: "white" }}>
                                    {selected ? <Check size={11} strokeWidth={2.5} /> : null}
                                  </span>
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                          <div className="mt-5">
                            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B2A52]/55">
                              Anything else you would like us to know? <span className="font-normal normal-case tracking-normal">(Optional)</span>
                            </label>
                            <textarea
                              rows={3}
                              value={challengeDetails}
                              onChange={(e) => setChallengeDetails(e.target.value)}
                              placeholder="Add any extra details here..."
                              className={`${inputClass} resize-none`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 rounded-xl bg-[#F6F9FC] px-4 py-3 text-[12px] leading-5 text-[#0B2A52]/60">
                      <span className="font-semibold text-[#0B2A52]">Your selections:</span> {form.service} · {form.goal || "Goal not selected"}
                    </div>
                    <button type="button" onClick={() => setStep(2)} className="mt-5 text-[12px] font-semibold text-[#6285AD] hover:text-[#0B2A52]">← Back to goal</button>
                  </div>
                )}

                {error && (
                  <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-[13px] leading-5 text-red-700">{error}</p>
                )}

                {step === 3 && (
                  <button disabled={isSubmitting} type="submit" className="mt-7 flex w-full items-center justify-center gap-3 rounded-[16px] border border-[#0B2A52] bg-[#0B2A52] px-6 py-4 text-[14px] font-semibold text-white shadow-[0_16px_40px_rgba(11,42,82,0.18)] transition duration-300 hover:-translate-y-1 disabled:pointer-events-none disabled:opacity-60">
                    {isSubmitting ? <><Loader2 className="animate-spin" size={17} /> Sending Request</> : <>Request My Free Audit <ArrowRight size={17} /></>}
                  </button>
                )}

                <p className="mt-4 text-center text-[11px] leading-5 text-[#0B2A52]/40">Free, no payment and no obligation. Your audit request will be reviewed by our team.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* WHAT WE REVIEW */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[800px] text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6285AD] sm:text-xs">
              What We Look At
            </p>

            <h2
              className="mt-4 text-[2.6rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem] md:text-[2.95rem] lg:text-[3.1rem] xl:text-[3.35rem]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              A Focused Review of What Matters Most.
            </h2>

            <p className="mx-auto mt-5 max-w-[650px] text-[16px] leading-8 text-[#0B2A52]/60">
              We are not trying to overwhelm you with a hundred-point checklist.
              We focus on the issues and opportunities that could matter most
              for your business.
            </p>
          </div>

          <div className="mt-16 grid border-y border-[#0B2A52]/10 md:grid-cols-2 lg:grid-cols-4">
            {auditAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`group relative px-6 py-10 sm:px-8 lg:py-12 ${
                    index !== auditAreas.length - 1
                      ? "border-b border-[#0B2A52]/10 lg:border-b-0 lg:border-r"
                      : ""
                  } ${
                    index === 1
                      ? "md:border-b-0 lg:border-b-0"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F7FB] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#E8F1FA]">
                      <Icon size={18} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="mt-10 text-[24px] tracking-[-0.025em]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-[14px] leading-7 text-[#0B2A52]/60">
                    {item.description}
                  </p>

                  <div className="mt-8 h-[2px] w-8 bg-[#7FA6CF] transition-all duration-300 group-hover:w-16" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="bg-[#F8FBFE] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6285AD] sm:text-xs">
              What You Receive
            </p>

            <h2
              className="mt-4 text-[2.6rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem] md:text-[2.95rem] lg:text-[3.1rem] xl:text-[3.35rem]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Useful Direction. Not a Generic Sales Pitch.
            </h2>

            <p className="mt-6 max-w-[560px] text-[16px] leading-8 text-[#0B2A52]/60">
              The purpose of the audit is to help you understand where your
              current digital presence may be creating friction and where
              stronger opportunities may exist.
            </p>
          </div>

          <div className="space-y-0 border-y border-[#0B2A52]/10">
            {whatYouGet.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-[#0B2A52]/10 py-5 last:border-b-0"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF3FC]">
                  <Check size={14} strokeWidth={2} />
                </div>

                <span className="text-[15px] leading-6 sm:text-[16px]">
                  {item}
                </span>

                <span className="ml-auto text-[11px] tracking-[0.14em] text-[#0B2A52]/25">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-[#0B2A52]/10 bg-[#FAFCFE] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6285AD]">
              What Happens Next
            </p>

            <h2
              className="mt-4 text-[2.6rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem] md:text-[2.95rem] lg:text-[3.1rem] xl:text-[3.35rem]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Simple From Request to Recommendations.
            </h2>
          </div>

          <div className="mt-14 grid gap-0 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Share Your Details",
                text: "Tell us about your business, website and the area you want us to review.",
              },
              {
                number: "02",
                title: "We Review",
                text: "We look at the most relevant parts of your current digital presence.",
              },
              {
                number: "03",
                title: "Get Clear Direction",
                text: "We highlight important observations, opportunities and sensible next steps.",
              },
            ].map((step, index) => (
              <div
                key={step.number}
                className={`px-2 py-8 md:px-8 ${
                  index !== 2
                    ? "border-b border-[#0B2A52]/10 md:border-b-0 md:border-r"
                    : ""
                }`}
              >
               

                <h3 className="mt-6 text-[22px] tracking-[-0.025em]">
                  {step.title}
                </h3>

                <p className="mt-4 text-[14px] leading-7 text-[#0B2A52]/55">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6285AD]">
              Free Audit FAQs
            </p>

            <h2
              className="mt-4 text-[2.6rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem] md:text-[2.95rem] lg:text-[3.1rem] xl:text-[3.35rem]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Before You Request Your Audit.
            </h2>
          </div>

          <div className="mt-14 border-t border-[#0B2A52]/10">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#0B2A52]/10"
              >
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6">
                  <span className="text-[11px] font-semibold text-[#6285AD]">
                    0{index + 1}
                  </span>

                  <span className="flex-1 text-[16px] font-medium sm:text-[17px]">
                    {faq.question}
                  </span>

                  <span className="relative h-5 w-5">
                    <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-[#0B2A52]" />
                    <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-y-1/2 bg-[#0B2A52] transition-transform group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>

                <div className="pb-7 pl-9 pr-8">
                  <p className="max-w-[760px] text-[14px] leading-7 text-[#0B2A52]/60">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-10 sm:px-8 lg:px-12 lg:pb-12">
        <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[30px] border border-[#6285AD]/20 bg-[#F4F9FE] px-6 py-16 text-center sm:px-10 sm:py-20">
          <div className="pointer-events-none absolute left-1/2 top-[-200px] h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-white blur-[80px]" />

          <div className="relative mx-auto max-w-[780px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6285AD]">
              Your Next Step
            </p>

            <h2
              className="mt-4 text-[2.6rem] leading-[1.02] tracking-[-0.04em] sm:text-[2.6rem] md:text-[2.95rem] lg:text-[3.1rem] xl:text-[3.35rem]"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Find the Opportunities You May Be Missing.
            </h2>

            <p className="mx-auto mt-5 max-w-[600px] text-[15px] leading-7 text-[#0B2A52]/60">
              A clearer view of what is working, what is getting in the way and
              what may deserve your attention next.
            </p>

            <a
              href="#audit-form"
              title="Request Your Free Audit"
              className="mt-8 inline-flex items-center gap-3 rounded-[16px] border border-[#6285AD]/30 bg-white/80 px-7 py-4 text-[14px] font-semibold text-[#0B2A52] shadow-[0_14px_45px_rgba(11,42,82,0.10)] transition duration-300 hover:-translate-y-2"
            >
              Request My Free Audit
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B2A52]/55">
        {label}
      </span>

      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-[14px] border border-[#6285AD]/20 bg-[#FAFCFE] px-4 py-3.5 text-[14px] text-[#0B2A52] outline-none transition placeholder:text-[#0B2A52]/30 focus:border-[#6285AD]/60 focus:bg-white focus:ring-4 focus:ring-[#6285AD]/5";