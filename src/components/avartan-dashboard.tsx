"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  avartanDemoProducts,
  productSegments,
  type AvartanProduct,
  type CategoryFlaw,
  type CompetitorProduct,
  type GeneratedListing,
  type MarketGap,
  type ReviewSignal,
  type SellerAdvantage,
  type SourceDiscoveryItem,
} from "@/lib/data/avartanDemoProducts";
import {
  createBasicGeneratedListing,
  createTemporaryProduct,
  findDemoProductByUrl,
  findClosestDemoProduct,
  findPartialDemoProduct,
  normalizeUrl,
} from "@/lib/productUrlIntelligence";
import {
  createFallbackAssistantAnswer,
  createFallbackExplanation,
  isGeneratedListing,
  isListingExplanation,
  type AssistantResult,
  type ListingExplanation,
  type ListingGenerationResult,
} from "@/lib/aiIntelligence";

type DetailContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  rows?: { label: string; value: ReactNode }[];
  signals?: ReviewSignal[];
  recommendedAction?: string;
  impact?: string;
  canUseInsight?: boolean;
};

type AvartanContextValue = {
  product: AvartanProduct | null;
  setProduct: (product: AvartanProduct) => void;
  clearProduct: () => void;
  hydrated: boolean;
  notice: string;
  setNotice: (message: string) => void;
};

const AvartanContext = createContext<AvartanContextValue | null>(null);

function useAvartan() {
  const context = useContext(AvartanContext);
  if (!context) throw new Error("useAvartan must be used inside AvartanProvider");
  return context;
}

export function AvartanProvider({ children }: { children: ReactNode }) {
  const [product, setProductState] = useState<AvartanProduct | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      const storedTemporary = window.localStorage.getItem("avartan-temporary-product");
      const storedSlug = window.localStorage.getItem("avartan-selected-product");
      const storedProduct = avartanDemoProducts.find((item) => item.slug === storedSlug);
      if (storedTemporary) {
        try {
          setProductState(JSON.parse(storedTemporary) as AvartanProduct);
        } catch {
          window.localStorage.removeItem("avartan-temporary-product");
        }
      } else if (storedProduct) {
        setProductState(storedProduct);
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(hydrationTimer);
  }, []);

  const setProduct = (nextProduct: AvartanProduct) => {
    setProductState(nextProduct);
    if (nextProduct.profileType === "temporary") {
      window.localStorage.setItem("avartan-temporary-product", JSON.stringify(nextProduct));
      window.localStorage.removeItem("avartan-selected-product");
    } else {
      window.localStorage.setItem("avartan-selected-product", nextProduct.slug);
      window.localStorage.removeItem("avartan-temporary-product");
    }
    setNotice("");
  };

  const clearProduct = () => {
    setProductState(null);
    window.localStorage.removeItem("avartan-selected-product");
    window.localStorage.removeItem("avartan-temporary-product");
    setNotice("");
  };

  return (
    <AvartanContext.Provider value={{ product, setProduct, clearProduct, hydrated, notice, setNotice }}>
      {children}
    </AvartanContext.Provider>
  );
}

const navItems = [
  { href: "/app/setup", label: "Setup", longLabel: "Product Setup", icon: "01" },
  { href: "/app/source-discovery", label: "Signals", longLabel: "Signal Discovery", icon: "02" },
  { href: "/app/review-intelligence", label: "Review Intelligence", longLabel: "Review Intelligence", icon: "03" },
  { href: "/app/market-gap-radar", label: "Market Gaps", longLabel: "Market Gap Radar", icon: "04" },
  { href: "/app/listing-generator", label: "Listing", longLabel: "Listing Generator", icon: "05" },
  { href: "/app/before-after", label: "Before/After", longLabel: "Before vs After", icon: "06" },
  { href: "/app/assistant", label: "Assistant", longLabel: "AI Assistant", icon: "07" },
];

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "positive" | "warning" | "negative" | "indigo";
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function SidebarNav({ close }: { close?: () => void }) {
  const pathname = usePathname();
  const { product, setNotice } = useAvartan();
  return (
    <nav className="sidebar-nav" aria-label="Dashboard navigation">
      <p className="sidebar-label">Intelligence workflow</p>
      {navItems.map((item) => (
        <Link
          href={item.href}
          key={item.href}
          onClick={(event) => {
            if (!product && item.href !== "/app/setup") {
              event.preventDefault();
              setNotice("Start by adding a product URL or choosing a demo product.");
            }
            close?.();
          }}
          className={`nav-item ${pathname === item.href ? "active" : ""}`}
        >
          <span className="nav-number">{item.icon}</span>
          <span>{item.longLabel}</span>
        </Link>
      ))}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { product, notice, setNotice } = useAvartan();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/app/start") {
    return <div className="start-shell">{children}</div>;
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <Link href="/" className="brand-mark">
            A
          </Link>
          <div>
            <strong>Avartan AI</strong>
            <span>Commerce intelligence</span>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            ×
          </button>
        </div>
        <SidebarNav close={() => setMobileOpen(false)} />
        <div className="sidebar-foot">
          <span className="signal-dot" />
          <div>
            <strong>Demo Intelligence Mode</strong>
            <p>URL extraction plus a 100-product demo intelligence dataset. Live scraping is future scope.</p>
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-header">
          <div className="header-left">
            <button className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              ☰
            </button>
            <div className="selected-product-mini">
              <span className="product-avatar">{product?.productName.charAt(0) ?? "A"}</span>
              {product ? (
                <div><span>Selected product</span><strong>{product.productName}</strong></div>
              ) : (
                <div><span>Workspace ready</span><strong>No product selected</strong></div>
              )}
            </div>
          </div>
          <div className="header-actions">
            <span
              className="mode-badge"
              title="This MVP uses URL-based extraction, editable product profiles, and a 100-product demo intelligence dataset. Live marketplace scraping and social listening are planned for future scope."
            >
              Demo Intelligence Mode
            </span>
            {product ? <Badge tone="positive">Intelligence loaded</Badge> : <Badge tone="warning">Setup required</Badge>}
            <Link className="button button-dark button-small" href={product ? "/app/listing-generator" : "/app/setup"}>
              {product ? "Generate listing" : "Select product"}
            </Link>
          </div>
        </header>
        <div className="workflow-progress" aria-label="Analysis progress">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className={pathname === item.href ? "active" : ""}
              onClick={(event) => {
                if (!product && item.href !== "/app/setup") {
                  event.preventDefault();
                  setNotice("Start by adding a product URL or choosing a demo product.");
                }
              }}
            >
              <span>{item.icon}</span><strong>{item.label}</strong>
            </Link>
          ))}
        </div>
        {notice && (
          <div className="shell-notice" role="status">
            <span>{notice}</span>
            <Link href="/app/setup" onClick={() => setNotice("")}>Go to Product Setup →</Link>
            <button onClick={() => setNotice("")} aria-label="Dismiss message">×</button>
          </div>
        )}
        {product && pathname !== "/app/setup" && (
          <div className="selected-product-bar">
            <div><span className="product-avatar">{product.productName.charAt(0)}</span><div><strong>{product.productName}</strong><p>{product.brandName} · {product.segment} · {product.platform}</p></div></div>
            <div><span>Mode</span><strong>Demo Intelligence</strong></div>
            <div><span>Rating</span><strong>{product.rating > 0 ? `★ ${product.rating}` : "Not available"}</strong></div>
            <div><span>Reviews</span><strong>{product.reviewCount > 0 ? product.reviewCount.toLocaleString("en-IN") : "Not available"}</strong></div>
            <Link href="/app/setup">Change Product</Link>
          </div>
        )}
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}

export function DetailDrawer({
  detail,
  onClose,
}: {
  detail: DetailContent | null;
  onClose: () => void;
}) {
  const router = useRouter();
  if (!detail) return null;
  return (
    <div className="drawer-layer" role="dialog" aria-modal="true" aria-label={detail.title}>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close details" />
      <aside className="detail-drawer">
        <div className="drawer-header">
          <div>
            {detail.eyebrow && <p className="eyebrow">{detail.eyebrow}</p>}
            <h2>{detail.title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="drawer-body">
          <p className="drawer-description">{detail.description || "This insight combines the strongest available product, customer, and category evidence for the selected listing."}</p>
          {detail.rows?.map((row) => (
            <div className="detail-row" key={row.label}>
              <span>{row.label}</span>
              <div>{row.value}</div>
            </div>
          ))}
          {detail.signals && detail.signals.length > 0 && (
            <div className="drawer-signals">
              <h3>Supporting signals</h3>
              {detail.signals.map((signal) => (
                <div className="evidence-card" key={signal.id}>
                  <div className="evidence-head">
                    <Badge tone={signal.sentiment === "Positive" ? "positive" : signal.sentiment === "Negative" ? "negative" : "neutral"}>
                      {signal.sentiment}
                    </Badge>
                    <span>{signal.frequency}% frequency</span>
                  </div>
                  <strong>{signal.theme}</strong>
                  <p>{signal.signalText}</p>
                  <small>{signal.impactOnListing}</small>
                </div>
              ))}
            </div>
          )}
          <div className="drawer-recommendation">
            <p className="eyebrow">Recommended action</p>
            <h3>{detail.recommendedAction || "Translate this insight into one specific, buyer-facing claim and support it with a concrete product detail."}</h3>
            <span>{detail.impact || "Expected listing impact: clearer differentiation, stronger buyer confidence, and fewer unanswered purchase questions."}</span>
          </div>
          {detail.canUseInsight !== false && (
            <button
              className="button button-gold drawer-action"
              onClick={() => {
                onClose();
                router.push("/app/listing-generator");
              }}
            >
              Use this insight in listing →
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

export function StartExperience() {
  const router = useRouter();
  const { clearProduct } = useAvartan();
  const steps = [
    ["01", "Paste product URL", "Paste a product URL from a marketplace or brand store, or choose a demo product."],
    ["02", "Review extracted profile", "Avartan extracts basic details from URLs and uses complete demo intelligence when a demo profile is selected."],
    ["03", "Discover market signals", "Explore customer language, review themes, competitor patterns, and market opportunities from the demo intelligence layer."],
    ["04", "Generate better listing", "Use the selected product profile and available intelligence to improve the product page."],
  ];

  return (
    <main className="start-page">
      <Link href="/" className="landing-logo start-logo"><span>A</span><strong>Avartan AI</strong></Link>
      <section className="start-card">
        <div className="start-intro">
          <p className="eyebrow">Guided product analysis</p>
          <h1>Start your product intelligence scan</h1>
          <p>Paste a product URL or choose a demo product. Avartan will extract editable product details, map available signals, compare competitor patterns, and generate a stronger listing.</p>
        </div>
        <div className="start-steps">
          {steps.map(([number, title, description]) => (
            <div key={number}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div></div>
          ))}
        </div>
        <div className="start-actions">
          <button
            className="button button-gold"
            onClick={() => {
              clearProduct();
              router.push("/app/setup");
            }}
          >
            Start with Product URL →
          </button>
          <button
            className="button button-ghost"
            onClick={() => {
              clearProduct();
              router.push("/app/setup");
            }}
          >
            Explore Demo Product
          </button>
        </div>
        <small>Demo Intelligence Mode uses URL-based extraction, editable profiles, and a 100-product demo intelligence dataset. Live scraping and social listening are future scope.</small>
      </section>
    </main>
  );
}

function PageHeading({
  eyebrow,
  title,
  description,
  step,
}: {
  eyebrow: string;
  title: string;
  description: string;
  step: string;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <span className="step-indicator">{step}</span>
    </div>
  );
}

const mvpTransparencyText = "This MVP uses URL-based extraction, editable product profiles, and a 100-product demo intelligence dataset. Live marketplace scraping and social listening are planned for future scope.";

function MvpTransparencyNote() {
  return (
    <div className="mvp-note">
      <Badge tone="indigo">Demo Intelligence Mode</Badge>
      <span>{mvpTransparencyText}</span>
    </div>
  );
}

function signalStrength(score: number) {
  if (score >= 75) return { label: "Strong signal", tone: "positive" as const };
  if (score >= 45) return { label: "Moderate signal", tone: "warning" as const };
  return { label: "Weak signal", tone: "neutral" as const };
}

function getSourceStrength(item: SourceDiscoveryItem, relatedSignals: ReviewSignal[]) {
  const score = relatedSignals.length
    ? Math.round(relatedSignals.reduce((sum, signal) => sum + signal.frequency, 0) / relatedSignals.length)
    : Math.min(95, item.signalsFound);
  return { score, ...signalStrength(score) };
}

function sourceMeaning(source: SourceDiscoveryItem["source"]) {
  const meanings: Record<SourceDiscoveryItem["source"], string> = {
    "Product Page Reviews": "Customer review patterns from the selected product profile.",
    "Marketplace Q&A": "Buyer questions that reveal missing information before purchase.",
    "Competitor Listings": "How nearby products position benefits, proof points, and gaps.",
    Reddit: "Public conversation-style context from simulated community discussions.",
    X: "Short-form public conversation patterns represented in demo intelligence.",
    Instagram: "Social commerce language and buyer reactions represented in demo intelligence.",
    "YouTube Comments": "Longer public reaction themes represented in demo intelligence.",
    "Blogs & Forums": "Context from simulated public web discussions and guides.",
    LinkedIn: "Professional or brand conversation context represented in demo intelligence.",
    "Public Web": "General public web context represented in the demo dataset.",
  };
  return meanings[source];
}

function sourceListingImpact(source: SourceDiscoveryItem["source"]) {
  if (source === "Competitor Listings") return "Use competitor misses as explicit proof points in the title, bullets, and comparison-led copy.";
  if (source === "Marketplace Q&A") return "Answer repeated buyer questions directly in bullets, specs, or the opening description.";
  if (source === "Product Page Reviews") return "Turn repeated praise, doubts, and objections into clearer listing claims.";
  return "Use this context to choose customer language, clarify trust points, and avoid generic category copy.";
}

export function ProductUrlAnalyzer() {
  const { setProduct, clearProduct } = useAvartan();
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [demoProductId, setDemoProductId] = useState("");
  const [message, setMessage] = useState("");
  const [closestProduct, setClosestProduct] = useState<AvartanProduct | null>(null);

  const analyze = () => {
    setClosestProduct(null);
    if (!url.trim()) {
      setMessage("Please paste a product URL or choose a demo product to continue.");
      return;
    }
    if (!normalizeUrl(url)) {
      setMessage("Please enter a valid product URL.");
      return;
    }

    const exactMatch = findDemoProductByUrl(url);
    if (exactMatch) {
      setProduct(exactMatch);
      setDemoProductId(exactMatch.id);
      setMessage("We matched this URL to a demo intelligence profile for MVP analysis.");
      return;
    }

    const partialMatch = findPartialDemoProduct(url);
    if (partialMatch) {
      setProduct(partialMatch);
      setDemoProductId(partialMatch.id);
      setMessage("We matched this URL to a demo product profile for MVP analysis.");
      return;
    }

    const temporaryProduct = createTemporaryProduct(url);
    const closest = findClosestDemoProduct(`${temporaryProduct.productName} ${temporaryProduct.category} ${temporaryProduct.segment}`);
    clearProduct();
    setProduct(temporaryProduct);
    setClosestProduct(closest);
    setMessage("Avartan extracted basic product details from your URL. Full marketplace extraction is limited in this MVP, so you can continue with an editable profile or load the closest demo intelligence profile.");
  };

  const loadDemo = () => {
    if (!demoProductId) {
      setMessage("Please choose a demo product to continue.");
      return;
    }
    const selected = avartanDemoProducts.find((item) => item.id === demoProductId);
    if (!selected) return;
    setProduct(selected);
    setClosestProduct(null);
    setMessage("Demo product loaded. Its full intelligence profile is ready.");
  };

  const loadClosestDemo = () => {
    if (!closestProduct) return;
    setProduct({
      ...closestProduct,
      profileType: "demo",
      intelligenceNote: "For this MVP, Avartan matched this product URL to the closest demo intelligence profile to simulate review, competitor, and market gap analysis.",
    });
    setDemoProductId(closestProduct.id);
    setClosestProduct(null);
    setMessage("For this MVP, Avartan matched this product URL to the closest demo intelligence profile to simulate review, competitor, and market gap analysis.");
  };

  return (
    <section className="analyzer-panel">
      <div className="analyzer-copy">
        <Badge tone="indigo">Product URL intelligence</Badge>
        <h2>Start with what your customers already see.</h2>
        <p>Use either path. A URL creates an editable profile and matches demo intelligence where possible; a demo product loads a complete intelligence profile.</p>
      </div>
      <div className="setup-paths">
        <div className="setup-path">
          <div className="setup-path-heading"><span>A</span><div><strong>Paste a product URL</strong><p>Use any product link. Avartan will extract basic details and match demo intelligence where possible.</p></div></div>
          <label htmlFor="product-url">Product URL</label>
          <input
            id="product-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="Paste a product URL from Amazon, Flipkart, Myntra, Shopify, or your brand store"
          />
          <button className="button button-gold" onClick={analyze}>Analyze URL</button>
        </div>
        <div className="setup-path-divider"><span>OR</span></div>
        <div className="setup-path">
          <div className="setup-path-heading"><span>B</span><div><strong>Or choose a demo product</strong><p>Explore Avartan with a complete demo intelligence profile.</p></div></div>
          <label htmlFor="demo-product">Demo product</label>
          <select
            id="demo-product"
            value={demoProductId}
            onChange={(event) => setDemoProductId(event.target.value)}
          >
            <option value="">Select a demo product</option>
            {productSegments.map((segment) => (
              <optgroup label={segment} key={segment}>
                {avartanDemoProducts.filter((item) => item.segment === segment).map((item) => (
                  <option value={item.id} key={item.id}>{item.productName}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <button className="button button-outline-light" onClick={loadDemo}>Load Demo Product</button>
        </div>
      </div>
      <div className="analyzer-footer">
        <p className="scope-note">Real-time scraping and social listening are planned for future scope. This MVP uses demo intelligence and URL-based profile extraction.</p>
        {message && <div className={`form-message ${message.startsWith("Please") ? "warning" : ""}`}>{message}</div>}
        {closestProduct && (
          <div className="url-fallback-actions horizontal">
            <button className="button button-gold" onClick={() => router.push("/app/listing-generator")}>Continue with editable profile</button>
            <button className="button button-outline-light" onClick={loadClosestDemo}>Load closest demo intelligence</button>
            <button className="button button-outline-light" onClick={() => setMessage("Choose a demo product from Section B to explore a complete intelligence profile.")}>Choose demo product</button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductProfileCard() {
  const { product } = useAvartan();
  if (!product) return null;
  return (
    <div className="product-profile-card">
      <div className="product-visual">
        <span>{product.productName.split(" ").slice(0, 2).map((part) => part[0]).join("")}</span>
        <small>{product.subcategory}</small>
      </div>
      <div className="product-summary">
        <div className="summary-topline">
          <Badge tone="neutral">{product.platform}</Badge>
          <span>{product.rating > 0 ? `★ ${product.rating} · ${product.reviewCount.toLocaleString("en-IN")} reviews` : "Rating and reviews not available"}</span>
        </div>
        <h2>{product.productName}</h2>
        <p>{product.brandName} · {product.segment}</p>
        <strong>{product.price > 0 ? `₹${product.price.toLocaleString("en-IN")}` : "Price not set"}</strong>
        <div className="confidence-line">
          <span>Extraction confidence</span>
          <strong>{product.extractedProfile.extractionConfidence}%</strong>
          <div><i style={{ width: `${product.extractedProfile.extractionConfidence}%` }} /></div>
        </div>
      </div>
    </div>
  );
}

export function EditableProductProfile() {
  const { product, setProduct, clearProduct } = useAvartan();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  if (!product) return null;
  const update = (field: keyof AvartanProduct, value: string | number | string[]) => {
    const nextProduct = { ...product, [field]: value };
    setProduct({
      ...nextProduct,
      fallbackGeneratedListing: product.profileType === "temporary"
        ? createBasicGeneratedListing(nextProduct)
        : product.fallbackGeneratedListing,
    });
  };
  return (
    <section className="content-card">
      <div className="section-title">
        <div>
          <p className="eyebrow">Editable profile</p>
          <h2>Review extracted details</h2>
          <p>Avartan created this product profile from your URL or selected demo product. Review and edit before continuing.</p>
        </div>
        <Badge tone={product.profileType === "temporary" ? "warning" : "positive"}>
          {product.profileType === "temporary" ? "URL extracted" : "Auto-filled"}
        </Badge>
      </div>
      <div className="form-grid">
        {([
          ["productName", "Product name"],
          ["brandName", "Brand name"],
          ["category", "Category"],
          ["subcategory", "Subcategory"],
          ["targetCustomer", "Target customer"],
          ["tonePreference", "Tone preference"],
          ["primaryGoal", "Primary goal"],
        ] as [keyof AvartanProduct, string][]).map(([field, label]) => (
          <label key={field}>{label}<input value={String(product[field])} onChange={(event) => update(field, event.target.value)} /></label>
        ))}
        <label>Segment<select value={product.segment} onChange={(event) => update("segment", event.target.value)}>
          {productSegments.map((segment) => <option key={segment}>{segment}</option>)}
        </select></label>
        <label>Platform<select value={product.platform} onChange={(event) => update("platform", event.target.value)}>
          {["Amazon", "Flipkart", "Myntra", "Nykaa", "Meesho", "Shopify", "Brand Website", "Instagram Store"].map((platform) => <option key={platform}>{platform}</option>)}
        </select></label>
        <label>Price (₹)<input type="number" value={product.price} onChange={(event) => update("price", Number(event.target.value))} /></label>
        <label>Rating<input type="number" step="0.1" value={product.rating} onChange={(event) => update("rating", Number(event.target.value))} /></label>
        <label>Review count<input type="number" value={product.reviewCount} onChange={(event) => update("reviewCount", Number(event.target.value))} /></label>
        <label className="span-two">Current title<input value={product.currentTitle} onChange={(event) => update("currentTitle", event.target.value)} /></label>
        <label className="span-two">Current description<textarea value={product.currentDescription} onChange={(event) => update("currentDescription", event.target.value)} /></label>
        <label className="span-two">Current bullets<textarea value={product.currentBullets.join("\n")} onChange={(event) => update("currentBullets", event.target.value.split("\n").filter(Boolean))} /></label>
      </div>
      <div className="profile-actions">
        <button
          className="button button-ghost"
          onClick={() => {
            setProduct(product);
            setSaved(true);
            window.setTimeout(() => setSaved(false), 1800);
          }}
        >
          {saved ? "Profile Saved ✓" : "Save Profile"}
        </button>
        <button className="button button-gold" onClick={() => router.push("/app/source-discovery")}>Continue to Signal Discovery →</button>
        <button
          className="text-link"
          onClick={() => {
            clearProduct();
            window.location.assign("/app/setup");
          }}
        >
          Change Input
        </button>
      </div>
    </section>
  );
}

export function ProductExtractionStatus() {
  const { product } = useAvartan();
  if (!product) return null;
  return (
    <section className="extraction-status">
      <div>
        <p className="eyebrow">Extraction status</p>
        <h2>Product intelligence profile ready</h2>
        <p>{product.intelligenceNote || product.extractedProfile.extractionNote}</p>
      </div>
      <div className="extraction-stat">
        <span>Confidence</span>
        <strong>{product.extractedProfile.extractionConfidence}%</strong>
      </div>
      <div>
        <span>Extracted fields</span>
        <p>{product.extractedProfile.extractedFrom.join(" · ")}</p>
      </div>
      <div>
        <span>Editable fields</span>
        <p>{product.extractedProfile.editableFields.join(" · ")}</p>
      </div>
      <small>
        {product.profileType === "temporary"
          ? "This profile is based on URL structure only. Confirm every product detail before publishing."
          : "Demo intelligence is generated from simulated marketplace, competitor, and social review signals."}
      </small>
    </section>
  );
}

function TemporaryAnalysisFallback({ kind }: { kind: DashboardKind }) {
  const content: Record<Exclude<DashboardKind, "setup" | "generator" | "comparison">, [string, string]> = {
    sources: ["No live signals were collected", "Real-time marketplace scraping and social listening are not enabled in this MVP. Continue editing the product profile or load the closest demo intelligence profile."],
    reviews: ["Review intelligence is not available yet", "This URL-derived profile has no verified review corpus. Avartan will not invent customer praise, complaints, or repeated phrases."],
    gaps: ["Market-gap evidence needs a demo profile", "Competitor benchmarks and category gaps require the simulated demo intelligence dataset. Your editable product details remain available for basic listing generation."],
    assistant: ["Assistant evidence is limited", "The assistant needs review, competitor, and market-gap context for grounded answers. Load a demo intelligence profile or continue with the basic listing generator."],
  };
  const [title, description] = content[kind as keyof typeof content];
  return (
    <EmptyState
      title={title}
      description={description}
      actionHref="/app/setup"
      actionLabel="Choose a demo intelligence profile →"
    />
  );
}

export function SourceDiscoveryCard({
  item,
  relatedSignals,
  onOpen,
}: {
  item: SourceDiscoveryItem;
  relatedSignals: ReviewSignal[];
  onOpen: () => void;
}) {
  const tone = item.status === "Found" ? "positive" : item.status === "Limited" ? "warning" : "neutral";
  const strength = getSourceStrength(item, relatedSignals);
  return (
    <button className="insight-card source-card" onClick={onOpen}>
      <div className="card-topline">
        <span className="source-icon">{item.source.split(" ").map((word) => word[0]).slice(0, 2).join("")}</span>
        <Badge tone={tone}>{item.status}</Badge>
      </div>
      <h3>{item.source}</h3>
      <dl className="source-card-meta">
        <dt>Signals found</dt><dd>{item.signalsFound}</dd>
        <dt>Signal strength</dt><dd><Badge tone={strength.tone}>{strength.label}</Badge></dd>
      </dl>
      <p>{item.summary}</p>
      <small><strong>How this affects your listing</strong>{sourceListingImpact(item.source)}</small>
      <div className="card-footer">
        <strong>{strength.score}% strength</strong>
        <span>View details →</span>
      </div>
    </button>
  );
}

export function InsightMetricCard({
  label,
  value,
  note,
  accent,
  onOpen,
}: {
  label: string;
  value: string;
  note: string;
  accent?: boolean;
  onOpen: () => void;
}) {
  return (
    <button className={`metric-card ${accent ? "accent" : ""}`} onClick={onOpen}>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{note}</p>
      <i>Explore evidence →</i>
    </button>
  );
}

export function ReviewSignalCard({ signal, onOpen }: { signal: ReviewSignal; onOpen: () => void }) {
  const strength = signalStrength(signal.frequency);
  return (
    <button className="signal-card" onClick={onOpen}>
      <div>
        <Badge tone={signal.sentiment === "Positive" ? "positive" : signal.sentiment === "Negative" ? "negative" : "neutral"}>{signal.sentiment}</Badge>
        <span>{signal.frequency}% · {strength.label}</span>
      </div>
      <h3>{signal.theme}</h3>
      <p>“{signal.signalText}”</p>
      <small>{signal.impactOnListing}</small>
    </button>
  );
}

export function CompetitorBenchmarkTable({ competitors, onOpen }: { competitors: CompetitorProduct[]; onOpen: (item: CompetitorProduct) => void }) {
  return (
    <div className="table-wrap">
      <table className="competitor-table">
        <thead><tr><th>Competitor</th><th>Price</th><th>Rating</th><th>Positioning</th><th>Strength</th><th>Gap</th></tr></thead>
        <tbody>
          {competitors.map((competitor) => (
            <tr
              key={competitor.id}
              onClick={() => onOpen(competitor)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") onOpen(competitor);
              }}
              tabIndex={0}
              role="button"
            >
              <td><strong>{competitor.competitorBrand}</strong><span>{competitor.competitorProductName}</span></td>
              <td>₹{competitor.price.toLocaleString("en-IN")}</td>
              <td>★ {competitor.rating}</td>
              <td>{competitor.positioning}</td>
              <td>{competitor.strengths[0]}</td>
              <td>{competitor.missedOpportunities[0]} <b>→</b></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MarketGapCard({ gap, onOpen }: { gap: MarketGap; onOpen: () => void }) {
  return (
    <button className="insight-card gap-card" onClick={onOpen}>
      <div className="card-topline"><span className="gap-index">GAP</span><Badge tone={gap.priority === "High" ? "negative" : "warning"}>Priority: {gap.priority}</Badge></div>
      <h3>{gap.gapTitle}</h3>
      <dl><dt>What customers need</dt><dd>{gap.customerNeed}</dd><dt>What competitors miss</dt><dd>{gap.competitorWeakness}</dd><dt>What the seller should do</dt><dd>{gap.sellerOpportunity}</dd></dl>
      <span className="card-arrow">Open opportunity →</span>
    </button>
  );
}

export function CategoryFlawCard({ flaw, onOpen }: { flaw: CategoryFlaw; onOpen: () => void }) {
  return (
    <button className="list-insight" onClick={onOpen}>
      <span className="list-icon">!</span>
      <div><h3>{flaw.flawTitle}</h3><p>{flaw.affectedBuyerConcern}</p></div>
      <span>View →</span>
    </button>
  );
}

export function SellerAdvantageCard({ advantage, onOpen }: { advantage: SellerAdvantage; onOpen: () => void }) {
  return (
    <button className="list-insight advantage" onClick={onOpen}>
      <span className="list-icon">+</span>
      <div><h3>{advantage.advantageTitle}</h3><p><strong>Why it matters:</strong> {advantage.reason}</p><p><strong>Recommended action:</strong> {advantage.recommendedAction}</p><p><strong>Expected impact:</strong> {advantage.expectedImpact}</p></div>
      <span>Use →</span>
    </button>
  );
}

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };
  return <button className="copy-button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>;
}

export function GeneratedListingCard({
  label,
  content,
  explanation,
  onExplain,
}: {
  label: string;
  content: string | string[];
  explanation?: ListingExplanation;
  onExplain: () => void;
}) {
  const text = Array.isArray(content) ? content.join("\n") : content;
  const explanationLabel = label.toLowerCase().includes("title") ? "Why this title is better" : "Why this output is better";
  return (
    <article
      className="generated-card"
      role="button"
      tabIndex={0}
      onClick={onExplain}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onExplain();
      }}
    >
      <div className="generated-head"><span>{label}</span><CopyButton text={text} /></div>
      {Array.isArray(content) ? <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul> : <p>{content}</p>}
      {explanation && (
        <div className="generated-evidence">
          <p><strong>{explanationLabel}</strong>{explanation.whyBetter}</p>
          <p><strong>Customer signals used</strong>{explanation.customerPhrasesIncluded.slice(0, 3).join(" · ")}</p>
          <p><strong>Market gaps addressed</strong>{explanation.marketGapsAddressed.slice(0, 2).join(" · ")}</p>
        </div>
      )}
      <div className="generated-actions">
        <button onClick={(event) => { event.stopPropagation(); onExplain(); }}>Explain</button>
        <button onClick={(event) => { event.stopPropagation(); onExplain(); }}>Use this insight</button>
      </div>
    </article>
  );
}

function ListingGeneratorExperience({
  product,
  onExplain,
}: {
  product: AvartanProduct;
  onExplain: (label: string, listing: GeneratedListing, explanation: ListingExplanation) => void;
}) {
  const [platform, setPlatform] = useState<string>(product.platform);
  const [tone, setTone] = useState(product.tonePreference || "Premium");
  const [goal, setGoal] = useState(product.primaryGoal || "More conversion");
  const [listing, setListing] = useState(product.fallbackGeneratedListing);
  const [explanation, setExplanation] = useState(() => createFallbackExplanation(product));
  const [generating, setGenerating] = useState(false);
  const [notice, setNotice] = useState("");

  const generate = async () => {
    setGenerating(true);
    setNotice("");
    try {
      const response = await fetch("/api/generate-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          fallbackListing: product.fallbackGeneratedListing,
          platform,
          tone,
          goal,
        }),
      });
      const result = await response.json() as Partial<ListingGenerationResult> & { error?: string };
      if (!response.ok || !isGeneratedListing(result.listing) || !isListingExplanation(result.explanation)) {
        throw new Error(result.error || "AI generation returned an invalid response.");
      }
      setListing(result.listing);
      setExplanation(result.explanation);
      if (result.fallback) {
        setNotice(result.notice || "Using fallback intelligence because AI generation is currently unavailable.");
      }
    } catch {
      setListing(product.fallbackGeneratedListing);
      setExplanation(createFallbackExplanation(product));
      setNotice("Using fallback intelligence because AI generation is currently unavailable.");
    } finally {
      setGenerating(false);
    }
  };

  const cards: { label: string; content: string | string[] }[] = [
    { label: "Improved title", content: listing.improvedTitle },
    { label: "Short description", content: listing.shortDescription },
    { label: "Long description", content: listing.longDescription },
    { label: "Bullet points", content: listing.bulletPoints },
    { label: "SEO keywords", content: listing.seoKeywords },
    { label: "Platform-specific copy", content: listing.platformSpecificCopy },
    { label: "Social commerce caption", content: listing.socialCommerceCaption },
  ];

  return (
    <>
      <section className="generator-controls">
        <div><label>Platform<select value={platform} onChange={(event) => setPlatform(event.target.value)}>{["Amazon", "Flipkart", "Myntra", "Shopify", "Instagram Store"].map((item) => <option key={item}>{item}</option>)}</select></label></div>
        <div><label>Tone<select value={tone} onChange={(event) => setTone(event.target.value)}>{["Premium", "Friendly", "Technical", "Minimal", "Persuasive"].map((item) => <option key={item}>{item}</option>)}</select></label></div>
        <div><label>Goal<select value={goal} onChange={(event) => setGoal(event.target.value)}>{["More clarity", "More conversion", "More SEO", "Reduce confusion"].map((item) => <option key={item}>{item}</option>)}</select></label></div>
        <button className="button button-gold" disabled={generating} onClick={generate}>
          {generating ? "Generating with AI..." : "Generate with AI"}
        </button>
      </section>
      <div className="ai-generation-note">
        AI generation uses the selected product profile, review signals, market gaps, customer language, and seller advantages. If the API is unavailable, Avartan uses fallback demo intelligence.
      </div>
      {notice && <div className="ai-fallback-notice"><strong>Using fallback intelligence</strong><span>{notice}</span></div>}
      <div className="generated-grid" aria-busy={generating}>
        {cards.map((card) => (
          <GeneratedListingCard
            key={card.label}
            label={card.label}
            content={card.content}
            explanation={explanation}
            onExplain={() => onExplain(card.label, listing, explanation)}
          />
        ))}
      </div>
    </>
  );
}

export function BeforeAfterComparison({ onOpen }: { onOpen: (summary: string) => void }) {
  const { product } = useAvartan();
  if (!product) return null;
  const generated = product.fallbackGeneratedListing;
  const improvements = [
    "Customer language added",
    "Missing clarity fixed",
    "Competitor gap addressed",
    "SEO keywords improved",
    "Trust-building details added",
  ];
  return (
    <>
      <div className="comparison-grid">
        <section className="comparison-panel before">
          <div className="comparison-label"><span>Before</span><Badge tone="negative">Current listing</Badge></div>
          <h3>{product.currentTitle}</h3><p>{product.currentDescription}</p>
          <ul>{product.currentBullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </section>
        <section className="comparison-panel after">
          <div className="comparison-label"><span>After</span><Badge tone="positive">Avartan improved</Badge></div>
          <h3>{generated.improvedTitle}</h3><p>{generated.longDescription}</p>
          <ul>{generated.bulletPoints.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </section>
      </div>
      <div className="why-grid">
        {improvements.map((summary, index) => (
          <button onClick={() => onOpen(summary)} key={summary}>
            <span>0{index + 1}</span><strong>{summary}</strong><i>Evidence →</i>
          </button>
        ))}
      </div>
    </>
  );
}

const assistantPrompts = [
  "How can this product listing stand out from competitors?",
  "Which customer complaints should we address in the description?",
  "What market gap should this seller use as an advantage?",
  "Rewrite this listing for better buyer trust.",
  "Which customer phrases should be used in the copy?",
  "How can we make this product sound more premium?",
];

export function AssistantChat() {
  const { product } = useAvartan();
  if (!product) return null;
  return <AssistantChatInner key={product.id} product={product} />;
}

function AssistantChatInner({ product }: { product: AvartanProduct }) {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([
    { role: "assistant", text: `I’ve reviewed ${product.reviewSignals.length + product.socialSignals.length} signals, ${product.competitors.length} competitors, and ${product.marketGaps.length} market gaps for ${product.productName}. What would you like to improve?` },
  ]);
  const [input, setInput] = useState("");
  const [responding, setResponding] = useState(false);
  const [notice, setNotice] = useState("");

  const respond = async (prompt: string) => {
    if (responding) return;
    setMessages((current) => [...current, { role: "user", text: prompt }]);
    setInput("");
    setResponding(true);
    setNotice("");
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, prompt }),
      });
      const result = await response.json() as Partial<AssistantResult> & { error?: string };
      if (!response.ok || !result.answer) throw new Error(result.error || "Assistant response failed.");
      setMessages((current) => [...current, { role: "assistant", text: result.answer as string }]);
      if (result.fallback) setNotice(result.notice || "Using fallback intelligence.");
    } catch {
      setMessages((current) => [...current, { role: "assistant", text: createFallbackAssistantAnswer(product, prompt) }]);
      setNotice("Using fallback intelligence because the AI assistant is currently unavailable.");
    } finally {
      setResponding(false);
    }
  };

  return (
    <div className="assistant-layout">
      <aside className="prompt-panel">
        <p className="eyebrow">Suggested questions</p>
        <h2>Ask your product intelligence</h2>
        {assistantPrompts.map((prompt) => <button disabled={responding} key={prompt} onClick={() => respond(prompt)}>{prompt}<span>→</span></button>)}
      </aside>
      <section className="chat-panel">
        <div className="chat-head">
          <div className="ai-orb">A</div><div><strong>Avartan Assistant</strong><span><i /> Grounded in selected product data</span></div>
        </div>
        <div className="messages">
          {messages.map((message, index) => (
            <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
              {message.role === "assistant" && <span>A</span>}<p>{message.text}</p>
            </div>
          ))}
          {responding && <div className="message assistant message-thinking"><span>A</span><p>Thinking with this product’s intelligence...</p></div>}
        </div>
        {notice && <div className="assistant-fallback-notice">{notice}</div>}
        <form onSubmit={(event) => { event.preventDefault(); if (input.trim()) respond(input.trim()); }}>
          <input disabled={responding} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about this product, its reviews, or competitors..." />
          <button disabled={responding} type="submit">{responding ? "Thinking..." : "Send ↑"}</button>
        </form>
        <small>AI responses use the selected product profile. Product-specific fallback intelligence remains available when the API is unavailable.</small>
      </section>
    </div>
  );
}

type DashboardKind = "setup" | "sources" | "reviews" | "gaps" | "generator" | "comparison" | "assistant";

export function DashboardScreen({ kind }: { kind: DashboardKind }) {
  const { product, hydrated } = useAvartan();
  const [detail, setDetail] = useState<DetailContent | null>(null);

  if (!hydrated) {
    return <div className="workspace-loading">Preparing your intelligence workspace…</div>;
  }

  if (kind === "setup") {
    return (
      <>
        <PageHeading eyebrow="Step 01 · Product setup" title="Give Avartan a product to understand." description="Start with a URL, verify the extracted profile, and shape the analysis around your customer and goal." step="01 / 07" />
        <MvpTransparencyNote />
        <ProductUrlAnalyzer />
        {product ? (
          <>
            <div className="section-title compact setup-preview-title"><div><p className="eyebrow">Product profile preview</p><h2>Review the selected product</h2></div><Badge tone="positive">Ready for analysis</Badge></div>
            <ProductProfileCard />
            <ProductExtractionStatus />
            <EditableProductProfile />
          </>
        ) : (
          <EmptyState title="No product selected yet" description="Paste a product URL or choose a demo product to begin the Avartan analysis." />
        )}
      </>
    );
  }

  if (!product) {
    return (
      <EmptyState
        title="Start by adding a product URL or choosing a demo product."
        description="Avartan needs a product profile before it can discover signals, interpret reviews, compare competitors, or generate listing copy."
        actionHref="/app/setup"
        actionLabel="Go to Product Setup"
      />
    );
  }

  if (
    product.profileType === "temporary"
    && kind !== "generator"
    && kind !== "comparison"
    && kind !== "assistant"
  ) {
    return (
      <>
        <PageHeading
          eyebrow="URL-derived profile"
          title={`${product.productName} is ready for basic listing work.`}
          description="Avartan extracted editable product details from the URL without claiming live marketplace, review, competitor, or social data."
          step={kind === "sources" ? "02 / 07" : kind === "reviews" ? "03 / 07" : kind === "gaps" ? "04 / 07" : "07 / 07"}
        />
        <TemporaryAnalysisFallback kind={kind} />
      </>
    );
  }

  const generated: GeneratedListing = product.fallbackGeneratedListing;
  const positive = product.reviewSignals.filter((signal) => signal.sentiment === "Positive");
  const negative = product.reviewSignals.filter((signal) => signal.sentiment === "Negative");
  const averageFrequency = product.reviewSignals.length
    ? Math.round(product.reviewSignals.reduce((sum, signal) => sum + signal.frequency, 0) / product.reviewSignals.length)
    : 0;
  const openSignal = (signal: ReviewSignal) => setDetail({ eyebrow: signal.source, title: signal.theme, description: signal.signalText, rows: [{ label: "Frequency", value: `${signal.frequency}% of related signals` }, { label: "Impact on listing", value: signal.impactOnListing }], signals: [signal] });
  const explainGenerated = (
    label: string,
    listing: GeneratedListing = generated,
    explanation: ListingExplanation = createFallbackExplanation(product, generated),
  ) => setDetail({
    eyebrow: "Generation rationale",
    title: `Why the ${label.toLowerCase()} is stronger`,
    description: product.profileType === "temporary"
      ? "This basic output uses only the editable product details extracted from the URL. It does not claim review, competitor, or social evidence."
      : "This output combines customer language, category gaps, and competitor weaknesses from the selected product profile.",
    rows: [
      { label: "Review signals used", value: explanation.reviewSignalsUsed.join(" · ") },
      { label: "Market gaps addressed", value: explanation.marketGapsAddressed.join(" · ") },
      { label: "Customer phrases included", value: explanation.customerPhrasesIncluded.map((item) => `“${item}”`).join(", ") },
      { label: "Why it is better", value: explanation.whyBetter || listing.improvementSummary[0] },
    ],
    signals: product.profileType === "temporary" ? [] : product.reviewSignals.slice(0, 3),
  });
  const openImprovement = (summary: string) => {
    const improvementIndex = [
      "Customer language added",
      "Missing clarity fixed",
      "Competitor gap addressed",
      "SEO keywords improved",
      "Trust-building details added",
    ].indexOf(summary);
    const listingGap = product.listingGaps[improvementIndex % Math.max(product.listingGaps.length, 1)];
    const marketGap = product.marketGaps[improvementIndex % Math.max(product.marketGaps.length, 1)];
    setDetail({
      eyebrow: "Improvement evidence",
      title: summary,
      description: product.profileType === "temporary"
        ? "This basic improvement uses editable product details only and should be completed with verified specifications."
        : "This change is supported by repeated buyer signals and an observable competitor or category gap.",
      rows: [
        { label: "Original weakness", value: listingGap?.currentListingIssue || "The original listing lacks complete decision-making detail." },
        { label: "Supporting evidence", value: listingGap?.evidenceSignal || product.extractedProfile.extractionNote },
        { label: "Market opportunity", value: marketGap?.sellerOpportunity || "Add verified product context and clear customer benefits." },
        { label: "Recommended fix", value: listingGap?.recommendedFix || generated.improvementSummary[improvementIndex % generated.improvementSummary.length] },
        { label: "Expected impact", value: "Better clarity, stronger trust, and more relevant listing copy." },
      ],
      signals: product.profileType === "temporary" ? [] : product.reviewSignals.slice(improvementIndex, improvementIndex + 3),
      recommendedAction: listingGap?.recommendedFix,
      impact: "Expected impact: less buyer uncertainty and a more differentiated product page.",
    });
  };

  return (
    <>
      {kind === "sources" && (
        <>
          <PageHeading
            eyebrow="Step 02 · Signal Discovery"
            title="See which signals shape the listing."
            description="Avartan maps the available review, competitor, and market signals for this product before generating listing insights. In this MVP, these signals come from demo intelligence and simulated public sources."
            step="02 / 07"
          />
          <MvpTransparencyNote />
          <div className="explanation-grid">
            <section className="explanation-box">
              <h2>What is a signal?</h2>
              <p>A signal is a repeated clue from customer reviews, competitor listings, marketplace questions, or public conversations. Avartan uses these signals to understand what buyers care about and what the product listing should improve.</p>
            </section>
            <section className="explanation-box">
              <h2>What is signal strength?</h2>
              <p>Signal strength shows how important a signal is for the listing. Strong signals are repeated often and directly affect buyer trust, clarity, or conversion. Moderate signals are useful but secondary. Weak signals are background context.</p>
            </section>
          </div>
          <div className="summary-strip">
            <div><span>Total signals</span><strong>{product.sourceDiscovery.reduce((sum, item) => sum + item.signalsFound, 0)}</strong></div>
            <div><span>Signal sources</span><strong>{product.sourceDiscovery.length}</strong></div>
            <div><span>Strong coverage</span><strong>{product.sourceDiscovery.filter((item) => item.status === "Found").length}</strong></div>
            <p>Demo intelligence generated from simulated marketplace, competitor, and social review signals.</p>
          </div>
          <div className="card-grid three">
            {product.sourceDiscovery.map((item) => {
              const relatedSignals = product.reviewSignals.filter((signal) => signal.source === item.source);
              const strength = getSourceStrength(item, relatedSignals);
              return (
                <SourceDiscoveryCard
                  item={item}
                  relatedSignals={relatedSignals}
                  key={item.source}
                  onOpen={() => setDetail({
                    eyebrow: "Signal Discovery",
                    title: item.source,
                    description: sourceMeaning(item.source),
                    rows: [
                      { label: "What this source means", value: sourceMeaning(item.source) },
                      { label: "Discovery status", value: <Badge tone={item.status === "Found" ? "positive" : item.status === "Limited" ? "warning" : "neutral"}>{item.status}</Badge> },
                      { label: "Signals found", value: item.signalsFound },
                      { label: "Signal strength", value: <Badge tone={strength.tone}>{strength.label} · {strength.score}%</Badge> },
                      { label: "Key evidence", value: relatedSignals.length ? relatedSignals.slice(0, 3).map((signal) => signal.theme).join(" · ") : item.summary },
                      { label: "How this affects the product listing", value: sourceListingImpact(item.source) },
                      { label: "MVP limitation note", value: "This MVP uses demo intelligence and simulated public signals. Live source integrations are planned for future scope." },
                    ],
                    signals: relatedSignals,
                    recommendedAction: sourceListingImpact(item.source),
                    impact: "Expected listing impact: clearer customer language, stronger trust details, and fewer unanswered purchase questions.",
                  })}
                />
              );
            })}
          </div>
        </>
      )}
      {kind === "reviews" && (
        <>
          <PageHeading eyebrow="Step 03 · Review intelligence" title="Turn scattered feedback into listing direction." description="Understand what buyers praise, question, repeat, and need to see before they convert." step="03 / 07" />
          <div className="metric-grid">
            <InsightMetricCard label="Sentiment summary" value={`${Math.round((positive.length / product.reviewSignals.length) * 100)}% positive`} note={`${positive.length} positive themes across the review corpus`} accent onOpen={() => setDetail({ eyebrow: "Sentiment summary", title: "Positive intent is strong, but clarity creates friction.", description: "Most buyers like the core experience. Negative signals cluster around expectation-setting rather than the underlying product.", signals: product.reviewSignals })} />
            <InsightMetricCard label="Top praised feature" value={positive[0]?.theme ?? "Ease"} note={positive[0]?.signalText ?? ""} onOpen={() => positive[0] && openSignal(positive[0])} />
            <InsightMetricCard label="Common complaint" value={negative[0]?.theme ?? "Clarity"} note={negative[0]?.signalText ?? ""} onOpen={() => negative[0] && openSignal(negative[0])} />
            <InsightMetricCard label="Repeated phrase" value={`“${product.customerLanguage[0].phrase}”`} note={`${product.customerLanguage[0].frequency}% frequency in relevant signals`} onOpen={() => setDetail({ eyebrow: "Customer language", title: product.customerLanguage[0].phrase, description: "A high-frequency phrase worth incorporating naturally in benefit-led copy.", rows: [{ label: "Best use", value: product.customerLanguage[0].bestUse }, { label: "Frequency", value: `${product.customerLanguage[0].frequency}%` }] })} />
            <InsightMetricCard label="Buyer expectation" value={product.marketGaps[1].customerNeed} note={product.marketGaps[1].gapDescription} onOpen={() => setDetail({ eyebrow: "Buyer expectation", title: product.marketGaps[1].gapTitle, description: product.marketGaps[1].gapDescription, rows: [{ label: "Seller opportunity", value: product.marketGaps[1].sellerOpportunity }] })} />
            <InsightMetricCard label="Average signal strength" value={`${averageFrequency}%`} note="Frequency across the eight key review patterns" onOpen={() => setDetail({ eyebrow: "Impact on listing", title: "Prioritize high-frequency, high-intent evidence.", description: "The best listing changes resolve common questions while reinforcing the strongest positive outcomes.", signals: product.reviewSignals.slice(0, 5) })} />
          </div>
          <div className="section-title compact"><div><p className="eyebrow">Evidence stream</p><h2>Review signals worth acting on</h2></div><span>{product.reviewSignals.length} prioritized signals</span></div>
          <div className="card-grid two">{product.reviewSignals.map((signal) => <ReviewSignalCard key={signal.id} signal={signal} onOpen={() => openSignal(signal)} />)}</div>
        </>
      )}
      {kind === "gaps" && (
        <>
          <PageHeading eyebrow="Step 04 · Market Gap Radar" title="Find where this seller can stand out." description="Market Gap Radar compares customer signals, competitor positioning, and category weaknesses to show where the seller can stand out." step="04 / 07" />
          <MvpTransparencyNote />
          <section className="content-card">
            <div className="section-title compact"><div><p className="eyebrow">Competitor Patterns</p><h2>How nearby products position themselves</h2></div><Badge tone="neutral">3 closest profiles</Badge></div>
            <CompetitorBenchmarkTable competitors={product.competitors} onOpen={(competitor) => setDetail({ eyebrow: "Competitor benchmark", title: `${competitor.competitorBrand} · ${competitor.competitorProductName}`, description: competitor.positioning, rows: [{ label: "Price and rating", value: `₹${competitor.price.toLocaleString("en-IN")} · ★ ${competitor.rating} from ${competitor.reviewCount.toLocaleString("en-IN")} reviews` }, { label: "Strengths", value: competitor.strengths.join(" · ") }, { label: "Weaknesses", value: competitor.weaknesses.join(" · ") }, { label: "Highlighted features", value: competitor.highlightedFeatures.join(" · ") }, { label: "Missed opportunities", value: competitor.missedOpportunities.join(" · ") }] })} />
          </section>
          <div className="section-title compact"><div><p className="eyebrow">Unsolved Customer Needs</p><h2>Market gaps to answer in the listing</h2></div></div>
          <div className="card-grid two">{product.marketGaps.map((gap) => <MarketGapCard gap={gap} key={gap.id} onOpen={() => setDetail({
            eyebrow: `${gap.priority} priority gap`,
            title: gap.gapTitle,
            description: gap.gapDescription,
            rows: [
              { label: "What customers need", value: gap.customerNeed },
              { label: "What competitors miss", value: gap.competitorWeakness },
              { label: "What the seller should do", value: gap.sellerOpportunity },
              { label: "Priority", value: <Badge tone={gap.priority === "High" ? "negative" : "warning"}>{gap.priority}</Badge> },
              { label: "Recommended listing fix", value: `Add a specific title, bullet, or description section that ${gap.sellerOpportunity.toLowerCase()}` },
              { label: "Expected impact", value: "Clearer differentiation and stronger pre-purchase confidence." },
            ],
            recommendedAction: gap.sellerOpportunity,
            impact: "Expected impact: improved product comprehension, trust, and conversion readiness.",
          })} />)}</div>
          <div className="dual-columns">
            <section><div className="section-title compact"><div><p className="eyebrow">White Space Opportunities</p><h2>What the category still gets wrong</h2></div></div>{product.categoryFlaws.map((flaw) => <CategoryFlawCard flaw={flaw} key={flaw.id} onOpen={() => setDetail({ eyebrow: "White space opportunity", title: flaw.flawTitle, description: flaw.flawDescription, rows: [{ label: "Buyer concern", value: flaw.affectedBuyerConcern }, { label: "How to address it", value: flaw.howSellerCanAddressIt }] })} />)}</section>
            <section><div className="section-title compact"><div><p className="eyebrow">Seller Advantage Actions</p><h2>What this seller should do next</h2></div></div>{product.sellerAdvantages.map((advantage) => <SellerAdvantageCard advantage={advantage} key={advantage.id} onOpen={() => setDetail({ eyebrow: "Seller advantage action", title: advantage.advantageTitle, description: advantage.reason, rows: [{ label: "Why it matters", value: advantage.reason }, { label: "Recommended action", value: advantage.recommendedAction }, { label: "Expected impact", value: advantage.expectedImpact }] })} />)}</section>
          </div>
        </>
      )}
      {kind === "generator" && (
        <>
          <PageHeading
            eyebrow="Step 05 · Listing generator"
            title={product.profileType === "temporary" ? "Build a clearer listing foundation." : "Generate copy grounded in buyer evidence."}
            description={product.profileType === "temporary"
              ? "Generate basic copy from your editable URL-derived product profile. Confirm all claims and specifications before publishing."
              : "Shape the output for your platform, tone, and commercial goal, then inspect the intelligence behind every section."}
            step="05 / 07"
          />
          <MvpTransparencyNote />
          <ListingGeneratorExperience key={product.id} product={product} onExplain={explainGenerated} />
        </>
      )}
      {kind === "comparison" && (
        <>
          <PageHeading
            eyebrow="Step 06 · Before vs after"
            title={product.profileType === "temporary" ? "Compare your URL-derived listing foundation." : "See exactly what the intelligence changed."}
            description={product.profileType === "temporary"
              ? "Compare the extracted placeholder listing with clearer basic copy generated only from the editable product profile."
              : "Compare generic listing copy with a clearer, customer-aware version built around evidence."}
            step="06 / 07"
          />
          <BeforeAfterComparison onOpen={openImprovement} />
        </>
      )}
      {kind === "assistant" && (
        <>
          <PageHeading eyebrow="Step 07 · AI assistant" title="Interrogate your product intelligence." description="Ask practical questions and get AI answers grounded in the selected product, with product-specific fallback intelligence always available." step="07 / 07" />
          <AssistantChat />
        </>
      )}
      <DetailDrawer detail={detail} onClose={() => setDetail(null)} />
    </>
  );
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="empty-state">
      <span>A</span>
      <strong>{title}</strong>
      <p>{description}</p>
      {actionHref && actionLabel && <Link href={actionHref} className="button button-gold">{actionLabel}</Link>}
    </div>
  );
}
