"use client";
import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cleanHexColor } from "@/lib/clean-hex-color";
import { relativeLuminance } from "@/lib/contrast";
import { t as tr } from "@/lib/i18n";
import {
  cleanTypography,
  FONT_SCALE_DEFAULT,
  FONT_SCALE_MAX,
  FONT_SCALE_MIN,
  slideFontScales,
} from "@/lib/typography";
import type { Slide, SlideTypography, TextShadowStyle, Theme } from "@/lib/types";
import { cn } from "@/lib/utils";

export const TextColorSelector = React.memo(function TextColorSelector({
  value,
  isAuto,
  autoLabel = "Auto",
  theme,
  onChange,
  onReset,
}: {
  value: string;
  isAuto: boolean;
  autoLabel?: string;
  theme: Theme;
  onChange: (hex: string) => void;
  onReset: () => void;
}) {
  const swatches = [
    { label: "B", name: "Base", color: theme.bg, tooltip: "Color Base de la paleta" },
    { label: "S", name: "Sec.", color: theme.bgAlt, tooltip: "Color Secundario de la paleta" },
    { label: "E", name: "Extra", color: theme.accent, tooltip: "Color Extra / Acento" },
    { label: "W", name: "Blanco", color: "#FFFFFF", tooltip: "Blanco puro" },
    { label: "N", name: "Negro", color: "#0A0A0C", tooltip: "Negro profundo" },
  ];

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1">
        <Button
          type="button"
          size="sm"
          variant={isAuto ? "default" : "outline"}
          className="h-6 px-1.5 text-[10px] font-medium"
          onClick={onReset}
          title={`Usar color automático (${autoLabel})`}
        >
          {autoLabel}
        </Button>
        {swatches.map((s) => {
          const isSelected = !isAuto && value.toUpperCase() === s.color.toUpperCase();
          const dark = (relativeLuminance(s.color) ?? 1) < 0.18;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => onChange(s.color)}
              title={`${s.tooltip} (${s.color})`}
              className={cn(
                "relative h-6 flex-1 rounded border transition-all flex items-center justify-center p-0",
                isSelected
                  ? "ring-2 ring-primary ring-offset-1 border-foreground"
                  : "border-border/70 hover:scale-105"
              )}
              style={{ backgroundColor: s.color }}
            >
              <span
                className={cn(
                  "text-[9px] font-bold tracking-tight select-none",
                  dark ? "text-white" : "text-black"
                )}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="h-6 w-7 cursor-pointer rounded border bg-transparent p-0.5 shrink-0"
          aria-label={tr("Selector de color personalizado")}
        />
        <Input
          value={isAuto ? "" : value}
          placeholder={isAuto ? `${value} (Automático)` : "#HEX"}
          onChange={(e) => {
            const hex = cleanHexColor(e.target.value.toUpperCase());
            if (hex) onChange(hex);
            else if (!e.target.value.trim()) onReset();
          }}
          className="h-6 font-mono text-[11px] uppercase flex-1"
        />
      </div>
    </div>
  );
});

export const TypographySection = React.memo(function TypographySection({
  slide,
  isFeatureGraphic,
  onChange,
}: {
  slide: Slide;
  isFeatureGraphic: boolean;
  onChange: (patch: Partial<Slide>) => void;
}) {
  const scales = slideFontScales(slide);
  const customized = !!cleanTypography(slide.typography);

  function patchTypography(patch: Partial<SlideTypography>) {
    onChange({
      typography: cleanTypography({ ...slide.typography, ...patch }),
    });
  }

  return (
    <div className="space-y-3 rounded-md border bg-muted/30 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <Label className="text-xs font-semibold">{tr("Tipografía y Tamaños")}</Label>
          <p className="text-[11px] text-muted-foreground">
            {tr("Escala relativa al diseño predeterminado.")}
          </p>
        </div>
        {customized && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 shrink-0 gap-1 px-1.5 text-[11px] text-muted-foreground"
            onClick={() => onChange({ typography: undefined })}
            title={tr("Restablecer tamaños al 100%")}
          >
            <RotateCcw className="h-3 w-3" />
            Restablecer
          </Button>
        )}
      </div>
      {!isFeatureGraphic && (
        <FontScaleSlider
          label={tr("Etiqueta superior")}
          value={scales.labelScale}
          onChange={(value) => patchTypography({ labelScale: value })}
        />
      )}
      {isFeatureGraphic && (
        <FontScaleSlider
          label={tr("Nombre de app")}
          value={scales.appNameScale}
          onChange={(value) => patchTypography({ appNameScale: value })}
        />
      )}
      <FontScaleSlider
        label={tr(isFeatureGraphic ? "Eslogan" : "Titular")}
        value={scales.headlineScale}
        onChange={(value) => patchTypography({ headlineScale: value })}
      />

      {/* Control de Sombra de Texto */}
      <div className="space-y-1.5 pt-2 border-t">
        <Label className="text-[11px] text-muted-foreground font-medium">{tr("Sombra de los textos")}</Label>
        <Select
          value={slide.textShadow || "none"}
          onValueChange={(val) => onChange({ textShadow: val as TextShadowStyle })}
        >
          <SelectTrigger className="h-7 text-xs" aria-label={tr("Sombra de los textos")}>
            <SelectValue placeholder={tr("Sin sombra")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">{tr("Sin sombra")}</SelectItem>
            <SelectItem value="subtle">{tr("Sombra sutil")}</SelectItem>
            <SelectItem value="medium">{tr("Sombra media (elevada)")}</SelectItem>
            <SelectItem value="dramatic">{tr("Sombra intensa / contraste")}</SelectItem>
            <SelectItem value="glow">Resplandor luminoso (Glow)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
});

export function FontScaleSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const pct = Math.round(value * 100);
  const minPct = Math.round(FONT_SCALE_MIN * 100);
  const maxPct = Math.round(FONT_SCALE_MAX * 100);
  const defaultPct = Math.round(FONT_SCALE_DEFAULT * 100);

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-[11px] text-muted-foreground">{label}</Label>
        <div className="flex items-center gap-1">
          <ResetButton
            visible={pct !== defaultPct}
            label={`Reset ${label.toLowerCase()} to ${defaultPct}%`}
            onClick={() => onChange(FONT_SCALE_DEFAULT)}
          />
          <span className="w-9 text-right text-[11px] tabular-nums text-muted-foreground">{pct}%</span>
        </div>
      </div>
      <input
        type="range"
        min={minPct}
        max={maxPct}
        step={5}
        value={pct}
        onChange={(event) => onChange(Number(event.target.value) / 100)}
        onDoubleClick={() => onChange(FONT_SCALE_DEFAULT)}
        className="w-full"
        aria-label={`${label} size`}
        aria-valuetext={`${pct}%`}
        title="Double-click to reset"
      />
    </div>
  );
}

/** Small inline reset affordance. Always occupies its slot so the row doesn't
 * shift when it appears. */
export function ResetButton({
  visible,
  label,
  onClick,
}: {
  visible: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("h-5 w-5 text-muted-foreground [&_svg]:size-3", !visible && "invisible")}
      onClick={onClick}
      title={label}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <RotateCcw />
    </Button>
  );
}
