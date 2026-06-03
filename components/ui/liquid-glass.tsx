"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassEffectProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
};

export type SocialPlatform = "pinterest" | "instagram" | "x";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export function GlassFilter() {
  return (
    <svg className="absolute size-0" aria-hidden="true" focusable="false">
      <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
        <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves="1" seed="17" result="turbulence" />
        <feComponentTransfer in="turbulence" result="mapped">
          <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
          <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
          <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting
          in="softMap"
          surfaceScale="5"
          specularConstant="1"
          specularExponent="100"
          lightingColor="white"
          result="specLight"
        >
          <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
        <feDisplacementMap in="SourceGraphic" in2="softMap" scale="180" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export function GlassEffect({ children, className, contentClassName, style }: GlassEffectProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] text-black transition-all duration-700",
        className,
      )}
      style={{
        boxShadow: "0 18px 70px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255,255,255,0.6)",
        transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
        ...style,
      }}
    >
      <div
        className="absolute inset-0 z-0 rounded-[inherit]"
        style={{
          backdropFilter: "blur(7px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div className="absolute inset-0 z-10 rounded-[inherit] bg-white/35" />
      <div
        className="absolute inset-0 z-20 rounded-[inherit]"
        style={{
          boxShadow:
            "inset 1px 1px 1px rgba(255,255,255,0.65), inset -1px -1px 1px rgba(255,255,255,0.28)",
        }}
      />
      <div className={cn("relative z-30", contentClassName)}>{children}</div>
    </div>
  );
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (platform === "pinterest") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.9 3.3c-4.4 0-7.5 3-7.5 7 0 2.5 1.4 4.4 3.2 4.4.5 0 .8-.3.9-.8l.3-1.1c.1-.4.1-.5-.2-.9-.5-.6-.8-1.3-.8-2.2 0-2.6 1.9-4.8 5-4.8 2.7 0 4.4 1.7 4.4 4.2 0 3-1.5 5.4-3.5 5.4-1.1 0-1.9-.9-1.6-2l.8-3.1c.2-.8 0-1.7-.9-1.7-1 0-1.8 1.1-1.8 2.5 0 .9.3 1.5.3 1.5l-1.3 5.4c-.3 1.2-.2 2.8-.1 3.7.1.3.4.3.6.1.4-.6 1.6-2.2 1.9-3.4l.6-2.3c.5.9 1.6 1.6 2.8 1.6 3.7 0 6.2-3.3 6.2-7.7 0-3.4-2.9-6.5-7.3-6.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 4h4.7l3.7 5 4.3-5H20l-6 7 6.4 9h-4.8l-4-5.6L6.8 20H3.6l6.5-7.6L4 4Z" fill="currentColor" />
    </svg>
  );
}

export function SocialGlassDock({ links, className }: { links: SocialLink[]; className?: string }) {
  return (
    <GlassEffect className={cn("inline-flex rounded-[30px] p-2 hover:p-3", className)}>
      <nav className="flex items-center justify-center gap-2" aria-label="Social links">
        {links.map((link) => (
          <a
            className="grid size-12 place-items-center rounded-[22px] bg-white/55 text-black transition duration-500 hover:scale-110 hover:bg-black hover:text-white"
            href={link.href}
            key={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
          >
            <span className="sr-only">{link.label}</span>
            <span className="block size-6">
              <SocialIcon platform={link.platform} />
            </span>
          </a>
        ))}
      </nav>
    </GlassEffect>
  );
}

export function GlassButton({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
      <GlassEffect className="rounded-[28px] px-6 py-4 hover:px-7">
        <div className="text-xs font-bold uppercase tracking-[0.16em] text-black">{children}</div>
      </GlassEffect>
    </a>
  );
}
