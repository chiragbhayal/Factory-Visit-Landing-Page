import React from "react";
import SelectField from "./SelectField.jsx";
import Icon from "./Icons.jsx";
import { applicationText, normalizePhone } from "../lib/application.js";

const ROLES = [
  "Gym owner",
  "Distributor / Retailer",
  "Fitness creator",
  "Existing supplement brand",
  "D2C seller",
  "New entrepreneur",
  "Other",
];

const PRODUCT_OPTIONS = [
  "Whey concentrate",
  "Isolate",
  "Mass gainer",
  "Pre-workout",
  "Creatine",
  "Other",
];

const LAUNCH_OPTIONS = [
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just exploring",
];

const BRAND_READY_OPTIONS = ["Yes, name and logo", "Name only", "Not yet"];

export default function ApplicationForm({
  config,
  form,
  step,
  errors,
  submitError,
  submitting,
  submitted,
  prepared,
  openBatches,
  today,
  dateLabel,
  otpSent,
  otp,
  setOtp,
  verification,
  otpBusy,
  otpMessage,
  formHeadingRef,
  hasSavedDraft = false,
  onDismissDraft,
  onDiscardDraft,
  onUpdate,
  onVerifyPhone,
  onChangeStep,
  onSubmit,
  onResetPrepared,
  onOpenPrivacy,
  onOpenTour,
  onDownloadFile,
  onTrack,
}) {
  const renderField = (key, label, type = "text", placeholder = "", required = false) => (
    <div className="form-group">
      <label htmlFor={key}>
        {label}
        {required && <span className="req-star"> *</span>}
      </label>
      <input
        id={key}
        name={key}
        type={type}
        required={required}
        value={form[key]}
        placeholder={placeholder}
        maxLength={key === "questions" ? 1500 : 180}
        onChange={(e) => onUpdate(key, e.target.value)}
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
        <span className="field-error" id={`${key}-error`} role="alert">
          {errors[key]}
        </span>
      )}
    </div>
  );

  const renderSelect = (key, label, options, required = true) => (
    <div className="form-group">
      <label htmlFor={key}>
        {label}
        {required && <span className="req-star"> *</span>}
      </label>
      <SelectField
        id={key}
        required={required}
        clearable={!required}
        value={form[key]}
        options={options}
        onChange={(val) => onUpdate(key, val)}
        invalid={Boolean(errors[key])}
        describedBy={errors[key] ? `${key}-error` : undefined}
      />
      {errors[key] && (
        <span className="field-error" id={`${key}-error`} role="alert">
          {errors[key]}
        </span>
      )}
    </div>
  );

  return (
    <section className="section alt-bg" id="apply">
      <div className="container">
        <div className="section-header">
          <span className="hero-kicker center-kicker">SCREENED APPLICATION</span>
          <h2>Apply for a Factory Visit</h2>
          <p className="section-subtitle">
            Every application is personally screened so every visitor gets dedicated
            time with our formulation and production team.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form">
            {submitted ? (
              <div className="form-result-panel" role="status">
                <div className="result-badge-icon">
                  <Icon name="check" size={28} />
                </div>
                <h3>Application received!</h3>
                <p>
                  Our team will call you within 24 hours to review your brand goals
                  and confirm your factory visit slot.
                </p>
                <div className="result-actions">
                  <button
                    type="button"
                    className="btn btn-red btn-lg"
                    onClick={onOpenTour}
                  >
                    <Icon name="play" size={16} />
                    Watch the Virtual Tour
                  </button>
                  {config.instagramUrl && (
                    <a
                      href={config.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-lg"
                    >
                      Follow on Instagram
                    </a>
                  )}
                </div>
              </div>
            ) : prepared ? (
              <div className="form-result-panel" role="status">
                <div className="result-badge-icon">
                  <Icon name="mail" size={28} />
                </div>
                <h3>Your application is ready to send</h3>
                <p>
                  Online submission endpoint is not connected yet. Send your
                  completed application directly via email or download a copy below.
                </p>
                <div className="result-actions">
                  <a
                    className="btn btn-red btn-lg"
                    href={`mailto:${config.email}?subject=${encodeURIComponent(
                      `Factory Visit Application — ${form.name}`,
                    )}&body=${encodeURIComponent(applicationText(form))}`}
                    onClick={() => onTrack?.("application_email_opened")}
                  >
                    Email My Application
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline btn-lg"
                    onClick={() =>
                      onDownloadFile(
                        applicationText(form),
                        "gomzi-visit-application.txt",
                        "text/plain",
                      )
                    }
                  >
                    Download Copy
                  </button>
                </div>
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={onResetPrepared}
                >
                  ← Review or edit details
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                {hasSavedDraft && (
                  <div className="draft-resume-banner" role="status">
                    <div>
                      <strong>Continue your application</strong>
                      <span>
                        {" "}
                        · Saved progress at Step {step + 1} of 3
                      </span>
                    </div>
                    <div className="draft-resume-actions">
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={onDismissDraft}
                      >
                        Keep editing
                      </button>
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={onDiscardDraft}
                      >
                        Start fresh
                      </button>
                    </div>
                  </div>
                )}
                <div className="progress-header">
                  <span className="progress-title">Factory Visit Application</span>
                  <span className="progress-step-badge">Step {step + 1} of 3</span>
                </div>
                <div
                  className="progress-bar-track"
                  role="progressbar"
                  aria-label="Application progress"
                  aria-valuenow={step + 1}
                  aria-valuemin={1}
                  aria-valuemax={3}
                >
                  <span
                    className="progress-bar-fill"
                    style={{ width: `${((step + 1) / 3) * 100}%` }}
                  />
                </div>

                <div className="step-pills">
                  {["About you", "Your brand plan", "Your visit"].map((title, idx) => (
                    <span
                      key={title}
                      className={`step-pill${step === idx ? " active" : ""}${
                        idx < step ? " completed" : ""
                      }`}
                    >
                      {idx < step ? "✓" : idx + 1}. {title}
                    </span>
                  ))}
                </div>

                <h3 ref={formHeadingRef} tabIndex={-1} className="form-step-title">
                  {
                    [
                      "Step 1: About you",
                      "Step 2: Your brand plan",
                      "Step 3: Plan your visit",
                    ][step]
                  }
                </h3>

                {step === 0 && (
                  <div className="form-fields-grid">
                    {renderField("name", "Full name", "text", "Your full name", true)}
                    {renderField(
                      "phone",
                      "WhatsApp number",
                      "tel",
                      "+91 98765 43210",
                      true,
                    )}

                    {config.otpSendEndpoint && config.otpVerifyEndpoint && (
                      <div className="otp-inline-box full-span">
                        {otpSent && !verification && (
                          <input
                            aria-label="Verification code"
                            inputMode="numeric"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="Enter 6-digit OTP"
                          />
                        )}
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={onVerifyPhone}
                          disabled={otpBusy || Boolean(verification)}
                        >
                          {otpBusy
                            ? "Please wait…"
                            : verification
                              ? "✓ WhatsApp Verified"
                              : otpSent
                                ? "Verify Code"
                                : "Send OTP"}
                        </button>
                        {otpMessage && (
                          <span className="otp-status-msg" role="status">
                            {otpMessage}
                          </span>
                        )}
                      </div>
                    )}

                    {renderField("email", "Email address", "email", "you@company.com", true)}
                    {renderField("city", "City & state", "text", "e.g. Surat, Gujarat", true)}
                    <div className="full-span">
                      {renderSelect("role", "I am a…", ROLES, true)}
                    </div>
                    {renderField(
                      "brand",
                      "Company or brand name",
                      "text",
                      "Your brand name (if decided)",
                    )}
                    {renderField(
                      "website",
                      "Instagram or website link",
                      "text",
                      "@yourbrand or https://...",
                    )}
                    <div className="full-span">
                      {renderField(
                        "gst",
                        "GST number (optional)",
                        "text",
                        "15-character GSTIN (if available)",
                      )}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="form-fields-grid">
                    <fieldset className="form-group full-span">
                      <legend className="field-legend">
                        Products interested in <span className="req-star">*</span>
                      </legend>
                      <div className="product-check-grid">
                        {PRODUCT_OPTIONS.map((item) => {
                          const checked = form.products.includes(item);
                          return (
                            <label
                              key={item}
                              className={`product-check-pill${checked ? " checked" : ""}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) =>
                                  onUpdate(
                                    "products",
                                    e.target.checked
                                      ? [...form.products, item]
                                      : form.products.filter((x) => x !== item),
                                  )
                                }
                              />
                              <span>{item}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.products && (
                        <span className="field-error" role="alert">
                          {errors.products}
                        </span>
                      )}
                    </fieldset>

                    {renderSelect("launch", "When do you want to launch?", LAUNCH_OPTIONS, true)}
                    {renderSelect(
                      "brandReady",
                      "Do you already have a brand name / logo?",
                      BRAND_READY_OPTIONS,
                      true,
                    )}

                    {config.budgetBands?.length
                      ? renderSelect(
                          "budget",
                          "Planned investment for first order",
                          config.budgetBands,
                          true,
                        )
                      : renderField(
                          "budget",
                          "Planned investment for first order",
                          "text",
                          "Estimated budget or 'Discuss on call'",
                          true,
                        )}

                    {config.quantityBands?.length
                      ? renderSelect(
                          "quantity",
                          "Expected first order quantity",
                          config.quantityBands,
                          true,
                        )
                      : renderField(
                          "quantity",
                          "Expected first order quantity",
                          "text",
                          "e.g. 200 jars or 'Need guidance'",
                          true,
                        )}
                  </div>
                )}

                {step === 2 && (
                  <div className="form-fields-grid">
                    {openBatches.length > 0 ? (
                      <>
                        <div className="full-span">
                          {renderSelect(
                            "batch",
                            "Preferred batch start date",
                            openBatches.map((b) => ({
                              value: b.id,
                              label: `${dateLabel(b.date)} (${b.seatsLeft} of ${b.capacity} seats left)`,
                            })),
                            true,
                          )}
                        </div>
                        {renderSelect(
                          "alternate1",
                          "Alternate batch 1 (optional)",
                          openBatches.map((b) => ({
                            value: b.id,
                            label: dateLabel(b.date),
                          })),
                          false,
                        )}
                        {renderSelect(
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
                        <div className="form-info-banner full-span">
                          Select your preferred start date below — our team will confirm
                          the nearest open batch on your call.
                        </div>
                        <div className="form-group full-span">
                          <label htmlFor="batch">
                            Preferred start date <span className="req-star">*</span>
                          </label>
                          <input
                            id="batch"
                            type="date"
                            min={today}
                            value={form.batch}
                            onChange={(e) => onUpdate("batch", e.target.value)}
                            aria-invalid={Boolean(errors.batch)}
                          />
                          {errors.batch && (
                            <span className="field-error" role="alert">
                              {errors.batch}
                            </span>
                          )}
                        </div>
                        {renderField("alternate1", "Alternate start date 1 (optional)", "date")}
                        {renderField("alternate2", "Alternate start date 2 (optional)", "date")}
                      </>
                    )}

                    {renderSelect("people", "Number of people coming", ["1", "2", "3"], true)}
                    {renderField(
                      "travellingFrom",
                      "Travelling from (city)",
                      "text",
                      "e.g. Mumbai / Ahmedabad / Delhi",
                      true,
                    )}

                    <div className="form-group full-span">
                      <label htmlFor="questions">Anything you want to see or ask?</label>
                      <textarea
                        id="questions"
                        rows={3}
                        maxLength={1500}
                        value={form.questions}
                        onChange={(e) => onUpdate("questions", e.target.value)}
                        placeholder="Flavours you want to taste, packaging goals, or questions for our R&D team…"
                      />
                    </div>

                    <div className="consent-row full-span">
                      <label className="consent-label">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => onUpdate("consent", e.target.checked)}
                        />
                        <span>
                          I agree to the{" "}
                          <button
                            type="button"
                            className="inline-link-btn"
                            onClick={onOpenPrivacy}
                          >
                            privacy policy
                          </button>{" "}
                          and consent to receiving application updates on WhatsApp. *
                        </span>
                      </label>
                      {errors.consent && (
                        <span className="field-error" role="alert">
                          {errors.consent}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="companyFax">Company fax</label>
                  <input
                    id="companyFax"
                    name="companyFax"
                    value={form.companyFax}
                    onChange={(e) => onUpdate("companyFax", e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {submitError && (
                  <p className="submit-error-banner" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="form-nav-actions">
                  {step > 0 && (
                    <button
                      type="button"
                      className="btn btn-outline btn-lg"
                      onClick={() => onChangeStep(step - 1)}
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="submit"
                    className="btn btn-red btn-lg flex-grow-btn"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Submitting Application…"
                      : step === 2
                        ? "Apply for My Visit"
                        : "Continue to Next Step →"}
                  </button>
                </div>

                <p className="form-footnote">
                  Every visit is by application &amp; screening only. Progress auto-saves in
                  this browser tab.
                </p>
              </form>
            )}
          </div>

          <aside className="form-sidebar">
            <div className="contact-info-card">
              <h3>See It. Taste It. Own It.</h3>
              <p>
                Spend four guided days at our Surat facility with R&amp;D chemists,
                flavour technologists, and production specialists.
              </p>
            </div>

            <div className="contact-info-card">
              <h3>Application Screening</h3>
              <p>
                Every visit request is reviewed within 24 hours. Confirmed visitors
                receive their batch schedule, point-of-contact details, and arrival
                instructions on WhatsApp.
              </p>
            </div>

            <div className="contact-info-card">
              <h3>Factory Location</h3>
              <p>
                <strong>Surat, Gujarat, India</strong>
              </p>
              <p>{config.address}</p>
            </div>

            <div className="contact-info-card">
              <h3>Need Guidance First?</h3>
              <p>
                Not sure if you are ready to travel yet? Watch our virtual factory
                walkthrough or connect with our team first.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onOpenTour}
              >
                Watch Virtual Tour
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
