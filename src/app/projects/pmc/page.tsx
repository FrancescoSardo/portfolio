import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PMC — Francesco Sardo",
  description:
    "Freelance website for PMC, an Italian consulting firm: React 19 + Vite prerendered to static HTML, Vercel serverless contact form with Turnstile and Resend.",
};

const METRICS = [
  { value: "5", label: "Prerendered Routes" },
  { value: "4", label: "Anti-spam Layers" },
  { value: "1", label: "Serverless Function" },
  { value: "2", label: "Themes (Light / Dark)" },
];

const IMAGES = [
  {
    src: "/img/pmc-home-light.png",
    alt: "PMC — Home page, light theme",
    caption: "Home page hero, light theme",
  },
  {
    src: "/img/pmc-contact-light.png",
    alt: "PMC — Contact form with Cloudflare Turnstile",
    caption: "Contact form: Turnstile check in the browser, then a Vercel function sends the mail through Resend",
  },
  {
    src: "/img/pmc-services-dark.png",
    alt: "PMC — Services section, dark theme",
    caption: "Services section in the dark theme, linking to the two prerendered service pages",
  },
];

export default function PmcPage() {
  return (
    <CaseStudyLayout
      title="PMC"
      statusLabel="● LIVE — Freelance Client Website"
      statusColor="text-green-400 border-green-400/30"
      tagline="Website for PMC, an Italian management and technical consulting firm founded in 1986, with offices in Torino and Imperia. Built as a freelance job: a React app prerendered to static HTML, hosted on Vercel, with one serverless function behind the contact form."
      techStack={["React 19", "Vite", "JavaScript", "Vercel Functions", "Cloudflare Turnstile", "Resend", "sharp", "Vercel Analytics"]}
      metrics={METRICS}
      images={IMAGES}
    >
      <section>
        <h2 className="font-mono text-base text-zinc-200 mb-3">// Context</h2>
        <p>
          PMC works in two areas: technical consulting (Ingegneria Generale) and management
          consulting (Ingegneria Gestionale). The source material was a set of company PDFs.
          The goal was an Italian-language site that presents the firm, its services, team and
          clients, ships as static HTML that search engines can index, and lets visitors send a
          request from a form instead of a mailto link.
        </p>
      </section>

      <section>
        <h2 className="font-mono text-base text-zinc-200 mb-3">// What I Built</h2>
        <div className="flex flex-col gap-3">
          {[
            [
              "Static prerender from a React app",
              "Vite builds the client bundle and an SSR bundle; a Node script renders every route to its own index.html, fills title, description, canonical URL, Open Graph tags and JSON-LD per page, and writes sitemap.xml and robots.txt.",
            ],
            [
              "Content as data",
              "Services, team, clients and competencies live in plain JS data files. Adding a service adds its route, its prerendered page and its sitemap entry.",
            ],
            [
              "Image pipeline",
              "A sharp script takes images extracted from the company PDFs and outputs resized WebP assets, the favicon and the social share image, plus a WebP preview of the technical sheet PDF.",
            ],
            [
              "Contact form with a serverless backend",
              "The form posts JSON to a Vercel function that validates and length-limits every field, verifies the Turnstile token with Cloudflare and sends the message through Resend with reply-to set to the visitor.",
            ],
            [
              "Light and dark theme",
              "Follows the system preference by default, with a manual toggle saved in localStorage. An inline script applies the theme before first paint to avoid a flash.",
            ],
            [
              "Team and client dialogs",
              "Team members and client logos open in dialogs with more detail, instead of separate pages.",
            ],
          ].map(([title, desc]) => (
            <div key={title as string} className="flex gap-3">
              <span className="text-emerald-400/50 shrink-0 mt-0.5">▪</span>
              <div>
                <span className="text-zinc-300">{title}: </span>
                <span className="text-zinc-500">{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-mono text-base text-zinc-200 mb-3">// Architecture</h2>
        <div className="border border-zinc-800 bg-zinc-900/40 p-4 font-mono text-xs">
          <div className="flex flex-wrap gap-2 items-center text-zinc-500">
            <span className="text-blue-400">vite build (client + SSR)</span>
            <span>→</span>
            <span className="text-zinc-300">prerender.mjs</span>
            <span>→</span>
            <span className="text-emerald-400">static HTML + sitemap.xml</span>
            <span>→</span>
            <span className="text-purple-400">Vercel</span>
          </div>
          <div className="flex flex-wrap gap-2 items-center text-zinc-500 mt-2 ml-4">
            <span className="text-zinc-300">contact form</span>
            <span>→</span>
            <span className="text-amber-400">api/contact.js</span>
            <span>→</span>
            <span className="text-blue-400">Turnstile siteverify</span>
            <span>→</span>
            <span className="text-emerald-400">Resend</span>
          </div>
          <div className="mt-3 text-zinc-600">
            No database, no CMS: content is versioned in the repo and every page ships as plain HTML
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-mono text-base text-zinc-200 mb-3">// Key Engineering Decisions</h2>
        <div className="flex flex-col gap-3">
          {[
            [
              "Prerender instead of a framework migration",
              "A brochure site does not need a server per request. Rendering the React tree to HTML at build time gives crawlers and slow connections full content, while keeping a plain Vite setup.",
            ],
            [
              "Four anti-spam layers",
              "A hidden honeypot field, a minimum fill time measured on the client (so a wrong device clock does not block real visitors), Cloudflare Turnstile, and a per-IP rate limit of 3 messages per 10 minutes. Honeypot and time-trap hits get a fake success response so bots learn nothing.",
            ],
            [
              "Fail loudly in production",
              "If the Turnstile secret is missing in production the function refuses to send instead of running unprotected. Requests from origins other than the site's domain are rejected, with Vercel preview domains allowed only outside production.",
            ],
            [
              "Secret key cannot reach the bundle",
              "Only the public site key is injected into client code. The build fails if the public variable holds the same value as the secret, which catches the common copy-paste mistake before it ships.",
            ],
            [
              "Header and HTML injection",
              "User input is stripped of line breaks before it goes into the email subject, and HTML-escaped before it goes into the email body.",
            ],
          ].map(([title, desc]) => (
            <div key={title as string} className="flex gap-3">
              <span className="text-emerald-400/50 shrink-0 mt-0.5">▪</span>
              <div>
                <span className="text-zinc-300">{title}: </span>
                <span className="text-zinc-500">{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </CaseStudyLayout>
  );
}
