import type { ReactNode } from "react";

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre>
      <code>{children.trim()}</code>
    </pre>
  );
}

export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
      {children}
    </section>
  );
}

export function Nav() {
  const links = [
    { href: "#install", label: "Install" },
    { href: "#usage", label: "Usage" },
    { href: "#api", label: "API" },
    { href: "#providers", label: "Providers" },
    { href: "#gallery", label: "Gallery" },
  ];

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <a className="site-nav-brand" href="#">
          Hafra Payment Icons
        </a>
        <div className="site-nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
