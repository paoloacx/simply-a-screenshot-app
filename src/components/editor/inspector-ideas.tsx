"use client";
import * as React from "react";
import { Laptop, Lightbulb, Smartphone, Square, Tablet, Tv, Watch } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CANVAS, DEVICE_LABEL } from "@/lib/constants";
import { COPY_IDEA_SLOTS, LABEL_CATEGORIES, LABEL_SUGGESTIONS } from "@/lib/copy-ideas";
import { duoGeometry, isDuoDevice } from "@/lib/frame-assets";
import { t as tr } from "@/lib/i18n";
import type { Device, MockupKind } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DUO_FIT_TOLERANCE, captureFits } from "./device-frames";

// iPhone Duo frames show a capture uncropped only when it came from that display.
export const CaptureNote = React.memo(function CaptureNote({ device, src }: { device: Device; src: string }) {
  if (!isDuoDevice(device)) return null;
  const { w, h } = CANVAS[device];
  const fits = !src || captureFits(src, duoGeometry(device).screenAspect, DUO_FIT_TOLERANCE);
  return (
    <p className={cn("text-[11px] leading-relaxed", fits ? "text-muted-foreground" : "text-amber-600")}>
      {fits
        ? `Use a ${w} × ${h} capture from the ${DEVICE_LABEL[device].replace(/ \(landscape\)$/, "")} display${device.endsWith("-landscape") ? " in landscape" : ""}.`
        : `This capture isn't ${w} × ${h} (${DEVICE_LABEL[device]}), so it is letterboxed, not cropped. Capture on that display.`}
    </p>
  );
});

export const CopyIdeasMenu = React.memo(function CopyIdeasMenu({ onPick }: { onPick: (formula: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 gap-1 px-1.5 text-[11px] text-muted-foreground hover:text-foreground"
          title="Insertar fórmula de titular en español, luego reemplaza el texto entre [corchetes]"
        >
          <Lightbulb className="h-3 w-3 text-amber-500" />
          {tr("Ideas de titular")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-[420px] w-80 overflow-y-auto">
        {COPY_IDEA_SLOTS.map((slot, i) => (
          <React.Fragment key={slot.id}>
            {i > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
              {slot.name}
            </DropdownMenuLabel>
            {slot.ideas.map((idea) => (
              <DropdownMenuItem
                key={idea.formula}
                onSelect={() => onPick(idea.formula)}
                className="flex-col items-start gap-0.5 cursor-pointer"
              >
                <span className="text-xs font-medium">{idea.formula.replace(/\n/g, " / ")}</span>
                <span className="text-[11px] text-muted-foreground">{idea.example}</span>
              </DropdownMenuItem>
            ))}
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

export const LabelIdeasMenu = React.memo(function LabelIdeasMenu({ onPick }: { onPick: (label: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 gap-1 px-1.5 text-[11px] text-muted-foreground hover:text-foreground"
          title="Insertar etiqueta sugerida en español (admite 1 o 2 líneas)"
        >
          <Lightbulb className="h-3 w-3 text-amber-500" />
          {tr("Ideas etiqueta")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-[420px] w-80 overflow-y-auto">
        {LABEL_CATEGORIES.map((cat, i) => {
          const items = LABEL_SUGGESTIONS.filter((s) => s.category === cat.id);
          if (items.length === 0) return null;
          return (
            <React.Fragment key={cat.id}>
              {i > 0 && <DropdownMenuSeparator />}
              <DropdownMenuLabel className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                {cat.name}
              </DropdownMenuLabel>
              {items.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onSelect={() => onPick(item.label)}
                  className="flex-col items-start gap-0.5 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 w-full">
                    <span className="text-xs font-semibold tracking-wide text-foreground">
                      {item.label.replace(/\n/g, " / ")}
                    </span>
                    {item.label.includes("\n") && (
                      <span className="rounded bg-primary/10 px-1 py-0.2 text-[9px] font-bold text-primary ml-auto">
                        2 líneas
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{item.desc}</span>
                </DropdownMenuItem>
              ))}
            </React.Fragment>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

export const BADGE_PRESETS = [
  {
    id: "rating-dark",
    name: "5.0 Rating · Top Rated (Dark)",
    desc: "★★★★★ 5.0 Rating (Frosted dark pill)",
    src: "/badges/rating-pill-dark.svg",
    widthFraction: 0.52,
    heightFraction: 0.11,
  },
  {
    id: "rating-light",
    name: "5.0 Rating · Top Rated (Light)",
    desc: "★★★★★ 5.0 Rating (Studio white pill)",
    src: "/badges/rating-pill-light.svg",
    widthFraction: 0.52,
    heightFraction: 0.11,
  },
  {
    id: "ad-free",
    name: "100% Ad-Free Experience",
    desc: "Pure & uninterrupted experience",
    src: "/badges/ad-free.svg",
    widthFraction: 0.54,
    heightFraction: 0.11,
  },
  {
    id: "privacy-shield",
    name: "100% Private & Secure",
    desc: "Zero tracking · No data collected",
    src: "/badges/privacy-shield.svg",
    widthFraction: 0.56,
    heightFraction: 0.11,
  },
  {
    id: "no-subscription",
    name: "No Subscription · Pay Once",
    desc: "Lifetime access · No recurring fees",
    src: "/badges/no-subscription.svg",
    widthFraction: 0.55,
    heightFraction: 0.11,
  },
  {
    id: "offline-ready",
    name: "Works 100% Offline",
    desc: "No internet connection needed",
    src: "/badges/offline-ready.svg",
    widthFraction: 0.55,
    heightFraction: 0.11,
  },
  {
    id: "indie-crafted",
    name: "Indie Crafted with Care",
    desc: "Built with love by independent creators",
    src: "/badges/indie-crafted.svg",
    widthFraction: 0.53,
    heightFraction: 0.11,
  },
  {
    id: "app-store-en",
    name: "Download on the App Store",
    desc: "Official Apple App Store badge",
    src: "/badges/app-store-en.svg",
    widthFraction: 0.48,
    heightFraction: 0.13,
  },
];

export function MockupIcon({ kind, className }: { kind: MockupKind; className?: string }) {
  switch (kind) {
    case "ipad":
      return <Tablet className={className} />;
    case "mac":
      return <Laptop className={className} />;
    case "watchos":
      return <Watch className={className} />;
    case "tvos":
      return <Tv className={className} />;
    case "frameless":
      return <Square className={className} />;
    default:
      return <Smartphone className={className} />;
  }
}
