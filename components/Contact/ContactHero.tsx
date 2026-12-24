"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Bot,
  ChevronDown,
  CircleHelp,
  Clock3,
  Code2,
  FileText,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Search,
  TrendingUp,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const newYorkFont = {
  fontFamily: '"New York",  Georgia, serif',
};

/* =========================================================
   DATA
========================================================= */

const services = [
  "Social Media Marketing",
  "SEO",
  "Content Marketing",
  "Performance Marketing",
  "Website Development",
  "AI Video & Creative",
  "AI Automation",
  "Not Sure Yet",
];

const goalOptionsByService: Record<string, string[]> = {
  "Social Media Marketing": [
    "Grow my social media presence",
    "Generate leads through social media",
    "Build brand awareness and engagement",
    "Create a consistent content strategy",
    "Improve content quality and performance",
  ],
  SEO: [
    "Improve Google search rankings",
    "Get more organic website traffic",
    "Generate more enquiries from search",
    "Fix technical SEO issues",
    "Improve local search visibility",
  ],
  "Content Marketing": [
    "Build a clear content strategy",
    "Create content that attracts customers",
    "Improve brand authority and trust",
    "Plan blogs and website content",
    "Generate leads through content",
  ],
  "Performance Marketing": [
    "Generate more leads through paid ads",
    "Increase sales and conversions",
    "Reach the right target audience",
    "Track and improve campaign performance",
    "Reduce wasted advertising spend",
  ],
  "Website Development": [
    "Build a new business website",
    "Redesign my existing website",
    "Improve website speed and performance",
    "Improve user experience and conversions",
    "Create landing pages for my business",
  ],
  "AI Video & Creative": [
    "Create AI product videos",
    "Create videos for ads and campaigns",
    "Develop creative content for social media",
    "Create AI brand or explainer videos",
    "Explore creative ideas for my brand",
  ],
  "AI Automation": [
    "Automate repetitive business tasks",
    "Automate lead capture and follow-ups",
    "Connect tools and business workflows",
    "Build an AI assistant for my business",
    "Save time and improve team productivity",
  ],
  "Not Sure Yet": [
    "Generate more leads and enquiries",
    "Increase sales and conversions",
    "Build brand awareness",
    "Improve my digital presence",
    "Automate business processes",
    "I’m not sure — guide me",
  ],
};

const serviceQueryMap: Record<string, string> = {
  "social-media-marketing": "Social Media Marketing",
  seo: "SEO",
  "content-marketing": "Content Marketing",
  "performance-marketing": "Performance Marketing",
  "website-development": "Website Development",
  "ai-video-creative": "AI Video & Creative",
  "ai-video-and-creative": "AI Video & Creative",
  "ai-video-editing": "AI Video & Creative",
  "ai-automation": "AI Automation",
};

const planQueryMap: Record<string, string> = {
  starter: "Starter Plan",
  foundation: "Foundation Plan",
  growth: "Growth Plan",
  scale: "Scale Plan",
  launch: "Launch Plan",
  "ai-starter": "AI Starter Plan",
  "ai-growth": "AI Growth Plan",
  "ai-scale": "AI Scale Plan",
};

const needQueryMap: Record<string, string> = {
  // Social Media
  "platform-strategy": "Platform Strategy",
  "custom-social-media-plan": "Custom Social Media Plan",

  // SEO
  "seo-opportunity-review": "Free SEO Opportunity Review",

  // Performance Marketing
  "paid-media-strategy": "Paid Media Strategy",
  "google-ads-management": "Google Ads Management",
  "paid-social-advertising": "Paid Social Advertising",
  "performance-creative": "Performance Creative",
  "landing-page-optimization": "Landing Page Optimization",
  "conversion-tracking": "Conversion Tracking",
  retargeting: "Retargeting",
  "campaign-optimization": "Campaign Optimization",
  "custom-performance-plan": "Custom Performance Marketing Plan",

  // Website Development
  "website-strategy-architecture": "Website Strategy & Architecture",
  "ux-interface-design": "UX & Interface Design",
  "custom-website-development": "Custom Website Development",
  "nextjs-website-development": "Next.js Website Development",
  "responsive-website-development": "Responsive Website Development",
  "landing-page-development": "Landing Page Development",
  "website-redesign-redevelopment": "Website Redesign & Redevelopment",
  "cms-content-management": "CMS & Content Management",
  "integrations-functionality": "Integrations & Functionality",
  "custom-web-development": "Custom Website Development Quote",

  // Content Marketing
  "content-strategy": "Content Strategy",
  "content-plan": "Content Marketing Plan",
  "content-question": "Content Marketing Question",

  // AI Video & Creative
  "ai-video-ads": "AI Video Ads",
  "ai-product-videos": "AI Product Videos",
  "ai-ugc-videos": "AI UGC Videos",
  "ai-brand-films": "AI Brand Films",
  "ai-social-videos": "AI Social Videos",
  "ai-explainer-videos": "AI Explainer Videos",
  "ai-campaign-creative": "AI Campaign Creative",
  "ai-concept-visualisation": "AI Concept Visualisation",
  "ai-presenter-videos": "AI Presenter Videos",
  "ai-creative-variations": "AI Creative Variations",
  "custom-ai-video-production": "Custom AI Video Production",

  // AI Automation
  "automation-for-team": "Automation for My Team",
  "custom-automation-system": "Custom AI Automation System",
  "automation-question": "AI Automation Question",
  "automation-discovery": "Automation Opportunity Discovery",
};

const problemRoutes = [
  {
    problem: "People can’t find us",
    service: "SEO",
    icon: Search,
    accent: "#4278A5",
    soft: "#EAF3FA",
  },
  {
    problem: "Our social media feels random",
    service: "Social Media Marketing",
    icon: Megaphone,
    accent: "#75659B",
    soft: "#F0EDF7",
  },
  {
    problem: "We have knowledge but don’t know what to publish",
    service: "Content Marketing",
    icon: FileText,
    accent: "#A17B52",
    soft: "#F7EFE3",
  },
  {
    problem: "We’re spending on ads but results are unclear",
    service: "Performance Marketing",
    icon: TrendingUp,
    accent: "#477D72",
    soft: "#E7F2EE",
  },
  {
    problem: "Our website doesn’t represent us anymore",
    service: "Website Development",
    icon: Code2,
    accent: "#4F7499",
    soft: "#E9F1F8",
  },
  {
    problem: "We need creative video content without traditional production",
    service: "AI Video & Creative",
    icon: Bot,
    accent: "#9A6E55",
    soft: "#F6ECE7",
  },
  {
    problem: "It’s a mix of things",
    service: "Not Sure Yet",
    icon: CircleHelp,
    accent: "#6C7D8B",
    soft: "#EFF3F5",
  },
];

const process = [
  {
    number: "01",
    title: "You Send the Enquiry",
    description:
      "Give us enough context to understand what you are looking for.",
  },
  {
    number: "02",
    title: "We Review It",
    description:
      "We look at the information you have provided before recommending the next step.",
  },
  {
    number: "03",
    title: "We Talk",
    description:
      "If the project looks like something we can help with, we arrange a conversation.",
  },
  {
    number: "04",
    title: "We Define the Scope",
    description:
      "We clarify priorities, services, responsibilities, deliverables and dependencies.",
  },
  {
    number: "05",
    title: "You Receive a Proposal",
    description:
      "Where appropriate, we provide a clear project or ongoing-service proposal.",
  },
  {
    number: "06",
    title: "We Start",
    description:
      "Once everything is agreed, the work moves into discovery or planning.",
  },
];

const expectations = [
  {
    title: "Scope",
    description: "What Sharp Rays is responsible for.",
  },
  {
    title: "Deliverables",
    description: "What will actually be created or managed.",
  },
  {
    title: "Inputs",
    description: "What we need from your team.",
  },
  {
    title: "Timeline",
    description: "Important stages, dependencies and approvals.",
  },
  {
    title: "Revisions",
    description: "How feedback and changes are handled.",
  },
  {
    title: "Commercials",
    description: "What the work costs and what is not included.",
  },
  {
    title: "Measurement",
    description: "How progress or outcomes will be evaluated where relevant.",
  },
];

const faqs = [
  {
    question: "Do I need to know which service I need?",
    answer:
      "No. Select the service that seems closest to what you need, or choose Not Sure Yet. You can also select your main goal from the options in the form.",
  },
  {
    question: "Do I need a full project brief?",
    answer:
      "No. Just select the service, goal, budget and timeline that best describe what you need. We will take it from there during the first conversation.",
  },
  {
    question: "Does Sharp Rays work with startups?",
    answer:
      "Yes. The right scope depends on the stage of the business, available resources and the problem that needs to be solved.",
  },
  {
    question: "Do you work with established businesses too?",
    answer:
      "Yes. Sharp Rays can support businesses that already have existing websites, marketing teams, campaigns or digital systems and need help improving a specific area.",
  },
  {
    question: "Can I contact you for just one service?",
    answer:
      "Yes. A project can focus on one service where that is all the business needs. We do not require every engagement to combine multiple services.",
  },
 
  
];

/* =========================================================
   REUSABLE SECTION LABEL
========================================================= */

function Eyebrow({
  children,
  centered = false,
}: {
  children: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span className="h-px w-9 bg-[#B79A72]" />

      <span
        className="
          text-[0.55rem]
          font-semibold
          uppercase
          tracking-[0.29em]
          text-[#92745C]
          sm:text-[0.61rem]
        "
      >
        {children}
      </span>

      {centered && <span className="h-px w-9 bg-[#B79A72]" />}
    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function ContactPage() {
  const reduceMotion = Boolean(useReducedMotion());

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [enquiryNeed, setEnquiryNeed] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [formStep, setFormStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const serviceParam = params.get("service");
    const needParam = params.get("need");
    const planParam = params.get("plan");

    if (serviceParam && serviceQueryMap[serviceParam]) {
      setSelectedServices([serviceQueryMap[serviceParam]]);
    }

    if (needParam && needQueryMap[needParam]) {
      setEnquiryNeed(needQueryMap[needParam]);
    } else {
      setEnquiryNeed("");
    }

    if (planParam && planQueryMap[planParam]) {
      setSelectedPlan(planQueryMap[planParam]);
    } else {
      setSelectedPlan("");
    }

    // Service-page CTAs have clear contact intent, so take the user
    // directly to the form while preserving the selected context.
    if (serviceParam || needParam || planParam) {
      window.setTimeout(() => {
        document.getElementById("contact-form")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 250);
    }
  }, []);

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease,
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.075,
      },
    },
  };

  const availableGoals = Array.from(
    new Set(
      (selectedServices.length ? selectedServices : ["Not Sure Yet"])
        .flatMap((service) => goalOptionsByService[service] || goalOptionsByService["Not Sure Yet"]),
    ),
  );

  const toggleGoal = (goal: string) => {
    setSelectedGoals((current) =>
      current.includes(goal)
        ? current.filter((item) => item !== goal)
        : [...current, goal],
    );
    setSubmitStatus("idle");
    setSubmitMessage("");
  };

  const toggleService = (service: string) => {
    if (service === "Not Sure Yet") {
      setSelectedServices(
        selectedServices.includes(service) ? [] : ["Not Sure Yet"],
      );
      setSelectedGoals([]);
      return;
    }

    let current = selectedServices.filter(
      (item) => item !== "Not Sure Yet",
    );

    if (current.includes(service)) {
      current = current.filter((item) => item !== service);
    } else {
      current = [...current, service];
    }

    setSelectedServices(current);
    setSelectedGoals([]);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (selectedServices.length === 0) {
      setSubmitStatus("error");
      setSubmitMessage("Please select at least one service or choose Not Sure Yet.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (selectedGoals.length === 0) {
      setSubmitStatus("error");
      setSubmitMessage("Please select at least one goal to continue.");
      setFormStep(2);
      return;
    }

    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      services: selectedServices,
      goals: selectedGoals,
      selectedPlan,
      enquiryNeed,
      message: String(formData.get("message") || "").trim(),
      websiteConfirm: String(formData.get("websiteConfirm") || "").trim(),
    };

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    // Open a blank tab immediately from the submit interaction so the
    // browser does not block the WhatsApp window after the API request.
    const whatsappWindow = window.open("about:blank", "_blank");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof result?.message === "string"
            ? result.message
            : "Something went wrong while sending your enquiry.",
        );
      }

      const whatsappMessage = [
        "*New Sharp Rays Enquiry*",
        "",
        `*Name:* ${payload.name}`,
        `*Contact Number:* ${payload.phone}`,
        `*Services:* ${payload.services.join(", ") || "Not selected"}`,
        `*Goals:* ${payload.goals.join(", ") || "Not selected"}`,
        ...(payload.selectedPlan ? [`*Selected Plan:* ${payload.selectedPlan}`] : []),
        ...(payload.enquiryNeed ? [`*Enquiry Need:* ${payload.enquiryNeed}`] : []),
        ...(payload.message ? [`*Additional Details:* ${payload.message}`] : []),
      ].join("\n");

      const whatsappUrl = `https://wa.me/919415951060?text=${encodeURIComponent(whatsappMessage)}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }

      setSubmitStatus("success");
      setSubmitMessage(
        "Thanks — your enquiry has been sent to Sharp Rays. WhatsApp is opening with your details; please tap Send to share them with us.",
      );

      form.reset();
      setSelectedServices([]);
      setSelectedGoals([]);
      setFormStep(1);
      setSelectedPlan("");
      setEnquiryNeed("");
    } catch (error) {
      whatsappWindow?.close();
      setSubmitStatus("error");
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "We couldn’t send your enquiry. Please try again or email info@sharprays.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden bg-white text-[#0B2A52]">
      {/* =====================================================
          SECTION 01 — HERO
      ===================================================== */}

     <section
  className="
    relative
    isolate
    overflow-hidden
    bg-white

    pb-16
    pt-24

    sm:pb-20
    sm:pt-28

    md:pb-24
    md:pt-32

    lg:min-h-[82vh]
    lg:pb-28
    lg:pt-36
  "
>
  {/* =====================================================
      BACKGROUND
  ===================================================== */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      inset-0
      -z-20
      overflow-hidden
    "
  >
    {/* TOP BLUE GLOW */}

    <div
      className="
        absolute
        left-1/2
        top-[-260px]

        h-[500px]
        w-[760px]

        -translate-x-1/2

        rounded-full

        bg-[#EDF5FB]

        blur-[130px]

        sm:top-[-320px]
        sm:h-[620px]
        sm:w-[1000px]

        lg:top-[-360px]
        lg:h-[720px]
        lg:w-[1250px]
        lg:blur-[165px]
      "
    />

    {/* SOFT GOLD GLOW */}

    <div
      className="
        absolute
        -right-[180px]
        bottom-[-120px]

        h-[330px]
        w-[330px]

        rounded-full

        bg-[#FBF4EA]

        blur-[100px]

        sm:h-[390px]
        sm:w-[390px]

        lg:-right-[210px]
        lg:bottom-[-100px]
        lg:h-[450px]
        lg:w-[450px]
        lg:blur-[120px]
      "
    />

    {/* VERY SOFT LEFT DETAIL */}

    <div
      className="
        absolute
        -left-[180px]
        top-[42%]

        h-[320px]
        w-[320px]

        rounded-full

        bg-[#EEF5FA]/70

        blur-[115px]
      "
    />
  </div>

  {/* =====================================================
      CONTENT
  ===================================================== */}

  <div
    className="
      relative
      z-10

      mx-auto
      grid
      w-full
      max-w-[1380px]

      grid-cols-1
      items-start
      gap-10

      px-4

      sm:gap-12
      sm:px-6
      md:px-8
      lg:grid-cols-[0.72fr_1.28fr]
      lg:gap-14
      lg:px-12
      xl:px-16
    "
  >
    {/* =====================================================
        HERO COPY
    ===================================================== */}

    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="
        mx-auto
        w-full
        max-w-[880px]

        text-center
      "
    >
      {/* EYEBROW */}

      <motion.div variants={fadeUp}>
        <Eyebrow centered>Let&apos;s Talk</Eyebrow>
      </motion.div>

      {/* HEADING */}

      <motion.h1
        variants={fadeUp}
        className="
          mx-auto
          mt-5
          max-w-[840px]

          font-serif

          text-[2.2rem]
          font-normal
          leading-[1.03]
          tracking-[-0.05em]

          text-[#0B2A52]

          sm:mt-6
          sm:text-[2.6rem]

          md:text-[2.95rem]

          lg:text-[3.1rem]

          xl:text-[3.35rem]
        "
      >
        Tell Us What You&apos;re Trying to{" "}
        <span className="italic text-[#A97C52]">
          Improve.
        </span>
      </motion.h1>

      {/* COPY */}

      <motion.div
        variants={fadeUp}
        className="
          mx-auto
          mt-5
          max-w-[680px]

          space-y-1.5

          font-serif
          text-[0.9rem]
          leading-[1.7]

          text-[#5F7488]

          sm:mt-6
          sm:space-y-2
          sm:text-[1rem]
          sm:leading-[1.75]
        "
      >
        <p>You do not need a perfect brief.</p>

        <p>
          You do not need to know exactly which service you need.
        </p>

        <p className="pt-1.5 sm:pt-2">
          Tell us what you are trying to achieve, what feels unclear or
          what is currently not working.
        </p>

        <p className="font-medium text-[#0B2A52]">
          We&apos;ll start there.
        </p>
      </motion.div>

      {/* =====================================================
          CTA BUTTONS
      ===================================================== */}

      <motion.div
        variants={fadeUp}
        className="
          mx-auto
          mt-7

          flex
          w-full
          max-w-[430px]

          flex-row
          flex-nowrap

          items-center
          justify-center

          gap-2

          sm:mt-8
          sm:max-w-none
          sm:gap-3
        "
      >
        {/* PRIMARY BUTTON */}

          {/* INNER BORDER */}

          <span
            className="
              pointer-events-none
              absolute
              inset-[2px]

              rounded-[13px]

              border
              border-white/60
            "
          />

          {/* TOP LIGHT */}

         

         

        {/* SECONDARY BUTTON */}

        <a
          href="/#services"
          title="Explore Our Services"
          style={newYorkFont}
          className="
            group
            relative

            inline-flex

            min-h-[44px]
            min-w-0
            flex-1

            items-center
            justify-center

            overflow-hidden

            rounded-[16px]

            border
            border-[#6285AD]/30

            bg-white/80

            px-3
            py-[10px]

            text-[10px]
            font-medium
            tracking-[-0.01em]

            text-[#0B2A52]

            shadow-[0_8px_30px_rgba(11,42,82,0.08)]

            backdrop-blur-[8px]

            transition-all
            duration-300
            ease-out

            hover:-translate-y-[2px]
            hover:border-[#6285AD]/40
            hover:bg-white
            hover:shadow-[0_10px_35px_rgba(98,133,173,0.15)]

            active:translate-y-0

            sm:min-h-[48px]
            sm:flex-none
            sm:px-6
            sm:py-3
            sm:text-[14px]

            md:text-[15px]
          "
        >
          {/* INNER BORDER */}

          <span
            className="
              pointer-events-none
              absolute
              inset-[2px]

              rounded-[13px]

              border
              border-white/60
            "
          />

          {/* TOP LIGHT */}

          <span
            className="
              pointer-events-none
              absolute
              inset-x-4
              top-0

              h-px

              bg-gradient-to-r
              from-transparent
              via-white
              to-transparent
            "
          />

          {/* TEXT */}

          <span
            className="
              relative
              z-10

              whitespace-nowrap

              text-[#0B2A52]
            "
          >
            Explore Our Services
          </span>
        </a>
      </motion.div>

      {/* =====================================================
          SUPPORTING LINE
      ===================================================== */}

         </motion.div>

    <div id="contact-form" className="scroll-mt-24">
      <motion.form
        onSubmit={handleSubmit}
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 28,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease }}
        className="
          rounded-[28px]
          border
          border-[#D8E3E9]
          bg-white
          p-5
          shadow-[0_24px_65px_rgba(11,42,82,0.055)]
          sm:p-7
          md:p-8
        "
      >
        {/* INTERACTIVE ENQUIRY — THREE SHORT STEPS */}
        <div className="mx-auto max-w-[760px]">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-[#92745C]">
                A quick introduction
              </p>
              <p className="mt-1 font-serif text-sm text-[#718397]">
                Just 3 quick steps. No long forms.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#D8E3E9] bg-[#F8FAFC] px-3 py-1.5 text-[0.65rem] font-semibold text-[#0B2A52]">
              Step {formStep} of 3
            </span>
          </div>

          <div className="mb-8 h-[4px] overflow-hidden rounded-full bg-[#EAF0F4]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#0B2A52] to-[#B79A72]"
              animate={{ width: `${(formStep / 3) * 100}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>

          <AnimatePresence mode="wait">
            {formStep === 1 && (
              <motion.div
                key="service-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-serif text-[1.55rem] leading-tight text-[#0B2A52] sm:text-[1.8rem]">
                  What do you need help with?
                </h3>
                <p className="mt-2 text-sm text-[#82909D]">Choose one or more services to get started.</p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { name: "SEO", icon: Search, detail: "Get discovered" },
                    { name: "Website Development", icon: Code2, detail: "Build or improve" },
                    { name: "Social Media Marketing", icon: Megaphone, detail: "Grow your presence" },
                    { name: "Performance Marketing", icon: TrendingUp, detail: "Reach more customers" },
                    { name: "AI Video & Creative", icon: Bot, detail: "Create standout content" },
                    { name: "AI Automation", icon: Clock3, detail: "Save time with AI" },
                    { name: "Content Marketing", icon: FileText, detail: "Content that connects" },
                    { name: "Not Sure Yet", icon: CircleHelp, detail: "Help me decide" },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = selectedServices.includes(item.name);
                    return (
                      <button
                        key={item.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(item.name)}
                        className={`group relative min-h-[112px] rounded-[18px] border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(11,42,82,0.08)] ${active ? "border-[#0B2A52] bg-[#F0F5F9] shadow-[0_8px_24px_rgba(11,42,82,0.08)]" : "border-[#DFE7EC] bg-white hover:border-[#A9BDCC]"}`}
                      >
                        <span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${active ? "bg-[#0B2A52] text-white" : "bg-[#F1F5F8] text-[#52718C]"}`}>
                          <Icon size={17} strokeWidth={1.7} />
                        </span>
                        <span className="block text-[0.72rem] font-semibold leading-snug text-[#0B2A52]">{item.name}</span>
                        <span className="mt-1 block text-[0.62rem] text-[#8997A3]">{item.detail}</span>
                        {active && <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#0B2A52] text-[10px] text-white">✓</span>}
                      </button>
                    );
                  })}
                </div>
                {selectedServices.length > 0 && (
                  <p className="mt-3 text-xs text-[#718397]">{selectedServices.length} selected</p>
                )}
                <div className="mt-7 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedServices.length === 0) {
                        setSubmitStatus("error");
                        setSubmitMessage("Please choose a service to continue.");
                        return;
                      }
                      setSubmitStatus("idle");
                      setSubmitMessage("");
                      setFormStep(2);
                    }}
                    className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#0B2A52] px-7 text-sm font-medium text-white shadow-[0_8px_24px_rgba(11,42,82,0.16)] transition hover:-translate-y-0.5 hover:bg-[#173B65]"
                  >
                    Continue <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            )}

            {formStep === 2 && (
              <motion.div
                key="goal-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-serif text-[1.55rem] leading-tight text-[#0B2A52] sm:text-[1.8rem]">
                  What would you like to achieve?
                </h3>
                <p className="mt-2 text-sm text-[#82909D]">
                  Choose the outcomes that matter to you. Select all that apply.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {availableGoals.map((goal) => {
                    const active = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleGoal(goal)}
                        className={`flex min-h-[58px] items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left text-[0.78rem] font-medium transition-all hover:border-[#9CB2C3] hover:bg-[#F8FAFC] ${active ? "border-[#0B2A52] bg-[#F0F5F9] text-[#0B2A52]" : "border-[#DFE7EC] bg-white text-[#304D68]"}`}
                      >
                        <span>{goal}</span>
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${active ? "border-[#0B2A52] bg-[#0B2A52] text-white" : "border-[#C9D5DE] text-transparent"}`}>
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedGoals.length > 0 && (
                  <p className="mt-3 text-xs text-[#718397]">
                    {selectedGoals.length} goal{selectedGoals.length === 1 ? "" : "s"} selected
                  </p>
                )}

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E0E7EC] pt-5">
                  <button type="button" onClick={() => setFormStep(1)} className="text-xs font-medium text-[#718397] transition hover:text-[#0B2A52]">
                    ← Back to services
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedGoals.length === 0) {
                        setSubmitStatus("error");
                        setSubmitMessage("Please select at least one goal to continue.");
                        return;
                      }
                      setSubmitStatus("idle");
                      setSubmitMessage("");
                      setFormStep(3);
                    }}
                    className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#0B2A52] px-7 text-sm font-medium text-white shadow-[0_8px_24px_rgba(11,42,82,0.16)] transition hover:-translate-y-0.5 hover:bg-[#173B65]"
                  >
                    Continue <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            )}

            {formStep === 3 && (
              <motion.div
                key="contact-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="font-serif text-[1.55rem] leading-tight text-[#0B2A52] sm:text-[1.8rem]">
                  Where can we reach you?
                </h3>
                <p className="mt-2 text-sm text-[#82909D]">Share your details and our team will get in touch.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-[#60758A]">Your Name *</span>
                    <input required name="name" autoComplete="name" placeholder="Your name" className="mt-2.5 w-full rounded-[14px] border border-[#D8E2E8] bg-[#FBFCFD] px-4 py-3.5 text-sm text-[#0B2A52] outline-none transition placeholder:text-[#A6B1BA] focus:border-[#89A4B9] focus:bg-white" />
                  </label>
                  <label className="block">
                    <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-[#60758A]">Contact Number *</span>
                    <input required type="tel" name="phone" autoComplete="tel" inputMode="tel" pattern="[+0-9()\s-]{8,20}" title="Enter a valid contact number" placeholder="Your phone number" className="mt-2.5 w-full rounded-[14px] border border-[#D8E2E8] bg-[#FBFCFD] px-4 py-3.5 text-sm text-[#0B2A52] outline-none transition placeholder:text-[#A6B1BA] focus:border-[#89A4B9] focus:bg-white" />
                  </label>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-2 block text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-[#60758A]">
                    Anything else you&apos;d like us to know? <span className="font-normal normal-case tracking-normal text-[#98A4AE]">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={1000}
                    placeholder="Briefly tell us what you're looking for..."
                    className="w-full resize-y rounded-[14px] border border-[#D8E2E8] bg-[#FBFCFD] px-4 py-3.5 text-sm leading-relaxed text-[#0B2A52] outline-none transition placeholder:text-[#A6B1BA] focus:border-[#89A4B9] focus:bg-white"
                  />
                </div>

                <input type="hidden" name="services" value={JSON.stringify(selectedServices)} />
                <input type="hidden" name="goals" value={JSON.stringify(selectedGoals)} />
                <input type="hidden" name="selectedPlan" value={selectedPlan} />
                <input type="hidden" name="enquiryNeed" value={enquiryNeed} />

                <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0">
                  <label htmlFor="websiteConfirm">Leave this field empty</label>
                  <input id="websiteConfirm" name="websiteConfirm" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#E0E7EC] pt-6 sm:flex-row sm:items-center">
                  <button type="button" onClick={() => setFormStep(2)} className="py-2 text-xs font-medium text-[#718397] transition hover:text-[#0B2A52]">← Back to goals</button>
                  <button type="submit" disabled={isSubmitting} className="inline-flex min-h-[49px] items-center justify-center gap-3 rounded-full bg-[#0B2A52] px-7 text-sm font-medium text-white shadow-[0_8px_24px_rgba(11,42,82,0.16)] transition hover:-translate-y-0.5 hover:bg-[#173B65] disabled:cursor-not-allowed disabled:opacity-60">
                    {isSubmitting ? "Sending..." : "Let’s Talk"} <span aria-hidden="true">→</span>
                  </button>
                </div>
                <p className="mt-3 text-center text-[0.68rem] text-[#94A0AA]">No pressure. Just a conversation about what your business needs.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {submitStatus !== "idle" && submitMessage && (
          <div
            role={submitStatus === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`mt-4 rounded-[14px] border px-4 py-3 font-serif text-[0.78rem] leading-[1.6] ${
              submitStatus === "success"
                ? "border-[#BFD9CE] bg-[#F3FAF6] text-[#2F6D55]"
                : "border-[#E5C7C7] bg-[#FFF7F7] text-[#9B4A4A]"
            }`}
          >
            {submitMessage}
          </div>
        )}
      </motion.form>
    </div>
  </div>
</section>

      {/* =====================================================
          SECTION 03 — NOT SURE?
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-white
          py-16
          sm:py-20
          md:py-24
          lg:py-28
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1320px]
            px-5
            sm:px-7
            md:px-9
            lg:px-12
            xl:px-16
          "
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-[1030px] text-center"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow centered>Start With the Problem</Eyebrow>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="
                mx-auto
                mt-5
                max-w-[1000px]
                font-serif
                text-[2.1rem]
                leading-[1.04]
                tracking-[-0.045em]
                text-[#0B2A52]
                sm:text-[2.6rem]
                md:text-[2.95rem]
                lg:text-[3.1rem]
                xl:text-[3.35rem]
              "
            >
              You Don&apos;t Need to Diagnose It{" "}
              <span className="italic text-[#A97C52]">
                Before You Contact Us.
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="
                mx-auto
                mt-6
                max-w-[760px]
                space-y-2
                font-serif
                text-[0.92rem]
                leading-[1.75]
                text-[#60758A]
              "
            >
              <p>Sometimes the service is obvious. Sometimes it is not.</p>
              <p>Tell us what you are seeing.</p>
            </motion.div>
          </motion.div>

          {/* DIAGNOSTIC ROUTES */}

          <div
            className="
              mx-auto
              mt-14
              max-w-[1120px]
              border-y
              border-[#DCE5EB]
            "
          >
            {problemRoutes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.problem}
                  initial={{
                    opacity: 0,
                    x: reduceMotion ? 0 : index % 2 === 0 ? -20 : 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{
                    duration: 0.55,
                    delay: reduceMotion ? 0 : index * 0.05,
                    ease,
                  }}
                  className="
                    group
                    grid
                    gap-4
                    border-b
                    border-[#E2E9EE]
                    py-5
                    last:border-b-0
                    sm:grid-cols-[60px_1fr_auto]
                    sm:items-center
                  "
                >
                  <span
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                    "
                    style={{
                      color: item.accent,
                      backgroundColor: item.soft,
                    }}
                  >
                    <Icon size={16} strokeWidth={1.7} />
                  </span>

                  <div>
                    <span
                      className="
                        text-[0.42rem]
                        font-semibold
                        uppercase
                        tracking-[0.18em]
                        text-[#9AA7B1]
                      "
                    >
                      Problem {String(index + 1).padStart(2, "0")}
                    </span>

                    <p
                      className="
                        mt-1
                        font-serif
                        text-[1rem]
                        text-[#36536D]
                      "
                    >
                      “{item.problem}”
                    </p>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                      sm:justify-end
                    "
                  >
                    <span
                      className="
                        text-[0.4rem]
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        text-[#A0AAB3]
                      "
                    >
                      Start With
                    </span>

                    <span
                      className="
                        rounded-full
                        border
                        border-[#D9E2E8]
                        bg-white
                        px-4
                        py-2
                        text-[0.56rem]
                        font-semibold
                        text-[#0B2A52]
                      "
                    >
                      {item.service}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p
            className="
              mx-auto
              mt-7
              max-w-[680px]
              text-center
              font-serif
              text-[0.92rem]
              italic
              text-[#60758A]
            "
          >
            “Not Sure Yet” is a perfectly valid starting point.
          </p>
        </div>
      </section>

     
        
       
  

      {/* =====================================================
          SECTION 05 — WHAT HAPPENS NEXT
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-white
          py-16
          sm:py-20
          md:py-24
          lg:py-28
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1340px]
            px-5
            sm:px-7
            md:px-9
            lg:px-12
            xl:px-16
          "
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-[980px] text-center"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow centered>After You Contact Us</Eyebrow>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="
                mt-5
                font-serif
                text-[2.1rem]
                leading-[1.04]
                tracking-[-0.045em]
                text-[#0B2A52]
                sm:text-[2.6rem]
                md:text-[2.95rem]
                lg:text-[3.1rem]
                xl:text-[3.35rem]
              "
            >
              Clear From the{" "}
              <span className="italic text-[#A97C52]">
                First Conversation.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="
                mx-auto
                mt-5
                max-w-[680px]
                font-serif
                text-[0.92rem]
                leading-[1.7]
                text-[#60758A]
              "
            >
              We want the beginning of the project to feel as clear as the work
              itself.
            </motion.p>
          </motion.div>

          {/* PROCESS */}

          <div
            className="
              relative
              mx-auto
              mt-14
              max-w-[1200px]
            "
          >
            <div
              className="
                absolute
                left-[7%]
                right-[7%]
                top-[25px]
                hidden
                h-px
                bg-[#DCE5EB]
                xl:block
              "
            />

            <motion.div
              initial={{ scaleX: reduceMotion ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease }}
              style={{ transformOrigin: "left" }}
              className="
                absolute
                left-[7%]
                right-[7%]
                top-[25px]
                hidden
                h-px
                bg-[linear-gradient(90deg,#0B2A52,#88A5BA,#B79A72)]
                xl:block
              "
            />

            <div
              className="
                grid
                gap-0
                border-y
                border-[#DCE5EB]
                md:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-6
              "
            >
              {process.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 24,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: reduceMotion ? 0 : index * 0.07,
                    ease,
                  }}
                  className="
                    relative
                    min-h-[220px]
                    border-b
                    border-r
                    border-[#E2E9EE]
                    px-5
                    py-5
                  "
                >
                  <span
                    className="
                      relative
                      z-10
                      flex
                      h-[50px]
                      w-[50px]
                      items-center
                      justify-center
                      rounded-full
                      border-[6px]
                      border-white
                      bg-[#EEF4F8]
                      font-serif
                      text-[0.8rem]
                      text-[#0B2A52]
                      shadow-[0_0_0_1px_#D6E1E8]
                    "
                  >
                    {item.number}
                  </span>

                  <h3
                    className="
                      mt-6
                      font-serif
                      text-[1rem]
                      leading-[1.3]
                      text-[#0B2A52]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      font-serif
                      text-[0.72rem]
                      leading-[1.6]
                      text-[#60758A]
                    "
                  >
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-9 text-center">
            <span
              className="
                text-[0.46rem]
                font-semibold
                uppercase
                tracking-[0.2em]
                text-[#92745C]
              "
            >
              The Principle
            </span>

            <p
              className="
                mt-3
                font-serif
                text-[1.35rem]
                italic
                text-[#0B2A52]
              "
            >
              Clarity Before Commitment.
            </p>
          </div>
        </div>
      </section>

     
      {/* =====================================================
          SECTION 07 — DIRECT CONTACT
      ===================================================== */}

   

     
      {/* =====================================================
          SECTION 09 — FAQ
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-white
          py-16
          sm:py-20
          md:py-24
          lg:py-28
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1240px]
            px-5
            sm:px-7
            md:px-9
            lg:px-12
            xl:px-16
          "
        >
          <div
            className="
              grid
              gap-12
              lg:grid-cols-[0.72fr_1.28fr]
              lg:gap-16
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : -28,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <Eyebrow>Contact FAQs</Eyebrow>

              <h2
                className="
                  mt-6
                  max-w-[470px]
                  font-serif
                  text-[2.1rem]
                  leading-[1.04]
                  tracking-[-0.045em]
                  text-[#0B2A52]
                  sm:text-[2.6rem]
                  md:text-[2.95rem]
                  lg:text-[3.1rem]
                  xl:text-[3.35rem]
                "
              >
                Before You Send the{" "}
                <span className="italic text-[#A97C52]">
                  Enquiry?
                </span>
              </h2>

              <p
                className="
                  mt-5
                  max-w-[420px]
                  font-serif
                  text-[0.86rem]
                  leading-[1.7]
                  text-[#60758A]
                "
              >
                Straightforward answers to common questions before the first
                conversation.
              </p>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const open = openFaq === index;

                return (
                  <div
                    key={faq.question}
                    className="
                      overflow-hidden
                      rounded-[18px]
                      border
                      border-[#6285AD]/25
                      bg-white/80
                      shadow-[0_8px_28px_rgba(11,42,82,0.055)]
                      backdrop-blur-[8px]
                    "
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(open ? null : index)
                      }
                      style={newYorkFont}
                      className="
                        group
                        relative
                        flex
                        w-full
                        items-center
                        gap-3
                        overflow-hidden
                        rounded-[16px]
                        px-4
                        py-4
                        text-left
                        transition-all
                        duration-300
                        hover:bg-white
                        sm:gap-4
                        sm:px-5
                        sm:py-5
                      "
                    >
                      <span
                        className="
                          font-serif
                          text-[1.25rem]
                          text-[#B79A72]
                        "
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className="
                          flex-1
                          font-serif
                          text-[0.98rem]
                          text-[#0B2A52]
                          sm:text-[1.03rem]
                        "
                      >
                        {faq.question}
                      </span>

                      <motion.span
                        animate={{
                          rotate: open ? 180 : 0,
                        }}
                        transition={{ duration: 0.25 }}
                        className="
                          flex
                          h-8
                          w-8
                          items-center
                          justify-center
                          rounded-full
                          bg-[#F2F6F8]
                          text-[#0B2A52]
                        "
                      >
                        <ChevronDown size={13} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.35,
                            ease,
                          }}
                          className="overflow-hidden"
                        >
                          <p
                            className="
                              max-w-[720px]
                              pb-5
                              pl-4
                              pr-4
                              sm:pl-[58px]
                              sm:pr-5
                              font-serif
                              text-[0.82rem]
                              leading-[1.7]
                              text-[#60758A]
                            "
                          >
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 10 — FINAL CTA
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-white
          pb-24
          pt-8
          sm:pb-28
          lg:pb-32
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1320px]
            px-5
            sm:px-7
            md:px-9
            lg:px-12
            xl:px-16
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 28,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease }}
            className="
              relative
              overflow-hidden
              rounded-[34px]
              border
              border-[#D4E0E8]
              bg-[linear-gradient(135deg,#EFF6FB_0%,#FFFFFF_50%,#FAF4EA_100%)]
              px-4
              py-12
              text-center
              shadow-[0_30px_80px_rgba(11,42,82,0.07)]
              sm:px-8
              sm:py-16
              md:px-10
              md:py-20
              lg:py-24
            "
          >
            {/* DECORATION */}

            <div
              className="
                pointer-events-none
                absolute
                -left-[180px]
                -top-[210px]
                h-[450px]
                w-[450px]
                rounded-full
                border
                border-[#CBDDE8]
              "
            />

            <div
              className="
                pointer-events-none
                -bottom-[210px]
                -right-[180px]
                absolute
                h-[470px]
                w-[470px]
                rounded-full
                border
                border-[#E2CBA8]
              "
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="
                relative
                z-10
                mx-auto
                max-w-[900px]
              "
            >
              <motion.div variants={fadeUp}>
                <Eyebrow centered>Ready When You Are</Eyebrow>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="
                  mx-auto
                  mt-5
                  max-w-[850px]
                  font-serif
                  text-[2.1rem]
                  leading-[1.04]
                  tracking-[-0.045em]
                  text-[#0B2A52]
                  sm:text-[2.6rem]
                  md:text-[2.95rem]
                  lg:text-[3.1rem]
                  xl:text-[3.35rem]
                "
              >
                Let&apos;s Start With{" "}
                <span className="italic text-[#A97C52]">
                  the Problem.
                </span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="
                  mx-auto
                  mt-6
                  max-w-[680px]
                  font-serif
                  text-[0.94rem]
                  leading-[1.75]
                  text-[#60758A]
                "
              >
                You do not need to arrive with the solution. Tell us what you
                want to improve, what is getting in the way and what a better
                outcome would look like.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="
                  mt-3
                  font-serif
                  text-[1.08rem]
                  italic
                  text-[#0B2A52]
                "
              >
                We&apos;ll take it from there.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="
                  mx-auto
                  mt-9
                  flex
                  w-full
                  max-w-[430px]
                  flex-row
                  flex-nowrap
                  items-center
                  justify-center
                  gap-2
                  sm:max-w-none
                  sm:gap-3
                "
              >
                <a
                  href="#contact-form"
                  title="Start a conversation with Sharp Rays"
                  style={newYorkFont}
                  className="
                    group
                    relative
                    inline-flex
                    min-h-[44px]
                    min-w-0
                    flex-1
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-[16px]
                    border
                    border-[#6285AD]/30
                    bg-white/80
                    px-3
                    py-[10px]
                    text-[10px]
                    font-medium
                    tracking-[-0.01em]
                    text-[#0B2A52]
                    shadow-[0_8px_30px_rgba(11,42,82,0.08)]
                    backdrop-blur-[8px]
                    transition-all
                    duration-300
                    ease-out
                    hover:-translate-y-[2px]
                    hover:border-[#6285AD]/40
                    hover:bg-white
                    hover:shadow-[0_10px_35px_rgba(98,133,173,0.15)]
                    active:translate-y-0
                    sm:min-h-[48px]
                    sm:flex-none
                    sm:px-6
                    sm:py-3
                    sm:text-[14px]
                    md:text-[15px]
                  "
                >
                  <span className="pointer-events-none absolute inset-[2px] rounded-[13px] border border-white/60" />
                  <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                  <span className="relative z-10 whitespace-nowrap text-[#0B2A52]">
                    Start the Conversation
                  </span>
                </a>

                <a
                  href="mailto:info@sharprays.com"
                  title="Email Sharp Rays"
                  style={newYorkFont}
                  className="
                    group
                    relative
                    inline-flex
                    min-h-[44px]
                    min-w-0
                    flex-1
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-[16px]
                    border
                    border-[#6285AD]/30
                    bg-white/80
                    px-3
                    py-[10px]
                    text-[10px]
                    font-medium
                    tracking-[-0.01em]
                    text-[#0B2A52]
                    shadow-[0_8px_30px_rgba(11,42,82,0.08)]
                    backdrop-blur-[8px]
                    transition-all
                    duration-300
                    ease-out
                    hover:-translate-y-[2px]
                    hover:border-[#6285AD]/40
                    hover:bg-white
                    hover:shadow-[0_10px_35px_rgba(98,133,173,0.15)]
                    active:translate-y-0
                    sm:min-h-[48px]
                    sm:flex-none
                    sm:px-6
                    sm:py-3
                    sm:text-[14px]
                    md:text-[15px]
                  "
                >
                  <span className="pointer-events-none absolute inset-[2px] rounded-[13px] border border-white/60" />
                  <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                  <span className="relative z-10 whitespace-nowrap text-[#0B2A52]">
                    Email Sharp Rays
                  </span>
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="
                  mx-auto
                  mt-10
                  flex
                  w-fit
                  items-center
                  gap-4
                "
              >
                <span className="h-px w-10 bg-[#D2DEE6]" />

                <span
                  className="
                    text-[0.45rem]
                    font-semibold
                    uppercase
                    tracking-[0.24em]
                    text-[#6B8194]
                  "
                >
                  Tell Us What&apos;s Next
                </span>

                <span className="h-px w-10 bg-[#D2DEE6]" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}