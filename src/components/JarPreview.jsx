import React from "react";
import SelectField from "./SelectField.jsx";
import Icon from "./Icons.jsx";

export const JAR_COLOURS = [
  { hex: "#1e293b", name: "Matte Slate" },
  { hex: "#f1f5f9", name: "Pearl White" },
  { hex: "#14532d", name: "Forest Green" },
  { hex: "#1e3a8a", name: "Royal Navy" },
  { hex: "#581c2b", name: "Burgundy" },
];

export const LABEL_STYLES = ["Signature", "Bold", "Minimal"];

export const JAR_PRODUCTS = ["Whey Protein", "Isolate", "Mass Gainer"];

export const JAR_FLAVOURS = [
  "Chocolate",
  "Kesar Pista",
  "Cookies & Cream",
  "Vanilla",
  "Mango",
];

export function BrandJarSvg({
  brand = "YOUR BRAND",
  color = "#1e293b",
  style = "Signature",
  flavour = "Chocolate",
  product = "Whey Protein",
  id = "jar",
  svgRef,
}) {
  const accent =
    style === "Bold" ? "#b7e350" : style === "Minimal" ? "#e2e8f0" : "#99c229";
  const displayBrand = (brand.trim() || "YOUR BRAND").toUpperCase().slice(0, 25);
  const isLightJar = color === "#f1f5f9";

  return (
    <svg
      ref={svgRef}
      className="jar-svg"
      viewBox="0 0 400 470"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${displayBrand} ${product} concept jar in ${flavour}`}
    >
      <defs>
        <linearGradient id={`${id}-body`}>
          <stop stopColor="#000" stopOpacity=".35" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".65" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#000" stopOpacity=".42" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x2="0" y2="1">
          <stop stopColor="#334155" />
          <stop offset="1" stopColor="#0f172a" />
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
        fill="#0f172a"
        opacity=".16"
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
        fill={style === "Minimal" ? "#f8fafc" : "#ffffff"}
      />
      <path d="M79 192q121 20 242 0v14q-121 20-242 0Z" fill={accent} />
      <text
        x="200"
        y="246"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="800"
        fontSize={displayBrand.length > 15 ? "17" : "23"}
        textLength={displayBrand.length > 15 ? 208 : undefined}
        lengthAdjust="spacingAndGlyphs"
        fill="#0f172a"
      >
        {displayBrand}
      </text>
      <text
        x="200"
        y="270"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="9"
        letterSpacing="3"
        fill="#475569"
      >
        SPORTS NUTRITION
      </text>
      <text
        x="200"
        y="308"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        fill="#0f172a"
      >
        {product.toUpperCase()}
      </text>
      <rect x="143" y="324" width="114" height="23" rx="11" fill={accent} />
      <text
        x="200"
        y="339"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="700"
        fontSize="10"
        fill="#0f172a"
      >
        {flavour.toUpperCase()}
      </text>
      <text
        x="200"
        y="389"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontSize="8"
        letterSpacing="2"
        fill={isLightJar ? "#334155" : "#e2e8f0"}
      >
        SEE IT. TASTE IT. OWN IT.
      </text>
    </svg>
  );
}

export default function JarPreview({
  brand,
  setBrand,
  product,
  setProduct,
  flavour,
  setFlavour,
  jarColor,
  setJarColor,
  labelStyle,
  setLabelStyle,
  jarRef,
  hasMockupEndpoint,
  onOpenMockupModal,
  onApplyWithBrand,
  onTrackUsed,
}) {
  return (
    <section className="section alt-bg" id="your-brand">
      <div className="container">
        <div className="section-header">
          <span className="hero-kicker center-kicker">LIVE BRAND PREVIEW</span>
          <h2>See Your Brand on a Jar</h2>
          <p className="section-subtitle">
            Type your brand name, pick your protein type, flavour, and jar finish.
            Watch your concept update instantly.
          </p>
        </div>

        <div className="mockup-card">
          <div className="jar-stage">
            <span className="jar-stage-badge">Instant Concept Preview</span>
            <BrandJarSvg
              id="live-jar"
              brand={brand}
              product={product}
              flavour={flavour}
              color={jarColor}
              style={labelStyle}
              svgRef={jarRef}
            />
            <span className="jar-caption">
              Concept illustration · Designed, printed &amp; filled during your visit
            </span>
          </div>

          <div className="mockup-controls">
            <div className="form-group">
              <label htmlFor="brand-name">Your Brand Name</label>
              <input
                id="brand-name"
                type="text"
                maxLength={25}
                value={brand === "YOUR BRAND" ? "" : brand}
                placeholder="e.g. APEX NUTRITION"
                onChange={(e) => {
                  setBrand(e.target.value);
                  onTrackUsed?.();
                }}
              />
            </div>

            <div className="mockup-two-col">
              <div className="form-group">
                <label htmlFor="mockup-product">Product</label>
                <SelectField
                  id="mockup-product"
                  value={product}
                  options={JAR_PRODUCTS}
                  onChange={(val) => {
                    setProduct(val);
                    onTrackUsed?.();
                  }}
                />
              </div>
              <div className="form-group">
                <label htmlFor="mockup-flavour">Flavour Tag</label>
                <SelectField
                  id="mockup-flavour"
                  value={flavour}
                  options={JAR_FLAVOURS}
                  onChange={(val) => {
                    setFlavour(val);
                    onTrackUsed?.();
                  }}
                />
              </div>
            </div>

            <fieldset className="form-group">
              <legend className="field-legend">Jar Colour</legend>
              <div className="swatch-row">
                {JAR_COLOURS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`swatch-btn${jarColor === c.hex ? " selected" : ""}`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                    aria-pressed={jarColor === c.hex}
                    title={c.name}
                    onClick={() => {
                      setJarColor(c.hex);
                      onTrackUsed?.();
                    }}
                  >
                    {jarColor === c.hex && (
                      <Icon
                        name="check"
                        size={15}
                        className={c.hex === "#f1f5f9" ? "swatch-check-dark" : "swatch-check-light"}
                      />
                    )}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="form-group">
              <legend className="field-legend">Label Style</legend>
              <div className="style-tabs">
                {LABEL_STYLES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    className={`style-tab${labelStyle === style ? " active" : ""}`}
                    aria-pressed={labelStyle === style}
                    onClick={() => {
                      setLabelStyle(style);
                      onTrackUsed?.();
                    }}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mockup-actions">
              <button
                type="button"
                className="btn btn-green btn-lg full-width"
                onClick={onOpenMockupModal}
              >
                <Icon name={hasMockupEndpoint ? "whatsapp" : "download"} size={18} />
                Love it? Get this mockup on WhatsApp
              </button>
              <a
                href="#apply"
                className="btn btn-red btn-lg full-width"
                onClick={onApplyWithBrand}
              >
                Make it real at our factory → Apply
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
