import Link from "next/link";

const features = [
  ["Product URL Intelligence", "Extract the product context that shapes every decision downstream.", "01"],
  ["Signal Discovery", "Map the available review, competitor, and market signals.", "02"],
  ["Review Intelligence", "Find repeated praise, objections, phrases, and expectations.", "03"],
  ["Competitor Benchmarking", "See how the category positions itself and where it sounds the same.", "04"],
  ["Market Gap Radar", "Expose the details customers need but competitors overlook.", "05"],
  ["AI Listing Generator", "Create platform-aware copy grounded in product evidence.", "06"],
];

const categories = [
  "Fashion & Apparel", "Footwear", "Beauty & Personal Care", "Electronics & Gadgets",
  "Home & Kitchen", "Fitness & Sports", "Bags & Travel", "Accessories & Jewellery",
  "Baby & Kids", "Stationery & Office",
];

export default function Home() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link href="/" className="landing-logo"><span>A</span><strong>Avartan AI</strong></Link>
        <nav><a href="#how">How it works</a><a href="#features">Features</a><a href="#dataset">Demo dataset</a></nav>
        <Link href="/app/start" className="button button-dark button-small">Open intelligence workspace</Link>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="kicker"><i /> Ecommerce listing intelligence</div>
            <h1>Turn customer feedback into product listings that <em>sell better.</em></h1>
            <p>Avartan AI uses URL-based profile extraction, demo review signals, competitor patterns, and market gaps to generate clearer, stronger, and more customer-aware product descriptions.</p>
            <div className="hero-actions">
              <Link href="/app/start" className="button button-gold">Analyze Product URL <span>→</span></Link>
              <a href="#dataset" className="button button-ghost">View Demo Dataset</a>
            </div>
            <div className="hero-proof"><span>100</span> product profiles <i /> <span>1,000+</span> review signals <i /> <span>10</span> segments</div>
          </div>
          <div className="hero-visual">
            <div className="visual-window">
              <div className="window-bar"><span /><span /><span /><small>avartan.ai / intelligence</small></div>
              <div className="visual-inner">
                <div className="visual-side"><b>A</b>{["Setup", "Signals", "Reviews", "Gaps", "Generate"].map((item, index) => <span className={index === 3 ? "selected" : ""} key={item}><i>0{index + 1}</i>{item}</span>)}</div>
                <div className="visual-main">
                  <p>MARKET GAP RADAR</p><h3>Find the space competitors leave open.</h3>
                  <div className="visual-stats"><div><span>Review signals</span><strong>1,248</strong><i /></div><div><span>Competitor gaps</span><strong>12</strong><i /></div><div><span>Listing score</span><strong>84%</strong><i /></div></div>
                  <div className="visual-gap">
                    <div><small>HIGH PRIORITY GAP</small><strong>Clear fit & sizing guidance</strong><p>68% of negative reviews mention expectation mismatch.</p></div>
                    <span>Own this gap →</span>
                  </div>
                  <div className="visual-signals"><span>Product URL</span><i>→</i><span>Review Signals</span><i>→</i><span>Competitor Gaps</span><i>→</i><span>Improved Listing</span></div>
                </div>
              </div>
            </div>
            <div className="floating-card"><span>↑ 31%</span><p>clarity opportunity</p></div>
          </div>
        </section>

        <section className="problem-section">
          <div className="section-intro"><p>THE LISTING GAP</p><h2>Product listings are written by sellers. <em>Buying decisions are shaped by customers.</em></h2></div>
          <div className="problem-grid">
            <div className="problem-quote"><span>“</span><p>A good listing does not just describe the product. It answers the questions a customer is about to ask.</p><small>THE AVARTAN PRINCIPLE</small></div>
            <div className="problem-list">
              {[
                ["Generic descriptions", "Sellers often rely on familiar claims that fail to distinguish the product."],
                ["Buyer language stays hidden", "Reviews contain the words, expectations, and objections that drive decisions."],
                ["Competitors repeat themselves", "Category listings cluster around the same features and positioning."],
                ["Critical gaps go unanswered", "Size, quality, usage, and trust details stay unclear until after purchase."],
              ].map(([title, text], index) => <div key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="section-intro light"><p>FROM PRODUCT LINK TO BETTER LISTING</p><h2>From product link to <em>better listing.</em></h2></div>
          <div className="how-grid">
            {[
              ["Paste product URL", "Start with a marketplace, Shopify, or brand-store link.", "URL"],
              ["Extract product profile", "Review the product, brand, category, listing, rating, and review context.", "EXT"],
              ["Discover customer and competitor signals", "Map repeated buyer language, objections, and category patterns.", "SIG"],
              ["Generate improved listing", "Create clear, market-aware copy with evidence behind it.", "AI"],
            ].map(([title, text, icon], index) => <div className="how-card" key={title}><span>{icon}</span><small>STEP 0{index + 1}</small><h3>{title}</h3><p>{text}</p><i>↗</i></div>)}
          </div>
          <div className="workflow-preview-grid">
            <div className="workflow-preview-card url-preview">
              <small>PRODUCT URL</small><strong>demo.avartan.ai/products/linen-shirt</strong><span>Profile extraction ready →</span>
            </div>
            <div className="workflow-preview-card review-preview">
              <small>REVIEW SIGNALS</small><strong>“Comfortable from the first use”</strong><span>74% repeated positive signal</span>
            </div>
            <div className="workflow-preview-card radar-preview">
              <small>MARKET GAP RADAR</small><strong>Clear fit and fabric guidance</strong><span>High-priority opportunity</span>
            </div>
            <div className="workflow-preview-card compare-preview">
              <small>BEFORE / AFTER</small><div><span>Generic quality claim</span><b>→</b><strong>Evidence-backed comfort</strong></div>
            </div>
          </div>
          <div className="how-cta"><Link href="/app/start" className="button button-gold">Start your product scan →</Link></div>
        </section>

        <section className="features-section" id="features">
          <div className="section-intro"><p>THE INTELLIGENCE LAYER</p><h2>Everything you need to understand the market <em>before you write.</em></h2></div>
          <div className="feature-grid">
            {features.map(([title, text, number]) => <Link href="/app/start" className="feature-card" key={title}><span>{number}</span><div className="feature-icon">{title.split(" ").map((word) => word[0]).slice(0, 2).join("")}</div><h3>{title}</h3><p>{text}</p><i>Explore feature →</i></Link>)}
          </div>
        </section>

        <section className="dataset-section" id="dataset">
          <div className="dataset-copy"><p>BUILT FOR EXPLORATION</p><h2>A rich demo dataset. <em>Real product thinking.</em></h2><span>Explore a complete intelligence workflow without connecting a store or importing private customer data.</span><Link href="/app/start" className="button button-gold">Explore demo products →</Link></div>
          <div className="dataset-stats">
            {[["100", "product profiles"], ["10", "ecommerce segments"], ["10", "products per segment"], ["1,000+", "review signals"], ["500+", "social/web signals"], ["300", "competitor profiles"], ["500+", "market gap points"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
          <p className="dataset-note">Demo Intelligence Mode: this MVP uses URL-based extraction, editable product profiles, and a 100-product demo intelligence dataset. Live marketplace scraping and social listening are planned for future scope.</p>
        </section>

        <section className="category-section">
          <div className="section-intro"><p>CATEGORY COVERAGE</p><h2>Built to think across <em>modern ecommerce.</em></h2></div>
          <div className="category-grid">{categories.map((category, index) => <Link href="/app/start" key={category}><span>{String(index + 1).padStart(2, "0")}</span><strong>{category}</strong><i>↗</i></Link>)}</div>
        </section>

        <section className="final-cta">
          <p>READY TO SEE THE SIGNAL?</p><h2>Let customer voice guide your next product listing.</h2><Link href="/app/start" className="button button-gold">Start Product Analysis <span>→</span></Link>
          <div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" />
        </section>
      </main>

      <footer><Link href="/" className="landing-logo"><span>A</span><strong>Avartan AI</strong></Link><p>Customer-aware product intelligence for modern ecommerce.</p><small>© 2026 Avartan AI · Phase 1 Demo</small></footer>
    </div>
  );
}
