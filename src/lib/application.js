export const emptyApplication = {
  name: "",
  phone: "",
  email: "",
  city: "",
  role: "",
  brand: "",
  website: "",
  gst: "",
  products: [],
  launch: "",
  budget: "",
  quantity: "",
  brandReady: "",
  batch: "",
  alternate1: "",
  alternate2: "",
  people: "1",
  travellingFrom: "",
  questions: "",
  consent: false,
  companyFax: "",
};

export function normalizePhone(value) {
  const digits = String(value).replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;
}

export function validateStep(step, values, batches = []) {
  const errors = {};
  const require = (key, label) => {
    if (!String(values[key] || "").trim())
      errors[key] = `${label} is required.`;
  };
  if (step === 0) {
    require("name", "Your full name");
    if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone)))
      errors.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errors.email = "Enter a valid email address.";
    require("city", "City and state");
    require("role", "Business type");
    if (
      values.website &&
      !/^(https?:\/\/|www\.|@)[^\s]+$/i.test(values.website)
    )
      errors.website = "Use a website URL or an @Instagram handle.";
    if (
      values.gst &&
      !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/i.test(values.gst)
    )
      errors.gst = "Enter a valid 15-character GST number, or leave it blank.";
  }
  if (step === 1) {
    if (!values.products.length)
      errors.products = "Choose at least one product.";
    require("launch", "Launch timeline");
    require("budget", "Planned investment");
    require("quantity", "Expected quantity");
    require("brandReady", "Brand readiness");
  }
  if (step === 2) {
    require("batch", "Preferred visit date");
    if (
      batches.length &&
      !batches.some(
        (b) =>
          b.id === values.batch && b.seatsLeft > 0 && b.status !== "closed",
      )
    )
      errors.batch = "Choose an available batch.";
    if (
      !batches.length &&
      values.batch &&
      !/^\d{4}-\d{2}-\d{2}$/.test(values.batch)
    )
      errors.batch = "Choose a preferred visit date.";
    if (batches.length) {
      for (const key of ["alternate1", "alternate2"]) {
        if (
          values[key] &&
          !batches.some(
            (b) =>
              b.id === values[key] && b.seatsLeft > 0 && b.status !== "closed",
          )
        )
          errors[key] = "Choose an available alternate batch.";
      }
    }
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });
    for (const key of ["batch", "alternate1", "alternate2"]) {
      if (!batches.length && values[key]) {
        const date = new Date(`${values[key]}T12:00:00Z`);
        if (
          !/^\d{4}-\d{2}-\d{2}$/.test(values[key]) ||
          Number.isNaN(date.valueOf()) ||
          date.toISOString().slice(0, 10) !== values[key]
        )
          errors[key] = "Choose a valid date.";
        else if (values[key] < today)
          errors[key] = "Choose today or a future date.";
      }
    }
    const dates = [values.batch, values.alternate1, values.alternate2].filter(
      Boolean,
    );
    if (new Set(dates).size !== dates.length)
      errors.alternate1 = "Choose different preferred and alternate dates.";
    if (!["1", "2", "3"].includes(values.people))
      errors.people = "Choose between 1 and 3 visitors.";
    require("travellingFrom", "Travel city");
    if (!values.consent)
      errors.consent =
        "Please agree to the privacy notice and WhatsApp updates.";
  }
  return errors;
}

export function getAttribution(search) {
  const params = new URLSearchParams(search);
  return Object.fromEntries(
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "gclid",
      "fbclid",
    ].map((key) => [key, params.get(key) || ""]),
  );
}

export function applicationText(values) {
  const labels = {
    name: "Name",
    phone: "WhatsApp",
    email: "Email",
    city: "City and state",
    role: "Business type",
    brand: "Brand",
    website: "Website / Instagram",
    gst: "GST",
    products: "Products",
    launch: "Launch timeline",
    budget: "Planned investment",
    quantity: "First order quantity",
    brandReady: "Brand readiness",
    batch: "Preferred batch / date",
    alternate1: "Alternate date 1",
    alternate2: "Alternate date 2",
    people: "Visitors",
    travellingFrom: "Travelling from",
    questions: "Questions",
  };
  return (
    "Factory visit application — subject to screening\n\n" +
    Object.entries(labels)
      .map(
        ([key, label]) =>
          `${label}: ${Array.isArray(values[key]) ? values[key].join(", ") : values[key] || "Not provided"}`,
      )
      .join("\n") +
    "\n\nConsent to contact and WhatsApp updates: Yes"
  );
}

export async function postJson(endpoint, body) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      data.message || "We could not complete your request. Please try again.",
    );
  return data;
}
