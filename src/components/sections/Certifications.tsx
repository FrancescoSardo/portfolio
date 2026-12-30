"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stagger, fadeUp } from "@/lib/motion";

const CERTS = [
  {
    title: "Building with the Claude API",
    issuer: "Anthropic",
    year: "2026",
    href: "https://academy.claude.com/courses/building-with-the-claude-api",
    image: "/img/cert-claude-api.png",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    year: "2026",
    href: "https://academy.claude.com/courses/claude-code-in-action",
    image: "/img/cert-claude-code.png",
  },
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic",
    year: "2026",
    href: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
    image: "/img/cert-ai-fluency.png",
  },
  {
    title: "micro1 AI Interview",
    issuer: "micro1",
    year: "2026",
    image: "/img/cert-micro1.jpg",
  },
];

export function Certifications() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(CERTS[0]);

  const openPreview = (cert: (typeof CERTS)[number]) => {
    setActive(cert);
    dialogRef.current?.showModal();
  };

  return (
    <section id="certs" className="py-24 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="CERTIFICATIONS" />
        <h2 className="font-mono text-2xl text-zinc-100 mb-12 mt-2">Credentials</h2>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-wrap gap-4"
        >
          {CERTS.map((cert) => (
            <motion.div
              key={cert.title}
              variants={fadeUp}
              className="border border-zinc-800 bg-zinc-900/30 p-5 flex flex-col gap-3 w-[280px] hover:border-amber-400/30 transition-colors duration-300"
            >
              <button
                type="button"
                onClick={() => openPreview(cert)}
                aria-label={`Enlarge ${cert.title} certificate`}
                className="cursor-zoom-in"
              >
                <Image
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  width={240}
                  height={164}
                  className="w-full aspect-[22/15] object-cover"
                />
              </button>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-amber-400">{cert.issuer}</span>
                <span className="font-mono text-xs text-zinc-600">{cert.year}</span>
              </div>
              <div className="font-mono text-sm text-zinc-200">{cert.title}</div>
              {cert.href && (
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-zinc-600 hover:text-amber-400 transition-colors"
                >
                  Course ↗
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Native dialog: Esc and focus handling built in; a click anywhere closes it */}
      <dialog
        ref={dialogRef}
        aria-label={`${active.title} certificate`}
        onClick={() => dialogRef.current?.close()}
        className="m-auto bg-transparent cursor-zoom-out backdrop:bg-black/80"
      >
        <button
          type="button"
          className="block ml-auto mb-2 font-mono text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
        >
          Close ✕
        </button>
        <Image
          key={active.image}
          src={active.image}
          alt={`${active.title} certificate`}
          width={800}
          height={545}
          className="w-[min(90vw,800px)] max-h-[80vh] h-auto object-contain"
        />
      </dialog>
    </section>
  );
}
