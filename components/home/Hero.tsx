"use client";

import Link from "next/link";
import Image from "next/image";
import GISOverlay from "./GISOverlay";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0">
        <GISOverlay />
        <Image
          src="/images/hero/satellite.jpeg"
          alt="Satellite imagery"
          fill
          priority
          className="object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/60" />
      </div>

      {/* GIS Overlay */}
      <div className="absolute inset-0">

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.08) 1px, transparent 0.5px),
              linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Radar Sweep */}
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/20 animate-ping" />

        {/* AOIs */}
        {/*
          <div className="absolute left-[20%] top-[35%] h-32 w-44 border-2 border-emerald-400 rotate-6" />
          <div className="absolute right-[18%] top-[28%] h-40 w-40 rounded-full border-2 border-cyan-400" />
        */}

        {/* Scan Line */}
        <div className="absolute left-0 top-0 h-full w-0.5 bg-emerald-400/10 animate-[scan_8s_linear_infinite]" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-6">

        <div className="max-w-4xl">

          <p className="mb-6 tracking-[0.4em] uppercase text-emerald-400 font-semibold">
            Earth Observation • GIS • Remote Sensing
          </p>

          <h1 className="text-6xl font-black leading-tight text-white lg:text-7xl">
            Geospatial
            <br />
            Intelligence
            <br />
            for Better Decisions
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Delivering scientific GIS consulting, Earth Observation,
            environmental intelligence and spatial analytics for governments,
            research organisations and industry worldwide.
          </p>

          <div className="mt-12 flex gap-6">

            <Link
              href="/contact"
              className="rounded-xl bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-500"
            >
              Book Consultation
            </Link>

            <Link
              href="/portfolio"
              className="rounded-xl border border-white/20 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/10"
            >
              View Portfolio
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}