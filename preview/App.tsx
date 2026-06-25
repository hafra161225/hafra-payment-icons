import { useState } from "react";
import {
  PaidIcon,
  PaidIconWithText,
  hasIcon,
  PROVIDERS,
  BANK_IDS,
  MOMO_IDS,
} from "../src";
import { CodeBlock, Nav, Section } from "./components/DocsLayout";

const registered = Object.values(PROVIDERS).filter((p) => hasIcon(p.id));
const SWATCHES = ["#39A935", "#2E3192", "#E60000", "#0066CC", "#1a1a1a", "#ffffff"];

export function App() {
  const [logoColor, setLogoColor] = useState("#39A935");
  const [bgColor, setBgColor] = useState<string | undefined>(undefined);

  return (
    <>
      <Nav />

      <main className="page">
        <header className="hero">
          <h1>Hafra Payment Icons</h1>
          <p>
            A React icon library for Malawian banks and mobile money providers.
            Colorable logo marks with image-only and image-and-text variants.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#install">
              Get started
            </a>
            <a className="btn btn-secondary" href="#gallery">
              View all icons
            </a>
          </div>
        </header>

        <Section
          id="install"
          title="Installation"
          lead="Install from npm. React 17 or newer is required."
        >
          <div className="card">
            <CodeBlock>{`npm install hafra-payment-icons`}</CodeBlock>
          </div>
          <p>
            If you use Yarn or pnpm:
          </p>
          <div className="card">
            <CodeBlock>{`yarn add hafra-payment-icons
# or
pnpm add hafra-payment-icons`}</CodeBlock>
          </div>
        </Section>

        <Section
          id="usage"
          title="Usage"
          lead="Import components and pass a provider id, size, and color."
        >
          <div className="card">
            <h3>Image only</h3>
            <CodeBlock>{`import { PaidIcon } from "hafra-payment-icons";

// Logo in any color
<PaidIcon provider="mpamba" size={40} color="#39A935" />

// Inherit color from parent text
<div style={{ color: "#E60000" }}>
  <PaidIcon provider="airtel-money" size={32} />
</div>

// Optional brand background square
<PaidIcon
  provider="mpamba"
  size={48}
  color="#ffffff"
  backgroundColor="#39A935"
/>`}</CodeBlock>
          </div>

          <div className="card">
            <h3>Image and text</h3>
            <CodeBlock>{`import { PaidIconWithText } from "hafra-payment-icons";

<PaidIconWithText
  provider="national-bank"
  size={36}
  color="#2E3192"
  textColor="#2E3192"
/>

<PaidIconWithText
  provider="mpamba"
  shortLabel
  textPosition="bottom"
  gap={6}
  color="#39A935"
/>`}</CodeBlock>
          </div>

          <div className="card">
            <h3>Next.js (App Router)</h3>
            <CodeBlock>{`"use client";

import { PaidIcon } from "hafra-payment-icons";

export function PaymentMethod() {
  return <PaidIcon provider="standard-bank" size={32} color="#0033A0" />;
}`}</CodeBlock>
          </div>

          <div className="card">
            <h3>Catalog helpers</h3>
            <CodeBlock>{`import {
  PROVIDERS,
  BANK_IDS,
  MOMO_IDS,
  getProvider,
  hasIcon,
} from "hafra-payment-icons";

getProvider("national-bank");
// { id, name, shortName, category }

hasIcon("national-bank"); // true`}</CodeBlock>
          </div>
        </Section>

        <Section
          id="api"
          title="API Reference"
          lead="Both components accept the same core props. PaidIconWithText adds label options."
        >
          <div className="card table-wrap">
            <h3>PaidIcon</h3>
            <table>
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>provider</code></td>
                  <td><code>ProviderId</code></td>
                  <td>required</td>
                  <td>Bank or MoMo slug (e.g. <code>mpamba</code>)</td>
                </tr>
                <tr>
                  <td><code>size</code></td>
                  <td><code>number</code></td>
                  <td><code>32</code></td>
                  <td>Width and height in pixels</td>
                </tr>
                <tr>
                  <td><code>color</code></td>
                  <td><code>string</code></td>
                  <td><code>currentColor</code></td>
                  <td>Logo mark color (any CSS color)</td>
                </tr>
                <tr>
                  <td><code>colorMode</code></td>
                  <td><code>monochrome | original | tint</code></td>
                  <td><code>monochrome</code></td>
                  <td>How color is applied to the logo</td>
                </tr>
                <tr>
                  <td><code>backgroundColor</code></td>
                  <td><code>string</code></td>
                  <td>—</td>
                  <td>Optional square background behind the logo</td>
                </tr>
                <tr>
                  <td><code>className</code></td>
                  <td><code>string</code></td>
                  <td>—</td>
                  <td>CSS class on the wrapper</td>
                </tr>
                <tr>
                  <td><code>style</code></td>
                  <td><code>CSSProperties</code></td>
                  <td>—</td>
                  <td>Inline styles on the wrapper</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card table-wrap">
            <h3>PaidIconWithText</h3>
            <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--muted)" }}>
              Extends all <code>PaidIcon</code> props, plus:
            </p>
            <table>
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>textColor</code></td>
                  <td><code>string</code></td>
                  <td>inherits <code>color</code></td>
                  <td>Label color</td>
                </tr>
                <tr>
                  <td><code>textPosition</code></td>
                  <td><code>right | bottom</code></td>
                  <td><code>right</code></td>
                  <td>Label placement</td>
                </tr>
                <tr>
                  <td><code>gap</code></td>
                  <td><code>number</code></td>
                  <td><code>8</code></td>
                  <td>Space between icon and label (px)</td>
                </tr>
                <tr>
                  <td><code>shortLabel</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Use short name (e.g. NBM, FCB)</td>
                </tr>
                <tr>
                  <td><code>label</code></td>
                  <td><code>string</code></td>
                  <td>—</td>
                  <td>Override the default provider name</td>
                </tr>
                <tr>
                  <td><code>fontSize</code></td>
                  <td><code>number</code></td>
                  <td>auto</td>
                  <td>Label font size in pixels</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="providers"
          title="Provider IDs"
          lead="Use these slugs as the provider prop."
        >
          <div className="card table-wrap">
            <h3>Banks ({BANK_IDS.length})</h3>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {BANK_IDS.map((id) => (
                  <tr key={id}>
                    <td><code>{id}</code></td>
                    <td>{PROVIDERS[id].name}</td>
                    <td>{hasIcon(id) ? "✓" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card table-wrap">
            <h3>Mobile money ({MOMO_IDS.length})</h3>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {MOMO_IDS.map((id) => (
                  <tr key={id}>
                    <td><code>{id}</code></td>
                    <td>{PROVIDERS[id].name}</td>
                    <td>{hasIcon(id) ? "✓" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="gallery"
          title="Live gallery"
          lead="Try different colors on all registered icons."
        >
          <div className="color-controls">
            <span style={{ fontWeight: 600, fontSize: 14 }}>Logo color</span>
            {SWATCHES.map((c) => (
              <button
                key={c}
                type="button"
                className={`swatch${logoColor === c ? " active" : ""}`}
                style={{ background: c, border: c === "#ffffff" ? "1px solid #ccc" : undefined }}
                onClick={() => setLogoColor(c)}
                aria-label={`Set color ${c}`}
              />
            ))}
            <input
              type="color"
              value={logoColor}
              onChange={(e) => setLogoColor(e.target.value)}
              aria-label="Pick logo color"
            />
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
              <input
                type="checkbox"
                checked={bgColor !== undefined}
                onChange={(e) => setBgColor(e.target.checked ? "#39A935" : undefined)}
              />
              Brand background
            </label>
          </div>

          <div className="provider-grid">
            {registered.map((provider) => {
              const useBrandColors = provider.defaultColorMode === "original";
              return (
              <article key={provider.id} className="provider-card">
                <h3>{provider.name}</h3>
                <div className="meta">
                  <code>{provider.id}</code> · {provider.category}
                  {useBrandColors ? " · brand colors" : ""}
                </div>
                <div className="variants">
                  <div>
                    <div className="variant-label">Image</div>
                    <PaidIcon
                      provider={provider.id}
                      size={56}
                      colorMode={useBrandColors ? "original" : undefined}
                      color={useBrandColors ? undefined : logoColor}
                      backgroundColor={bgColor}
                    />
                  </div>
                  <div>
                    <div className="variant-label">Image + text</div>
                    <PaidIconWithText
                      provider={provider.id}
                      size={40}
                      colorMode={useBrandColors ? "original" : undefined}
                      color={useBrandColors ? undefined : logoColor}
                      textColor={useBrandColors ? "#1a1a1a" : logoColor}
                      backgroundColor={bgColor}
                      shortLabel
                    />
                  </div>
                </div>
              </article>
            );
            })}
          </div>
        </Section>
      </main>

      <footer className="footer">
        <p>
          Hafra Payment Icons · Universe License · Malawian banks &amp; mobile money icons
        </p>
      </footer>
    </>
  );
}
