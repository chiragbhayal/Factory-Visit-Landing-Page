import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import SelectField from "./components/SelectField.jsx";
import {
  applicationText,
  emptyApplication,
  getAttribution,
  normalizePhone,
  postJson,
  validateStep,
} from "./lib/application.js";
import "./styles.css";

const assets = "/images/";
const factoryPhotos = [
  {
    label: "Raw material",
    title: "A closer look at the process.",
    image: "raw-material-processing.webp",
    alt: "Production team handling raw powder in an industrial processing room",
  },
  {
    label: "Quality lab",
    title: "Where quality comes into focus.",
    image: "quality-lab-microscopy.webp",
    alt: "Gloved laboratory technician positioning a sample slide under a microscope",
  },
  {
    label: "Blending",
    title: "Inside the making.",
    image: "blending-cleanroom.webp",
    alt: "Production team operating stainless steel blending equipment in a hygienic cleanroom",
  },
  {
    label: "Packaging",
    title: "The finishing touches.",
    image: "packaging-pouch-line.webp",
    alt: "Production team filling and sealing powder pouches on a packaging conveyor line",
  },
];
const track = (event, details = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details });
};
const safeRead = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
};
const safeSave = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Private browsing may disable storage. */
  }
};
function Icon({ name = "check", size = 22, ...props }) {
  const paths = {
    check: <path d="m5 12 4 4L19 6" />,
    play: <path d="m9 5 11 7-11 7z" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    flask: (
      <>
        <path d="M9 3h6M10 3v6l-6 10a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 15h10" />
      </>
    ),
    factory: (
      <>
        <path d="M3 21V10l6 3V7l6 4V3h6v18ZM7 17h1m4 0h1m4 0h1" />
      </>
    ),
    jar: (
      <>
        <path d="M7 3h10v4H7zM7 7c-2 1-3 3-3 5v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7c0-2-1-4-3-5M4 12h16M4 18h16" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5a8.5 8.5 0 0 1 4.7-7.6A8.4 8.4 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        <path d="M8 10h8M8 14h5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 5a5 5 0 0 1 3 5" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    chevron: <path d="m6 9 6 6 6-6" />,
    leaf: (
      <>
        <path d="M20 3C9 2 3 7 5 14s15 8 15-11ZM4 21 15 10" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.check}
    </svg>
  );
}
const processes = [
  [
    "Raw material & COA",
    "Start with the source.",
    "Understand raw whey sourcing and how a Certificate of Analysis helps evaluate each ingredient.",
    "process-raw-material-source.webp",
  ],
  [
    "Lab testing",
    "Quality, before anything.",
    "Explore the lab and discuss the checks behind ingredient identity and formulation quality.",
    "process-lab-testing.webp",
  ],
  [
    "Blending & flavours",
    "Find your signature flavour.",
    "See how ingredients come together. Discuss texture, mixability and a taste your customers will love.",
    "process-blending-flavours.webp",
  ],
  [
    "Filling & sealing",
    "Precision in every jar.",
    "Follow the filling process and see how sealing protects the finished product.",
    "process-filling-sealing.webp",
  ],
  [
    "Label & packaging",
    "Make it unmistakably yours.",
    "Explore label design, packaging choices and the details that bring your brand to life.",
    "process-label-packaging.webp",
  ],
  [
    "Dispatch to your brand",
    "Ready for your next chapter.",
    "Discuss production planning and the steps between your first formulation and a market-ready product.",
    "sterile-powder-processing-facility.webp",
  ],
];
const faqs = [
  [
    "Where is the factory?",
    "Our factory is in Surat, Gujarat, at RJD Textile Park, Ichchhapor, Hazira Road, Surat 394510. Our team shares the meeting point and contact person after your visit is approved.",
  ],
  [
    "How long is the visit?",
    "The experience is planned as a one-day visit. Your confirmed schedule and arrival time will be shared by the team before you travel.",
  ],
  [
    "Is there a fee for the visit?",
    "Our team will explain any applicable visit arrangements during your screening call. Please confirm these details before making travel plans.",
  ],
  [
    "What is the minimum order quantity?",
    "Minimum order quantities and costing are discussed on your call, based on your product and packaging requirements.",
  ],
  [
    "Can I bring a business partner?",
    "You can request a visit for up to three people in the application. All visitors are subject to approval and batch availability.",
  ],
  [
    "Do I need GST or FSSAI registration already?",
    "You can apply while planning your brand. Share your current stage with the team; they will discuss the registrations needed for your launch.",
  ],
  [
    "Can I see the factory online first?",
    "Yes. Explore the photo walkthrough on this page. If you would like an online tour or a discussion before travelling, mention it in your application.",
  ],
  [
    "What if I miss my confirmed slot?",
    "Contact the team as early as possible. Rescheduling is subject to availability and approval; the team can also discuss an online introduction.",
  ],
];
function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
function Jar({
  brand = "YOUR BRAND",
  color = "#202a32",
  style = "Signature",
  flavour = "Chocolate",
  product = "Whey Protein",
  id = "jar",
  svgRef,
}) {
  const accent =
    style === "Bold" ? "#b7e350" : style === "Minimal" ? "#e7e9e1" : "#99c229";
  return (
    <svg
      ref={svgRef}
      className="jar-svg"
      viewBox="0 0 400 470"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${brand || "Your Brand"} ${product} concept jar in ${flavour}`}
    >
      <defs>
        <linearGradient id={`${id}-body`}>
          <stop stopColor="#000" stopOpacity=".4" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".13" />
          <stop offset=".65" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x2="0" y2="1">
          <stop stopColor="#3a4146" />
          <stop offset="1" stopColor="#11171b" />
        </linearGradient>
        <filter
          id={`${id}-shadow`}
          x="-50%"
          width="200%"
          y="-50%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <ellipse
        cx="200"
        cy="432"
        rx="119"
        ry="13"
        fill="#192213"
        opacity=".18"
        filter={`url(#${id}-shadow)`}
      />
      <path
        d="M113 96h174v31c27 13 34 28 34 52v217c0 26-242 26-242 0V179c0-24 7-39 34-52z"
        fill={color}
      />
      <path
        d="M113 96h174v31c27 13 34 28 34 52v217c0 26-242 26-242 0V179c0-24 7-39 34-52z"
        fill={`url(#${id}-body)`}
      />
      <rect
        x="101"
        y="63"
        width="198"
        height="54"
        rx="11"
        fill={`url(#${id}-lid)`}
      />
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          d={`M${108 + i * 5.9} 70v38`}
          stroke="#ffffff"
          strokeOpacity=".09"
          strokeWidth="2"
        />
      ))}
      <path
        d="M79 192q121 20 242 0v168q-121 20-242 0Z"
        fill={style === "Minimal" ? "#f4f5f0" : "#f9faf5"}
      />
      <path d="M79 192q121 20 242 0v14q-121 20-242 0Z" fill={accent} />
      <text
        x="200"
        y="246"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontWeight="900"
        fontSize={brand.length > 15 ? "17" : "23"}
        textLength={brand.length > 15 ? 208 : undefined}
        lengthAdjust="spacingAndGlyphs"
        fill="#172328"
      >
        {(brand || "YOUR BRAND").toUpperCase().slice(0, 25)}
      </text>
      <text
        x="200"
        y="270"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontSize="9"
        letterSpacing="3"
        fill="#687466"
      >
        SPORTS NUTRITION
      </text>
      <text
        x="200"
        y="308"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontWeight="900"
        fontSize="24"
        fill="#172328"
      >
        {product.toUpperCase()}
      </text>
      <rect x="143" y="324" width="114" height="23" rx="11" fill={accent} />
      <text
        x="200"
        y="339"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontWeight="700"
        fontSize="10"
        fill="#182318"
      >
        {flavour.toUpperCase()}
      </text>
      <text
        x="200"
        y="389"
        textAnchor="middle"
        fontFamily="Arial,sans-serif"
        fontSize="8"
        letterSpacing="2"
        fill={color === "#e1e3db" ? "#172328" : "#d7dccf"}
      >
        YOUR IDEA. YOUR IDENTITY.
      </text>
    </svg>
  );
}
function Modal({ children, title, close, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-label={title}
    >
      <button
        className="icon-button modal-close"
        onClick={close}
        aria-label="Close dialog"
      >
        <Icon name="close" />
      </button>
      {children}
    </dialog>
  );
}
function App() {
  const [config, setConfig] = useState(null);
  const [configError, setConfigError] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [privacy, setPrivacy] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);
  const [brand, setBrand] = useState("YOUR BRAND");
  const [product, setProduct] = useState("Whey Protein");
  const [flavour, setFlavour] = useState("Chocolate");
  const [jarColor, setJarColor] = useState("#202a32");
  const [labelStyle, setLabelStyle] = useState("Signature");
  const [mockupModal, setMockupModal] = useState(false);
  const [mockupMessage, setMockupMessage] = useState("");
  const [exitOpen, setExitOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const savedDraft = useRef(safeRead("gomzi-visit-draft"));
  const [form, setForm] = useState({
    ...emptyApplication,
    ...savedDraft.current?.values,
  });
  const [step, setStep] = useState(savedDraft.current?.step || 0);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpChallenge, setOtpChallenge] = useState("");
  const [otp, setOtp] = useState("");
  const [verification, setVerification] = useState(null);
  const [otpBusy, setOtpBusy] = useState(false);
  const [otpMessage, setOtpMessage] = useState("");
  const jarRef = useRef(null);
  const formHeading = useRef(null);
  const attribution = useRef(
    safeRead("gomzi-attribution") || getAttribution(location.search),
  );
  const showFactoryImages = () => {
    document.getElementById("tour")?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    track("factory_gallery_viewed");
  };
  useEffect(() => {
    fetch("/content.json", { signal: AbortSignal.timeout(10000) })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(async (data) => {
        if (data.batchesEndpoint) {
          try {
            const r = await fetch(data.batchesEndpoint, {
              signal: AbortSignal.timeout(10000),
            });
            if (!r.ok) throw new Error();
            data.batches = (await r.json()).batches;
          } catch {
            data.batches = [];
          }
        }
        setConfig(data);
      })
      .catch(() => setConfigError(true));
    safeSave("gomzi-attribution", attribution.current);
    track("factory_visit_page_view", attribution.current);
  }, []);
  useEffect(() => {
    if (!config) return;
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Gomzi Lifesciences",
      url: "https://gomzilifesciences.in/factory-visit",
      email: config.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: config.address,
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      ...(config.phone ? { telephone: config.phone } : {}),
    });
    document.head.append(schema);
    return () => schema.remove();
  }, [config]);
  useEffect(() => {
    if (!submitted) safeSave("gomzi-visit-draft", { values: form, step });
  }, [form, step, submitted]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveProcess(Number(entry.target.dataset.process));
          }
        }),
      { rootMargin: "-30% 0px -40% 0px" },
    );
    document
      .querySelectorAll("[data-process]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [config]);
  useEffect(() => {
    const show = () => {
      if (safeRead("gomzi-exit-seen") || location.hash === "#apply") return;
      safeSave("gomzi-exit-seen", true);
      setExitOpen(true);
    };
    const leave = (e) => {
      if (
        e.clientY <= 0 &&
        window.scrollY > 700 &&
        matchMedia("(pointer: fine)").matches
      )
        show();
    };
    let previous = window.scrollY;
    const scroll = () => {
      if (
        window.scrollY > 1800 &&
        previous - window.scrollY > 100 &&
        matchMedia("(pointer: coarse)").matches
      )
        show();
      previous = window.scrollY;
    };
    document.addEventListener("mouseleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("mouseleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
    document.head.append(schema);
    return () => schema.remove();
  }, []);
  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setMessage("");
    if (key === "phone") {
      setVerification(null);
      setOtpSent(false);
      setOtp("");
    }
  };
  const apply = (date) => {
    if (date) update("batch", date);
    if (brand !== "YOUR BRAND") update("brand", brand);
    setMenu(false);
  };
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const batches = (Array.isArray(config?.batches) ? config.batches : [])
    .filter((b) => b.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const openBatches = batches.filter(
    (b) => b.seatsLeft > 0 && b.status !== "closed",
  );
  const nextBatch = openBatches[0];
  const dateLabel = (date) =>
    new Date(`${date}T12:00:00+05:30`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  const whatsapp = (
    text = "Hi, I want to know about the Gomzi factory visit",
  ) =>
    config?.whatsappNumber
      ? `https://wa.me/${config.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
      : `mailto:${config?.email || "info@gomzilifesciences.in"}?subject=Factory%20visit%20enquiry`;
  const contactLabel = config?.whatsappNumber
    ? "Chat on WhatsApp"
    : "Talk to our team";
  const field = (
    key,
    label,
    type = "text",
    placeholder = "",
    required = false,
  ) => (
    <div className="field">
      <label htmlFor={key}>
        {label}
        {required && <span> *</span>}
      </label>
      <input
        id={key}
        name={key}
        type={type}
        required={required}
        value={form[key]}
        placeholder={placeholder}
        maxLength={key === "questions" ? 1500 : 180}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        autoComplete={
          {
            name: "name",
            phone: "tel",
            email: "email",
            city: "address-level2",
            brand: "organization",
          }[key] || "off"
        }
      />
      {errors[key] && (
        <span className="field-error" id={`${key}-error`}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  const select = (key, label, options, required = true) => (
    <div className="field">
      <label htmlFor={key}>
        {label}
        {required && <span> *</span>}
      </label>
      <SelectField
        id={key}
        required={required}
        clearable={!required}
        value={form[key]}
        options={options}
        onChange={(value) => update(key, value)}
        invalid={Boolean(errors[key])}
        describedBy={errors[key] ? `${key}-error` : undefined}
      />
      {errors[key] && (
        <span className="field-error" id={`${key}-error`}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  async function verifyPhone() {
    setOtpBusy(true);
    setOtpMessage("");
    try {
      if (!/^[6-9]\d{9}$/.test(normalizePhone(form.phone)))
        throw new Error("Enter a valid Indian mobile number first.");
      if (!otpSent) {
        const data = await postJson(config.otpSendEndpoint, {
          phone: `+91${normalizePhone(form.phone)}`,
          purpose: "factory-visit",
        });
        if (!data.challengeId)
          throw new Error(
            "The verification service returned an invalid response.",
          );
        setOtpChallenge(data.challengeId);
        setOtpSent(true);
        setOtpMessage("Code sent. Enter the six-digit code below.");
      } else {
        if (!/^\d{6}$/.test(otp))
          throw new Error("Enter the six-digit verification code.");
        const data = await postJson(config.otpVerifyEndpoint, {
          challengeId: otpChallenge,
          phone: `+91${normalizePhone(form.phone)}`,
          code: otp,
        });
        if (!data.token) throw new Error("The code could not be verified.");
        setVerification({
          token: data.token,
          phone: normalizePhone(form.phone),
        });
        setOtpMessage("Number verified.");
      }
    } catch (error) {
      setOtpMessage(error.message);
    } finally {
      setOtpBusy(false);
    }
  }
  function changeStep(next) {
    setStep(next);
    setErrors({});
    requestAnimationFrame(() => formHeading.current?.focus());
  }
  async function submit(e) {
    e.preventDefault();
    const found = validateStep(step, form, openBatches);
    if (
      step === 0 &&
      config.otpSendEndpoint &&
      (!verification || verification.phone !== normalizePhone(form.phone))
    )
      found.phone = "Please verify your WhatsApp number before continuing.";
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() =>
        document.querySelector('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    track(`form_step_${step + 1}_completed`);
    if (step < 2) {
      changeStep(step + 1);
      return;
    }
    if (form.companyFax) return;
    if (!config.applicationEndpoint) {
      setPrepared(true);
      return;
    }
    setSubmitting(true);
    setMessage("");
    try {
      const result = await postJson(config.applicationEndpoint, {
        ...form,
        phone: `+91${normalizePhone(form.phone)}`,
        verificationToken: verification?.token,
        attribution: attribution.current,
        source: location.href,
      });
      if (!result.applicationId)
        throw new Error(
          "We could not confirm that your application was received. Please try again or email the team.",
        );
      setSubmitted(true);
      try {
        sessionStorage.removeItem("gomzi-visit-draft");
      } catch {
        /* Storage unavailable */
      }
      track("form_submitted", { application_id: result.applicationId });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  }
  function downloadFile(content, filename, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const jarMarkup = () => new XMLSerializer().serializeToString(jarRef.current);
  async function sendMockup(e) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    setMockupMessage("");
    if (!/^[6-9]\d{9}$/.test(normalizePhone(values.get("phone")))) {
      setMockupMessage("Enter a valid 10-digit Indian WhatsApp number.");
      return;
    }
    if (!config.mockupEndpoint) {
      setMockupMessage(
        "Automatic WhatsApp delivery is not available yet. Download your mockup below, then share it with our team.",
      );
      return;
    }
    try {
      const result = await postJson(config.mockupEndpoint, {
        name: values.get("name"),
        phone: `+91${normalizePhone(values.get("phone"))}`,
        consent: true,
        brand,
        product,
        flavour,
        color: jarColor,
        labelStyle,
        svg: jarMarkup(),
        attribution: attribution.current,
        tag: "Mockup lead",
      });
      if (!result.leadId)
        throw new Error(
          "Delivery could not be confirmed. Please download your mockup.",
        );
      setMockupMessage(
        "Your mockup request has been received. Watch for a WhatsApp message from the team.",
      );
      track("mockup_sent");
    } catch (error) {
      setMockupMessage(error.message);
    }
  }
  if (configError)
    return (
      <main className="load-state">
        <h1>Gomzi factory visits</h1>
        <p>
          The page could not load. Please refresh or email{" "}
          <a href="mailto:info@gomzilifesciences.in">
            info@gomzilifesciences.in
          </a>
          .
        </p>
        <button className="button primary" onClick={() => location.reload()}>
          Try again
        </button>
      </main>
    );
  if (!config)
    return (
      <main className="load-state">
        <img
          src={`${assets}gomzi-logo.webp`}
          width="180"
          alt="Gomzi Lifesciences"
        />
        <p>Preparing your factory experience…</p>
      </main>
    );
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="container nav" aria-label="Main navigation">
          <a href="#" aria-label="Gomzi Lifesciences home">
            <img
              className="logo"
              src={`${assets}gomzi-logo.webp`}
              width="172"
              height="63"
              alt="Gomzi Lifesciences"
            />
          </a>
          <div className={`nav-links ${menu ? "is-open" : ""}`}>
            <a href="#experience" onClick={() => setMenu(false)}>
              The experience
            </a>
            <a href="#your-brand" onClick={() => setMenu(false)}>
              Your brand
            </a>
            <a href="#faq" onClick={() => setMenu(false)}>
              FAQs
            </a>
          </div>
          <a
            href="#apply"
            className="button primary nav-apply"
            onClick={() => apply()}
          >
            Apply for a Factory Visit
          </a>
          <button
            className="menu-toggle icon-button"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>
      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="location-kicker">
                <Icon name="pin" size={16} /> SURAT, GUJARAT <span /> BY
                APPLICATION ONLY
              </div>
              <h1>
                Your protein brand
                <br />
                starts <span className="highlight">here.</span>
              </h1>
              <p className="hero-subheading">Come see how it’s made.</p>
              <p className="hero-description">
                Step inside our Surat factory, taste and test real whey, and
                leave with your own branded jar. Your next big idea starts with
                a visit.
              </p>
              <div className="hero-actions">
                <a
                  className="button primary"
                  href="#apply"
                  onClick={() => apply()}
                >
                  Apply for a Factory Visit
                </a>
                <button className="button outline" onClick={showFactoryImages}>
                  <Icon name="factory" size={17} />
                  Explore the Factory
                </button>
              </div>
              <p className="hero-note">
                <Icon name="users" size={16} /> Small batches. Real
                conversations.{" "}
                {nextBatch
                  ? `Next visit: ${dateLabel(nextBatch.date)}`
                  : "Every application is personally reviewed."}
              </p>
              <div className="hero-bottom">
                <span>SEE IT.</span>
                <span>TASTE IT.</span>
                <span>MAKE IT YOURS.</span>
              </div>
            </div>
            <div className="hero-visual">
              <img
                className="hero-photo"
                src={`${assets}cleanroom-manufacturing.webp`}
                width="1330"
                height="764"
                alt="Manufacturing equipment and production team, from the Gomzi reference website"
                fetchpriority="high"
              />
              <div className="photo-shade" />
              <span className="image-tag">
                <Icon name="factory" size={15} /> INSIDE THE MAKING
              </span>
              <div className="hero-image-caption">
                <span>
                  From a first idea.
                  <br />
                  <strong>To your own label.</strong>
                </span>
                <span className="image-caption-icon">
                  <Icon name="jar" size={28} />
                </span>
              </div>
              <div className="floating-note">
                <span className="note-icon">
                  <Icon name="shield" />
                </span>
                <div>
                  <strong>A closer look. A clearer start.</strong>
                  <span>Meet the people behind your product.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="trust-strip" aria-label="What you will explore">
          <div className="container trust-grid">
            {[
              ["flask", "Formulation & testing"],
              ["factory", "Manufacturing walkthrough"],
              ["jar", "Your own brand preview"],
              ["users", "One-to-one conversations"],
            ].map(([icon, label]) => (
              <div key={label}>
                <Icon name={icon} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
        {(config.certifications.length > 0 || config.statistics.length > 0) && (
          <section className="container verified-strip">
            {config.certifications.map((c) => (
              <img key={c.name} src={c.image} alt={c.name} loading="lazy" />
            ))}
            {config.statistics.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </section>
        )}
        <section className="section container" id="experience">
          <div className="experience-intro">
            <SectionHeading
              eyebrow="MORE THAN A FACTORY VISIT"
              title={
                <>
                  See it. Taste it.
                  <br />
                  Leave with a possibility.
                </>
              }
              text="Get closer to the product, the process and the people who can help bring your protein brand to life."
            />
            <p className="intro-side">
              For people ready to build something of their own. Walk the floor,
              ask the questions, explore the flavours — and picture your brand
              on the shelf.
            </p>
          </div>
          <div className="experience-grid">
            {[
              [
                "quality-control-lab.webp",
                "flask",
                "See the science",
                "Explore ingredient checks, formulation and the thinking behind each blend.",
              ],
              [
                "cleanroom-manufacturing.webp",
                "factory",
                "Go behind the scenes",
                "Follow the journey from raw whey to a finished, labelled jar.",
              ],
              [
                "packaging-filling-line.webp",
                "jar",
                "Meet your future brand",
                "Explore packaging, taste formulations and discuss your next steps.",
              ],
            ].map(([img, icon, title, text]) => (
              <article className="experience-card" key={title}>
                <div className="card-image">
                  <img
                    src={`${assets}${img}`}
                    alt={title}
                    width="600"
                    height="400"
                    loading="lazy"
                  />
                  <span>
                    <Icon name={icon} />
                  </span>
                </div>
                <div className="card-copy">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="mockup-section" id="your-brand">
          <div className="container mockup-grid">
            <div className="jar-stage">
              <span className="stage-label">
                A LITTLE PREVIEW OF WHAT’S POSSIBLE
              </span>
              <div className="stage-orbit" />
              <Jar
                brand={brand}
                product={product}
                flavour={flavour}
                color={jarColor}
                style={labelStyle}
                id="live"
                svgRef={jarRef}
              />
              <span className="concept-note">
                Your brand concept · Illustration only
              </span>
              <div className="stage-sticker">
                Made of
                <br />
                <strong>your ambition.</strong>
              </div>
            </div>
            <div className="mockup-controls">
              <SectionHeading
                eyebrow="IMAGINE YOUR NAME ON IT"
                title={
                  <>
                    Your brand.
                    <br />
                    Your first look.
                  </>
                }
                text="An idea feels different when you can see it. Make this jar yours in a few clicks."
              />
              <label htmlFor="brand-name">Your brand name</label>
              <input
                id="brand-name"
                className="brand-input"
                value={brand === "YOUR BRAND" ? "" : brand}
                maxLength="25"
                placeholder="e.g. YOUR NEXT BIG THING"
                onChange={(e) => {
                  setBrand(e.target.value);
                  track("mockup_tool_used");
                }}
              />
              <div className="control-pair">
                <div>
                  <label htmlFor="mockup-product">Product</label>
                  <SelectField
                    id="mockup-product"
                    value={product}
                    options={["Whey Protein", "Isolate", "Mass Gainer"]}
                    onChange={setProduct}
                  />
                </div>
                <div>
                  <label htmlFor="flavour">Flavour</label>
                  <SelectField
                    id="flavour"
                    value={flavour}
                    options={[
                      "Chocolate",
                      "Kesar Pista",
                      "Cookies & Cream",
                      "Vanilla",
                    ]}
                    onChange={setFlavour}
                  />
                </div>
              </div>
              <fieldset className="color-controls">
                <legend>Jar colour</legend>
                <div className="swatches">
                  {[
                    ["#202a32", "Charcoal"],
                    ["#e1e3db", "White"],
                    ["#344f3f", "Forest"],
                    ["#202d50", "Navy"],
                    ["#6a303b", "Burgundy"],
                  ].map(([color, name]) => (
                    <button
                      key={color}
                      className={`swatch ${jarColor === color ? "selected" : ""}`}
                      style={{ "--swatch": color }}
                      onClick={() => setJarColor(color)}
                      aria-label={name}
                      aria-pressed={jarColor === color}
                    >
                      {jarColor === color && <Icon size={16} />}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="style-controls">
                <legend>Label style</legend>
                <div className="segmented">
                  {["Signature", "Bold", "Minimal"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setLabelStyle(style)}
                      className={labelStyle === style ? "selected" : ""}
                      aria-pressed={labelStyle === style}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button
                className="button dark full-width"
                onClick={() => {
                  setMockupModal(true);
                  setMockupMessage("");
                }}
              >
                <Icon name="download" size={18} />
                {config.mockupEndpoint
                  ? "Get this mockup on WhatsApp"
                  : "Save your brand mockup"}
              </button>
              <a className="text-link" href="#apply" onClick={() => apply()}>
                Love the idea? Apply to make it real.
              </a>
            </div>
          </div>
        </section>
        <section className="section container tour-section" id="tour">
          <div className="tour-heading">
            <SectionHeading
              eyebrow="A LOOK INSIDE"
              title="Open doors. Clearer decisions."
              text="Explore the spaces and the process behind your next product."
            />
            <span className="small-caption">YOUR FACTORY IN PICTURES</span>
          </div>
          <figure className="factory-gallery" id="factory-gallery-image">
            <img
              src={`${assets}${factoryPhotos[activePhoto].image}`}
              width="1330"
              height="764"
              loading="lazy"
              alt={factoryPhotos[activePhoto].alt}
            />
            <figcaption>{factoryPhotos[activePhoto].title}</figcaption>
          </figure>
          <div
            className="factory-thumbnails"
            role="group"
            aria-label="Factory photos"
          >
            {factoryPhotos.map((photo, index) => (
              <button
                type="button"
                key={photo.label}
                aria-pressed={activePhoto === index}
                aria-controls="factory-gallery-image"
                onClick={() => {
                  setActivePhoto(index);
                  track("factory_photo_selected", { photo: photo.label });
                }}
              >
                <img
                  src={`${assets}${photo.image}`}
                  alt=""
                  loading="lazy"
                  width="300"
                  height="160"
                />
                <span>{photo.label}</span>
              </button>
            ))}
          </div>
          <p className="tour-cta">
            Like what you see?{" "}
            <a href="#apply" onClick={() => apply()}>
              Apply to experience it in person.
            </a>
          </p>
        </section>
        <section className="section process-section">
          <div className="container">
            <SectionHeading
              eyebrow="THE JOURNEY BEHIND THE JAR"
              title="From raw whey to your label."
              text="Every product has a process. Come understand yours."
            />
            <div className="process-layout">
              <div className="process-visual">
                <img
                  src={`${assets}${processes[activeProcess][3]}`}
                  width="800"
                  height="900"
                  alt={processes[activeProcess][0]}
                  loading="lazy"
                />
                <div className="process-image-label">
                  <Icon name="flask" />
                  <span>{processes[activeProcess][0]}</span>
                </div>
                <span className="process-image-count">
                  {String(activeProcess + 1).padStart(2, "0")} / 06
                </span>
              </div>
              <div className="process-steps">
                {processes.map(([label, title, text, image], i) => (
                  <article
                    data-process={i}
                    key={label}
                    className={`process-step ${activeProcess === i ? "active" : ""}`}
                  >
                    <div className="process-marker">
                      <Icon
                        name={
                          ["leaf", "flask", "factory", "jar", "jar", "check"][i]
                        }
                        size={20}
                      />
                    </div>
                    <span className="eyebrow">{label}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <img
                      className="mobile-process-photo"
                      src={`${assets}${image}`}
                      alt={label}
                      loading="lazy"
                      width="600"
                      height="350"
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="section container day-section">
          <SectionHeading
            centered
            eyebrow="YOUR DAY AT GOMZI"
            title="One day. A whole new perspective."
            text="A guided introduction to the people, products and possibilities behind your brand. Your final itinerary is shared after approval."
          />
          <div className="day-timeline">
            {[
              ["users", "Welcome & introduction"],
              ["factory", "Factory walkthrough"],
              ["flask", "Lab demonstration"],
              ["leaf", "Taste-testing bar"],
              ["users", "Lunch with the team"],
              ["chat", "Business & costing"],
              ["jar", "Your brand reveal"],
            ].map(([icon, label]) => (
              <div className="day-stop" key={label}>
                <span>
                  <Icon name={icon} />
                </span>
                <h3>{label}</h3>
              </div>
            ))}
          </div>
        </section>
        <section className="same-day">
          <div className="container same-day-grid">
            <div className="same-day-copy">
              <span className="eyebrow light">THE MOMENT IT FEELS REAL</span>
              <h2>
                Arrive with an idea.
                <br />
                Leave with <em>your brand.</em>
              </h2>
              <p>
                Your own branded jar — designed, printed and filled during your
                visit. A first look at the business you’re building.
              </p>
              <a
                className="button primary"
                href="#apply"
                onClick={() => apply()}
              >
                Apply for a Factory Visit
              </a>
              <span className="same-day-note">
                Discuss product and reveal arrangements on your screening call.
              </span>
            </div>
            <div className="reveal-visual">
              {config.revealVideoUrl ? (
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={`${assets}packaging-filling-line.webp`}
                >
                  <source src={config.revealVideoUrl} />
                </video>
              ) : (
                <>
                  <span className="reveal-rings" />
                  <Jar
                    id="reveal"
                    brand={brand}
                    color={jarColor}
                    product={product}
                    flavour={flavour}
                    style={labelStyle}
                  />
                  <span className="reveal-caption">
                    THE BEGINNING OF SOMETHING YOURS.
                  </span>
                </>
              )}
            </div>
          </div>
        </section>
        <section className="section container audience-section">
          <SectionHeading
            eyebrow="IS THIS YOUR NEXT STEP?"
            title="Built for people ready to build."
            text="We keep batches small so every visitor gets real time with our team."
          />
          <div className="audience-grid">
            <div className="audience-yes">
              <h3>
                <Icon name="check" /> You’re in the right place if you’re a…
              </h3>
              <ul>
                {[
                  "Gym owner ready for your own label",
                  "Distributor or retailer expanding your range",
                  "Fitness creator building beyond content",
                  "Supplement brand exploring manufacturing",
                  "D2C seller developing your next product",
                  "Entrepreneur serious about launching",
                ].map((x) => (
                  <li key={x}>
                    <Icon name="check" size={18} />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="audience-no">
              <h3>A quick note before you apply</h3>
              <p>This experience focuses on business and brand development.</p>
              <ul>
                {[
                  "Retail purchases for personal use",
                  "Student visits for free samples",
                  "Casual sightseeing or “just curious” visits",
                ].map((x) => (
                  <li key={x}>
                    <span>—</span>
                    {x}
                  </li>
                ))}
              </ul>
              <p className="audience-footnote">
                Still exploring? Start with our online walkthrough.
              </p>
              <button className="text-link" onClick={showFactoryImages}>
                Explore the factory online
              </button>
            </div>
          </div>
        </section>
        {config.testimonials.length > 0 && (
          <section className="section testimonials">
            <div className="container">
              <SectionHeading
                eyebrow="FROM VISITORS TO FOUNDERS"
                title="Their ideas. Their next chapter."
              />
              <div className="testimonials-grid">
                {config.testimonials.map((t) => (
                  <article key={t.name}>
                    {t.video && (
                      <video controls preload="none" poster={t.poster}>
                        <source src={t.video} />
                        {t.captions && (
                          <track
                            kind="captions"
                            src={t.captions}
                            srcLang="en"
                            label="English"
                            default
                          />
                        )}
                      </video>
                    )}
                    <blockquote>{t.quote}</blockquote>
                    <strong>{t.name}</strong>
                    <p>{t.brand}</p>
                  </article>
                ))}
              </div>
              <div className="brand-wall">
                {config.clientBrands.map((b) => (
                  <img key={b.name} src={b.image} alt={b.name} loading="lazy" />
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="section batch-section" id="batches">
          <div className="container">
            <div className="batch-header">
              <SectionHeading
                eyebrow="A SMALL BATCH. A BIG OPPORTUNITY."
                title="Make room for your next move."
                text="Choose a preferred visit. Every application is screened, and your place is confirmed only after a conversation with our team."
              />
              <span className="batch-application-tag">
                <Icon name="shield" size={18} /> By application only
              </span>
            </div>
            {batches.length ? (
              <div className="batch-grid">
                {batches.slice(0, 4).map((b) => (
                  <a
                    key={b.id}
                    href={
                      b.seatsLeft > 0 && b.status !== "closed"
                        ? "#apply"
                        : undefined
                    }
                    aria-disabled={b.seatsLeft === 0 || b.status === "closed"}
                    className={`batch-card ${b.id === nextBatch?.id ? "next-batch" : ""} ${b.seatsLeft === 0 || b.status === "closed" ? "full-batch" : ""}`}
                    onClick={() => {
                      if (b.seatsLeft > 0 && b.status !== "closed") {
                        apply(b.id);
                        track("batch_card_click", { batch_id: b.id });
                      }
                    }}
                  >
                    <span className="batch-status">
                      {b.seatsLeft === 0 || b.status === "closed"
                        ? "Full / closed"
                        : b.seatsLeft <= 3
                          ? "Few places left"
                          : "Applications open"}
                    </span>
                    <h3>{dateLabel(b.date)}</h3>
                    <p>
                      {new Date(`${b.date}T12:00:00+05:30`).toLocaleDateString(
                        "en-IN",
                        { weekday: "long", timeZone: "Asia/Kolkata" },
                      )}
                    </p>
                    <div className="batch-seats">
                      {b.seatsLeft > 0
                        ? `${b.seatsLeft} of ${b.capacity} places available`
                        : "No places available"}
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="batch-pending">
                <span className="batch-pending-icon">
                  <Icon name="clock" size={30} />
                </span>
                <div>
                  <h3>Your visit starts with a conversation.</h3>
                  <p>
                    The next batch calendar will be announced soon. Share your
                    preferred dates when you apply, and our team will discuss
                    availability.
                  </p>
                </div>
                <a
                  href="#apply"
                  className="button outline"
                  onClick={() => apply()}
                >
                  Apply for a Factory Visit
                </a>
              </div>
            )}
          </div>
        </section>
        <section className="section application-section" id="apply">
          <div className="container application-layout">
            <div className="application-intro">
              <SectionHeading
                eyebrow="YOUR NEXT CHAPTER STARTS HERE"
                title={
                  <>
                    Let’s talk about
                    <br />
                    your brand.
                  </>
                }
                text="Tell us a little about yourself and what you want to build. We’ll take it from there."
              />
              <div className="application-perks">
                <p>
                  <Icon name="clock" /> About 2 minutes to apply
                </p>
                <p>
                  <Icon name="shield" /> Personally reviewed by our team
                </p>
                <p>
                  <Icon name="chat" /> A conversation before confirmation
                </p>
              </div>
              <div className="application-quote">
                “See it. Taste it.
                <br />
                <span>Leave with your own brand.</span>”
              </div>
              <p className="draft-note">
                Your progress is saved in this browser tab while you complete
                the form.
              </p>
            </div>
            <div className="application-card">
              {submitted ? (
                <div className="success-panel" role="status">
                  <span className="success-icon">
                    <Icon name="check" size={32} />
                  </span>
                  <span className="eyebrow">YOU’VE TAKEN THE FIRST STEP</span>
                  <h3>Application received!</h3>
                  <p>
                    Our team will call you within 24 hours. Your visit is
                    subject to screening and confirmation.
                  </p>
                  <button
                    className="button primary"
                    onClick={showFactoryImages}
                  >
                    Explore the factory
                  </button>
                  {config.instagramUrl && (
                    <a
                      className="text-link"
                      href={config.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Follow us on Instagram
                    </a>
                  )}
                </div>
              ) : prepared ? (
                <div className="success-panel" role="status">
                  <span className="success-icon">
                    <Icon name="mail" size={32} />
                  </span>
                  <span className="eyebrow">ONE MORE STEP</span>
                  <h3>Your application is ready.</h3>
                  <p>
                    Online submissions aren’t available yet. Email these details
                    to our team to send your application. Your visit is not
                    confirmed until the team approves it.
                  </p>
                  <a
                    className="button primary"
                    href={`mailto:${config.email}?subject=${encodeURIComponent("Factory visit application — " + form.name)}&body=${encodeURIComponent(applicationText(form))}`}
                    onClick={() => track("application_email_opened")}
                  >
                    Email my application
                  </a>
                  <button
                    className="button outline"
                    onClick={() =>
                      downloadFile(
                        applicationText(form),
                        "gomzi-visit-application.txt",
                        "text/plain",
                      )
                    }
                  >
                    Download a copy
                  </button>
                  <button
                    className="text-link"
                    onClick={() => setPrepared(false)}
                  >
                    Review my details
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="form-progress-label">
                    <span>YOUR FACTORY VISIT APPLICATION</span>
                    <strong>Step {step + 1} of 3</strong>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label="Application progress"
                    aria-valuenow={step + 1}
                    aria-valuemin="0"
                    aria-valuemax="3"
                  >
                    <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
                  </div>
                  <div className="step-labels">
                    {["About you", "Your brand plan", "Your visit"].map(
                      (x, i) => (
                        <span key={x} className={step === i ? "current" : ""}>
                          {i < step ? <Icon size={14} /> : <span>{i + 1}</span>}
                          {x}
                        </span>
                      ),
                    )}
                  </div>
                  <h3 tabIndex="-1" ref={formHeading}>
                    {
                      [
                        "First, a little about you.",
                        "What are you looking to build?",
                        "Let’s plan your visit.",
                      ][step]
                    }
                  </h3>
                  <p className="form-helper">
                    {
                      [
                        "So the right person on our team can get in touch.",
                        "Share your plans. It’s okay if you’re still figuring things out.",
                        "These are your preferences. Our team will confirm availability.",
                      ][step]
                    }{" "}
                    Fields marked * are required.
                  </p>
                  <div className="form-fields">
                    {step === 0 && (
                      <>
                        {field(
                          "name",
                          "Full name",
                          "text",
                          "Your full name",
                          true,
                        )}
                        {field(
                          "phone",
                          "WhatsApp number",
                          "tel",
                          "+91 98765 43210",
                          true,
                        )}
                        {config.otpSendEndpoint && config.otpVerifyEndpoint && (
                          <div className="otp-block">
                            {otpSent && !verification && (
                              <input
                                aria-label="Verification code"
                                inputMode="numeric"
                                maxLength="6"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="Six-digit code"
                              />
                            )}
                            <button
                              className="button outline"
                              type="button"
                              onClick={verifyPhone}
                              disabled={otpBusy || Boolean(verification)}
                            >
                              {otpBusy
                                ? "Please wait…"
                                : verification
                                  ? "Number verified"
                                  : otpSent
                                    ? "Verify code"
                                    : "Send verification code"}
                            </button>
                            <p role="status">{otpMessage}</p>
                          </div>
                        )}
                        {field(
                          "email",
                          "Email address",
                          "email",
                          "you@company.com",
                          true,
                        )}
                        {field(
                          "city",
                          "City & state",
                          "text",
                          "e.g. Surat, Gujarat",
                          true,
                        )}
                        {select("role", "I am a…", [
                          "Gym owner",
                          "Distributor / Retailer",
                          "Fitness creator",
                          "Existing supplement brand",
                          "D2C seller",
                          "New entrepreneur",
                          "Other",
                        ])}
                        {field(
                          "brand",
                          "Company / brand name",
                          "text",
                          "Your brand, if you have one",
                        )}
                        {field(
                          "website",
                          "Instagram / website",
                          "text",
                          "@yourbrand or https://…",
                        )}
                        {field(
                          "gst",
                          "GST number (optional)",
                          "text",
                          "15-character GST number",
                        )}
                      </>
                    )}
                    {step === 1 && (
                      <>
                        <fieldset className="product-field">
                          <legend>
                            Products you’re interested in <span>*</span>
                          </legend>
                          <div className="product-choices">
                            {[
                              "Whey concentrate",
                              "Isolate",
                              "Mass gainer",
                              "Pre-workout",
                              "Creatine",
                              "Other",
                            ].map((p) => (
                              <label
                                key={p}
                                className={
                                  form.products.includes(p) ? "checked" : ""
                                }
                              >
                                <input
                                  type="checkbox"
                                  checked={form.products.includes(p)}
                                  onChange={(e) =>
                                    update(
                                      "products",
                                      e.target.checked
                                        ? [...form.products, p]
                                        : form.products.filter((x) => x !== p),
                                    )
                                  }
                                />
                                {p}
                              </label>
                            ))}
                          </div>
                          {errors.products && (
                            <span className="field-error" role="alert">
                              {errors.products}
                            </span>
                          )}
                        </fieldset>
                        {select("launch", "When do you want to launch?", [
                          "Within 1 month",
                          "1–3 months",
                          "3–6 months",
                          "Just exploring",
                        ])}
                        {config.budgetBands.length
                          ? select(
                              "budget",
                              "Planned investment for first order",
                              config.budgetBands,
                            )
                          : field(
                              "budget",
                              "Planned investment for first order",
                              "text",
                              "Your estimate, or “Discuss on call”",
                              true,
                            )}
                        {config.quantityBands.length
                          ? select(
                              "quantity",
                              "Expected first order quantity",
                              config.quantityBands,
                            )
                          : field(
                              "quantity",
                              "Expected first order quantity",
                              "text",
                              "e.g. 100 jars, or “Need guidance”",
                              true,
                            )}
                        {select(
                          "brandReady",
                          "Do you have a brand name / logo?",
                          ["Yes, name and logo", "Name only", "Not yet"],
                        )}
                      </>
                    )}
                    {step === 2 && (
                      <>
                        {openBatches.length ? (
                          select(
                            "batch",
                            "Preferred visit batch",
                            openBatches.map((b) => ({
                              value: b.id,
                              label: dateLabel(b.date),
                            })),
                          )
                        ) : (
                          <>
                            <div className="form-info">
                              The batch calendar is being finalised. Suggest a
                              date and our team will discuss availability.
                            </div>
                            {
                              <div className="field">
                                <label htmlFor="batch">
                                  Preferred visit date <span>*</span>
                                </label>
                                <input
                                  id="batch"
                                  type="date"
                                  min={today}
                                  value={form.batch}
                                  onChange={(e) =>
                                    update("batch", e.target.value)
                                  }
                                  aria-invalid={Boolean(errors.batch)}
                                />
                                {errors.batch && (
                                  <span className="field-error">
                                    {errors.batch}
                                  </span>
                                )}
                              </div>
                            }
                          </>
                        )}
                        {openBatches.length ? (
                          <>
                            {select(
                              "alternate1",
                              "Alternate batch 1 (optional)",
                              openBatches.map((b) => ({
                                value: b.id,
                                label: dateLabel(b.date),
                              })),
                              false,
                            )}
                            {select(
                              "alternate2",
                              "Alternate batch 2 (optional)",
                              openBatches.map((b) => ({
                                value: b.id,
                                label: dateLabel(b.date),
                              })),
                              false,
                            )}
                          </>
                        ) : (
                          <>
                            {field(
                              "alternate1",
                              "Alternate date 1 (optional)",
                              "date",
                            )}
                            {field(
                              "alternate2",
                              "Alternate date 2 (optional)",
                              "date",
                            )}
                          </>
                        )}
                        {select("people", "Number of people", ["1", "2", "3"])}
                        {field(
                          "travellingFrom",
                          "Travelling from",
                          "text",
                          "Your city",
                          true,
                        )}
                        <div className="field full-width">
                          <label htmlFor="questions">
                            Anything you want to see or ask?
                          </label>
                          <textarea
                            id="questions"
                            rows="3"
                            maxLength="1500"
                            value={form.questions}
                            onChange={(e) =>
                              update("questions", e.target.value)
                            }
                            placeholder="Tell us what’s on your mind…"
                          />
                        </div>
                        <div className="consent-field">
                          <label>
                            <input
                              type="checkbox"
                              checked={form.consent}
                              onChange={(e) =>
                                update("consent", e.target.checked)
                              }
                            />{" "}
                            <span>
                              I agree to the{" "}
                              <button
                                type="button"
                                className="inline-link"
                                onClick={() => setPrivacy(true)}
                              >
                                privacy notice
                              </button>{" "}
                              and consent to being contacted about my
                              application and receiving WhatsApp updates. *
                            </span>
                          </label>
                          {errors.consent && (
                            <span className="field-error" role="alert">
                              {errors.consent}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="honeypot" aria-hidden="true">
                    <label htmlFor="companyFax">Company fax</label>
                    <input
                      id="companyFax"
                      name="companyFax"
                      value={form.companyFax}
                      onChange={(e) => update("companyFax", e.target.value)}
                      tabIndex="-1"
                      autoComplete="off"
                    />
                  </div>
                  {message && (
                    <p className="submit-error" role="alert">
                      {message}
                    </p>
                  )}
                  <div className="form-actions">
                    {step > 0 && (
                      <button
                        className="button outline"
                        type="button"
                        onClick={() => changeStep(step - 1)}
                      >
                        Back
                      </button>
                    )}
                    <button
                      className="button primary"
                      disabled={submitting}
                      type="submit"
                    >
                      {submitting
                        ? "Sending application…"
                        : step === 2
                          ? "Apply for My Visit"
                          : "Continue"}
                    </button>
                  </div>
                  <p className="form-disclaimer">
                    <Icon name="shield" size={14} /> An application is a
                    request, not a confirmed visit.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
        <section className="section container after-section">
          <SectionHeading
            centered
            eyebrow="WHAT HAPPENS NEXT"
            title="A clear path from here."
          />
          <div className="after-grid">
            {[
              [
                "mail",
                "You apply",
                "Tell us about your brand and preferred dates.",
              ],
              [
                "chat",
                "We get in touch",
                "Our team aims to call within 24 hours of receiving your application.",
              ],
              [
                "shield",
                "Your visit is confirmed",
                "Approved visits receive the details and confirmation on WhatsApp.",
              ],
              [
                "factory",
                "You experience Gomzi",
                "Meet the team, explore the process and take your next step.",
              ],
            ].map(([icon, title, text]) => (
              <div key={title}>
                <span className="after-icon">
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <SectionHeading
              eyebrow="GOOD QUESTIONS. CLEAR ANSWERS."
              title={
                <>
                  Before you
                  <br />
                  take the trip.
                </>
              }
              text="A few things you might be wondering about. For anything else, our team is here."
            />
            <div className="faq-list">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Icon name="chevron" size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="final-section">
          <div className="container final-inner">
            <div>
              <span className="eyebrow">
                YOUR BRAND IS CLOSER THAN YOU THINK
              </span>
              <h2>
                Come curious.
                <br />
                Leave <span>inspired.</span>
              </h2>
              <p>
                {nextBatch
                  ? `The next visit is ${dateLabel(nextBatch.date)}. Apply to join us.`
                  : "The first step to your own protein brand? See how it’s made."}
              </p>
            </div>
            <div className="final-actions">
              <a className="button dark" href="#apply" onClick={() => apply()}>
                Apply for a Factory Visit
              </a>
              <a
                className="button outline"
                href={whatsapp()}
                onClick={() =>
                  track(
                    config.whatsappNumber ? "whatsapp_click" : "email_click",
                  )
                }
              >
                <Icon
                  name={config.whatsappNumber ? "chat" : "mail"}
                  size={18}
                />
                {contactLabel}
              </a>
              <span>Small batches. Personally reviewed applications.</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img
                className="footer-logo"
                src={`${assets}gomzi-logo.webp`}
                width="178"
                height="65"
                alt="Gomzi Lifesciences"
                loading="lazy"
              />
              <p>
                From formulation to your own label.
                <br />
                Let’s build what comes next.
              </p>
            </div>
            <div>
              <h3>Visit us</h3>
              <p>{config.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                Find us on the map
              </a>
            </div>
            <div>
              <h3>Let’s connect</h3>
              <a href={`mailto:${config.email}`}>{config.email}</a>
              {config.phone && (
                <a href={`tel:${config.phone}`}>{config.phone}</a>
              )}
              <a
                href="https://gomzilifesciences.in"
                target="_blank"
                rel="noreferrer"
              >
                Explore Gomzi Lifesciences
              </a>
              {config.instagramUrl && (
                <a href={config.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Gomzi Lifesciences. All rights
              reserved.
            </span>
            <button className="inline-link" onClick={() => setPrivacy(true)}>
              Privacy notice
            </button>
            <span>Made for your next beginning.</span>
          </div>
        </div>
      </footer>
      <a
        className="floating-contact"
        href={whatsapp()}
        aria-label={contactLabel}
        title={contactLabel}
        onClick={() =>
          track(config.whatsappNumber ? "whatsapp_click" : "email_click")
        }
      >
        <Icon name={config.whatsappNumber ? "chat" : "mail"} size={26} />
      </a>
      <div className="mobile-apply-bar">
        <a className="button primary" href="#apply" onClick={() => apply()}>
          Apply for a Factory Visit
        </a>
        <a className="icon-button" href={whatsapp()} aria-label={contactLabel}>
          <Icon name={config.whatsappNumber ? "chat" : "mail"} />
        </a>
      </div>
      {mockupModal && (
        <Modal
          title="Save your brand mockup"
          close={() => setMockupModal(false)}
        >
          <span className="eyebrow">KEEP THE IDEA GOING</span>
          <h2>Your brand, to keep.</h2>
          <p>
            Download your personalised jar concept and share it with your
            business partner or our team.
          </p>
          <button
            className="button primary full-width"
            onClick={() => {
              downloadFile(
                jarMarkup(),
                "my-gomzi-brand-concept.svg",
                "image/svg+xml",
              );
              track("mockup_downloaded");
            }}
          >
            <Icon name="download" size={18} />
            Download jar mockup
          </button>
          {config.mockupEndpoint && (
            <form className="mockup-lead-form" onSubmit={sendMockup}>
              <h3>Get it on WhatsApp</h3>
              <label htmlFor="mockup-name">Your name</label>
              <input
                id="mockup-name"
                name="name"
                required
                autoComplete="name"
              />
              <label htmlFor="mockup-phone">WhatsApp number</label>
              <input
                id="mockup-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
              />
              <label className="mockup-consent">
                <input type="checkbox" required />I agree to receive this mockup
                and follow-up WhatsApp messages from Gomzi.
              </label>
              <button className="button dark full-width">Send my mockup</button>
            </form>
          )}
          <p role="status">{mockupMessage}</p>
          <a
            className="text-link"
            href="#apply"
            onClick={() => {
              setMockupModal(false);
              apply();
            }}
          >
            Make it real. Apply for a visit.
          </a>
        </Modal>
      )}
      {privacy && (
        <Modal title="Privacy notice" close={() => setPrivacy(false)}>
          <span className="eyebrow">YOUR INFORMATION</span>
          <h2>Privacy notice</h2>
          <p>
            Your details are used to review your factory visit application,
            contact you about your plans, and send updates you consent to
            receive.
          </p>
          <p>
            Unsent application drafts are kept in this browser tab’s session
            storage. When online submissions are unavailable, your details are
            only sent when you send the application through your email service.
            Opening an email draft does not send it.
          </p>
          <p>
            Contact <a href={`mailto:${config.email}`}>{config.email}</a> to
            request access, correction or deletion of submitted information, or
            to opt out of updates.
          </p>
          {config.privacyUrl && (
            <a
              className="text-link"
              href={config.privacyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read the full privacy policy
            </a>
          )}
        </Modal>
      )}
      {exitOpen && (
        <Modal
          title="Explore before you visit"
          close={() => setExitOpen(false)}
        >
          <span className="eyebrow">TAKE YOUR TIME</span>
          <h2>Still exploring the idea?</h2>
          <p>
            Start with a closer look inside the process. Your brand journey can
            begin from wherever you are.
          </p>
          <button
            className="button primary full-width"
            onClick={() => {
              setExitOpen(false);
              showFactoryImages();
            }}
          >
            Explore the factory online
          </button>
          <a
            className="text-link"
            href={whatsapp()}
            onClick={() =>
              track(config.whatsappNumber ? "whatsapp_click" : "email_click")
            }
          >
            {contactLabel}
          </a>
        </Modal>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
