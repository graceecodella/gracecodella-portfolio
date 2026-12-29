"use client";

import { Fraunces, Inter } from "next/font/google";
import Image from "next/image";
import { useState } from "react";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const photos = [
  { src: "/images/photography/back wall.jpg", label: "Airbnb property in Washington, D.C." },
  { src: "/images/photography/couch.jpg", label: "Airbnb property in Washington, D.C." },
  { src: "/images/photography/oven.jpg", label: "Airbnb property in Washington, D.C." },
  { src: "/images/photography/sink.jpg", label: "Airbnb property in Washington, D.C." },
  { src: "/images/photography/balcony.JPG", label: "Airbnb property in Washington, D.C." },
  { src: "/images/photography/frenchbuilding1.jpg", label: "Exterior of Airbnb property in Strasbourg, France" },
  { src: "/images/photography/frenchbuilding2.jpg", label: "Exterior of Airbnb property in Strasbourg, France" },
  { src: "/images/photography/frenchwindow.jpg", label: "Interior of Airbnb property in Strasbourg, France" },
  { src: "/images/photography/frenchbuilding3.jpg", label: "Exterior of Airbnb property in Strasbourg, France" },
];

// The big image in the hero. Swap in whichever of your photos is the strongest.
const heroPhoto = {
  src: "/images/photography/couch.jpg",
  label: "Airbnb property in Washington, D.C.",
};

export default function Home() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const showPrev = () =>
    setOpenIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const showNext = () =>
    setOpenIndex((i) => (i === null ? null : (i + 1) % photos.length));

  return (
    <main
      className={`${fraunces.variable} ${inter.variable} min-h-screen bg-[#F6F1E9] text-[#2B211C]`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-6 border-b border-[#2B211C]/10">
        <a
          href="/"
          className="text-lg"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Grace Codella
        </a>
        <nav className="flex gap-8 text-sm">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="grid md:grid-cols-2 gap-12 items-center px-10 py-20 max-w-[1400px] mx-auto">
        <div>
          <p className="text-sm text-[#B0553E] mb-4">
            Boutique stays &amp; travel photography · Washington, D.C.
          </p>
          <h1
            className="text-5xl leading-[1.1] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Photography that makes you feel like you&apos;ve{" "}
            already been there.
          </h1>
          <small className="mt-6 text-[#2B211C]/70 max-w-md leading-relaxed">
            NATURAL PHOTOGRAPHY FOR AIRBNBS, HOTELS, AND MORE
          </small>
          <div className="mt-8 flex gap-4">
            <a
              href="#work"
              className="bg-[#B0553E] text-[#F6F1E9] px-6 py-3 rounded-sm text-sm"
            >
              See the work
            </a>
            <a
              href="mailto:graceecodella@gmail.com?subject=Photography Inquiry from [Your Property/Name]"
              className="border border-[#2B211C] px-6 py-3 rounded-sm text-sm"
            >
              Inquire
            </a>
          </div>
        </div>

        {/* Hero photo */}
        <div className="rounded-md border-4 border-[#B0553E]/40 p-3 bg-white/40 shadow-sm">
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.label}
              fill
              priority
              quality={90}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="work" className="bg-[#EFE7DA] px-10 py-24">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-3xl mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected work
          </h2>
          <p className="text-[#2B211C]/60 mb-10">
            Select stays in Washington, D.C. and Strasbourg, France.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((photo, i) => (
              <button
                key={i}
                onClick={() => setOpenIndex(i)}
                className="relative aspect-[4/5] rounded-sm overflow-hidden bg-[#E4D9C7] cursor-pointer"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  quality={90}
                  sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="grid md:grid-cols-[280px_1fr] gap-12 items-center px-10 py-24 max-w-4xl mx-auto"
      >
        <div className="rounded-md border-4 border-[#B0553E]/40 p-3 bg-white/40 shadow-sm">
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
            <Image
              src="/images/me.png"
              alt="Grace Codella"
              fill
              quality={90}
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <h2
            className="text-3xl mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hi, I&apos;m Grace.
          </h2>
          <p className="text-[#2B211C]/70 leading-relaxed">
            I am a boutique stays and travel photographer based in
            Washington, D.C. I am passionate about capturing images that
            draw the viewer in with warmth, light, and unique details. I
            enjoy drawing attention towards cozy corners and gorgeous spaces
            that might be otherwise missed. My goal is to make the viewer
            feel as if they&apos;ve already visited.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-[#B0553E] text-[#F6F1E9] px-10 py-20 text-center"
      >
        <h2
          className="text-3xl mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Interested in working together?
        </h2>
        <p className="mb-8 text-[#F6F1E9]/80">
          Reach out — I&apos;d love to hear about your project.
        </p>
        <a
          href="mailto:graceecodella@gmail.com?subject=Photography Inquiry from [Your Property/Name]"
          className="inline-block bg-[#F6F1E9] text-[#2B211C] px-6 py-3 rounded-sm text-sm"
        >
          graceecodella@gmail.com
        </a>
      </section>

      {/* Footer */}
      <footer className="px-10 py-8 flex items-center justify-between text-xs text-[#2B211C]/50">
        <span>© Grace Codella</span>
      </footer>

      {/* Lightbox overlay */}
      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#2B211C]/95 flex items-center justify-center px-6"
          onClick={() => setOpenIndex(null)}
        >
          <button
            onClick={() => setOpenIndex(null)}
            className="absolute top-6 right-8 text-[#F6F1E9] text-sm cursor-pointer"
          >
            Close ✕
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-10 text-[#F6F1E9] text-3xl px-2 cursor-pointer"
          >
            ‹
          </button>

          <div
            className="relative w-full max-w-3xl aspect-[4/5]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[openIndex].src}
              alt={photos[openIndex].label}
              fill
              quality={95}
              className="object-contain"
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-10 text-[#F6F1E9] text-3xl px-2 cursor-pointer"
          >
            ›
          </button>

          <p className="absolute bottom-6 text-[#F6F1E9]/70 text-sm">
            {photos[openIndex].label}
          </p>
        </div>
      )}
    </main>
  );
}
