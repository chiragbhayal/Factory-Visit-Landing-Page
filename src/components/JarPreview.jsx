import React from "react";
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
export const JAR_FLAVOURS = ["Chocolate", "Kesar Pista", "Cookies & Cream", "Vanilla", "Mango"];

export function BrandJarSvg({
  brand = "YOUR BRAND",
  color = "#f1f5f9",
  style = "Signature",
  flavour = "Chocolate",
  product = "Whey Protein",
  id = "jar",
  svgRef,
}) {
  const displayBrand = (brand.trim() || "YOUR BRAND").toUpperCase().slice(0, 25);
  const labelFill = style === "Bold" ? "#202a1f" : style === "Minimal" ? "#f8faf5" : "#ffffff";
  const labelText = style === "Bold" ? "#ffffff" : "#1e291d";
  const mutedText = style === "Bold" ? "#c7d4c1" : "#657260";
  const accent = style === "Minimal" ? "#dce7d4" : "#99c229";
  const isLightJar = color === "#f1f5f9";

  return (
    <svg
      ref={svgRef}
      className="jar-svg"
      viewBox="0 0 400 470"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${displayBrand} ${product} concept jar in ${flavour}, ${style} label`}
    >
      <defs>
        <linearGradient id={`${id}-body`}>
          <stop stopColor="#000" stopOpacity=".23" />
          <stop offset=".24" stopColor="#fff" stopOpacity=".2" />
          <stop offset=".67" stopColor="#fff" stopOpacity=".03" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x2="0" y2="1">
          <stop stopColor="#3a4758" />
          <stop offset="1" stopColor="#17202d" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-50%" width="200%" y="-50%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <ellipse cx="200" cy="432" rx="119" ry="13" fill="#17211b" opacity=".16" filter={`url(#${id}-shadow)`} />
      <path d="M113 96h174v31c27 13 34 28 34 52v217c0 26-242 26-242 0V179c0-24 7-39 34-52z" fill={color} />
      <path d="M113 96h174v31c27 13 34 28 34 52v217c0 26-242 26-242 0V179c0-24 7-39 34-52z" fill={`url(#${id}-body)`} />
      <rect x="101" y="63" width="198" height="54" rx="11" fill={`url(#${id}-lid)`} />
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} d={`M${108 + i * 5.9} 70v38`} stroke="#fff" strokeOpacity=".09" strokeWidth="2" />
      ))}

      <path d="M79 192q121 20 242 0v168q-121 20-242 0Z" fill={labelFill} />
      {style === "Minimal" ? (
        <path d="M104 212h192" stroke="#99c229" strokeWidth="2" />
      ) : (
        <path d="M79 192q121 20 242 0v14q-121 20-242 0Z" fill={accent} />
      )}
      {style === "Bold" && <path d="M79 348q121 20 242 0v12q-121 20-242 0Z" fill={accent} />}

      <text x="200" y="247" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize={displayBrand.length > 15 ? "17" : "23"} textLength={displayBrand.length > 15 ? 208 : undefined} lengthAdjust="spacingAndGlyphs" fill={labelText}>
        {displayBrand}
      </text>
      <text x="200" y="270" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="9" letterSpacing="3" fill={mutedText}>
        SPORTS NUTRITION
      </text>
      <text x="200" y="308" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="24" fill={labelText}>
        {product.toUpperCase()}
      </text>
      <rect x="143" y="324" width="114" height="23" rx="11" fill={accent} />
      <text x="200" y="339" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="700" fontSize="10" fill="#1e291d">
        {flavour.toUpperCase()}
      </text>
      <text x="200" y="389" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="8" letterSpacing="2" fill={isLightJar ? "#435043" : "#e2e8e0"}>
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
  onDownloadMockup,
  onApplyWithBrand,
  onTrackUsed,
}) {
  const activeColour = JAR_COLOURS.find((colour) => colour.hex === jarColor);
  const brandValue = brand === "YOUR BRAND" ? "" : brand;

  const resetDesign = () => {
    setBrand("YOUR BRAND");
    setProduct("Whey Protein");
    setFlavour("Chocolate");
    setJarColor("#f1f5f9");
    setLabelStyle("Signature");
  };

  return (
    <section className="section alt-bg" id="your-brand">
      <div className="container">
        <div className="section-header studio-section-header">
          <div>
            <span className="hero-kicker">YOUR PRODUCT, YOUR IDENTITY</span>
            <h2>Build a brand you can hold.</h2>
          </div>
          <p className="section-subtitle">
            Create your first protein jar concept in seconds. Every choice updates
            the preview as you go.
          </p>
        </div>

        <div className="mockup-card">
          <div className="studio-preview">
            <div className="studio-preview-top">
              <span className="studio-live-dot" aria-hidden="true" />
              <span>LIVE PREVIEW</span>
              <span className="studio-preview-index">GOMZI STUDIO</span>
            </div>
            <div className="jar-stage">
              <div className="studio-orbit" aria-hidden="true" />
              <BrandJarSvg id="live-jar" brand={brand} product={product} flavour={flavour} color={jarColor} style={labelStyle} svgRef={jarRef} />
            </div>
            <div className="studio-preview-bottom">
              <div>
                <span className="studio-meta-label">YOUR CONCEPT</span>
                <strong>{brandValue.trim() || "Your Brand"}</strong>
                <span>{product} / {flavour}</span>
              </div>
              <span className="studio-concept-pill">Concept preview</span>
            </div>
          </div>

          <div className="mockup-controls">
            <div className="studio-controls-head">
              <div>
                <span className="studio-meta-label">THE DESIGN STUDIO</span>
                <h3>Make it yours</h3>
              </div>
              <button type="button" className="studio-reset" onClick={resetDesign}>Reset design</button>
            </div>

            <div className="studio-control-group">
              <div className="studio-field-head">
                <label htmlFor="brand-name"><span>01</span> Brand name</label>
                <small>{brandValue.length}/25</small>
              </div>
              <input
                id="brand-name"
                className="studio-brand-input"
                type="text"
                maxLength={25}
                value={brandValue}
                placeholder="Type your brand name"
                onChange={(e) => { setBrand(e.target.value); onTrackUsed?.(); }}
              />
              <p className="studio-field-hint">It appears instantly on your jar.</p>
            </div>

            <fieldset className="studio-control-group">
              <legend className="studio-field-head"><span><b>02</b> Choose your product</span></legend>
              <div className="studio-product-grid">
                {JAR_PRODUCTS.map((item) => (
                  <button key={item} type="button" className={`studio-product-option${product === item ? " is-selected" : ""}`} aria-pressed={product === item} onClick={() => { setProduct(item); onTrackUsed?.(); }}>
                    <span className="studio-choice-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="studio-control-group">
              <legend className="studio-field-head"><span><b>03</b> Pick a flavour</span></legend>
              <div className="studio-flavour-grid">
                {JAR_FLAVOURS.map((item) => (
                  <button key={item} type="button" className={`studio-flavour-option${flavour === item ? " is-selected" : ""}`} aria-pressed={flavour === item} onClick={() => { setFlavour(item); onTrackUsed?.(); }}>{item}</button>
                ))}
              </div>
            </fieldset>

            <fieldset className="studio-control-group">
              <legend className="studio-field-head"><span><b>04</b> Jar colour</span></legend>
              <div className="swatch-row">
                {JAR_COLOURS.map((colour) => (
                  <button
                    key={colour.hex}
                    type="button"
                    className={`swatch-btn${jarColor === colour.hex ? " selected" : ""}`}
                    style={{ backgroundColor: colour.hex }}
                    aria-label={colour.name}
                    aria-pressed={jarColor === colour.hex}
                    title={colour.name}
                    onClick={() => { setJarColor(colour.hex); onTrackUsed?.(); }}
                  >
                    {jarColor === colour.hex && <Icon name="check" size={15} className={colour.hex === "#f1f5f9" ? "swatch-check-dark" : "swatch-check-light"} />}
                  </button>
                ))}
              </div>
              <p className="studio-selected-colour">{activeColour?.name || "Custom colour"}</p>
            </fieldset>

            <fieldset className="studio-control-group">
              <legend className="studio-field-head"><span><b>05</b> Label style</span></legend>
              <div className="studio-style-grid">
                {LABEL_STYLES.map((style) => (
                  <button key={style} type="button" className={`studio-style-option studio-style-${style.toLowerCase()}${labelStyle === style ? " is-selected" : ""}`} aria-pressed={labelStyle === style} onClick={() => { setLabelStyle(style); onTrackUsed?.(); }}>
                    <span className="studio-style-visual" aria-hidden="true"><i /><i /><i /></span>
                    <span>{style}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mockup-actions">
              <button type="button" className="btn btn-red btn-lg full-width" onClick={hasMockupEndpoint ? onOpenMockupModal : onDownloadMockup}>
                <Icon name={hasMockupEndpoint ? "whatsapp" : "download"} size={18} />
                {hasMockupEndpoint ? "Send my concept on WhatsApp" : "Download my concept"}
              </button>
              <a href="#apply" className="btn btn-outline btn-lg full-width" onClick={onApplyWithBrand}>
                Bring it to life at our factory <span aria-hidden="true">&rarr;</span>
              </a>
              <p className="studio-actions-note">Free concept preview. Final production details are discussed during your visit.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
