"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Icon from "@/components/icon";
import Link from "next/link";

type PaletteItem = { name: string; hex: string };

export interface PixelConverterProps {
  t: {
    title: string;
    description: string;
    upload_label: string;
    controls: {
      scale: string;

      pixel_size: string;
      saturation: string;
      remove_semi: string;
    };
    palettes: {
      title: string;
      free_title: string;
      free_select_all?: string;
      free_unselect_all: string;
      paid_title: string;
      paid_select_all: string;
      paid_unselect_all?: string;
    };
    actions: {
      download: string;
      copy: string;
      go_wplace: string;
      reset: string;
    };
    hover_tip: string;
  };
}

// Wplace official color palettes (free + paid)
const FREE_COLORS: PaletteItem[] = [
  { name: "Black", hex: "#000000" },
  { name: "Dark Gray", hex: "#3c3c3c" },
  { name: "Gray", hex: "#787878" },
  { name: "Light Gray", hex: "#d2d2d2" },
  { name: "White", hex: "#ffffff" },
  { name: "Deep Red", hex: "#600018" },
  { name: "Red", hex: "#ed1c24" },
  { name: "Orange", hex: "#ff7f27" },
  { name: "Gold", hex: "#f6aa09" },
  { name: "Yellow", hex: "#f9dd3b" },
  { name: "Light Yellow", hex: "#fffabc" },
  { name: "Dark Green", hex: "#0eb968" },
  { name: "Green", hex: "#13e67b" },
  { name: "Light Green", hex: "#87ff5e" },
  { name: "Dark Teal", hex: "#0c816e" },
  { name: "Teal", hex: "#10ae82" },
  { name: "Light Teal", hex: "#13e1be" },
  { name: "Cyan", hex: "#60f7f2" },
  { name: "Dark Blue", hex: "#28509e" },
  { name: "Blue", hex: "#4093e4" },
  { name: "Indigo", hex: "#6b50f6" },
  { name: "Light Indigo", hex: "#99b1fb" },
  { name: "Dark Purple", hex: "#780c99" },
  { name: "Purple", hex: "#aa38b9" },
  { name: "Light Purple", hex: "#e09ff9" },
  { name: "Dark Pink", hex: "#cb007a" },
  { name: "Pink", hex: "#ec1f80" },
  { name: "Light Pink", hex: "#f38da9" },
  { name: "Dark Brown", hex: "#684634" },
  { name: "Brown", hex: "#95682a" },
  { name: "Beige", hex: "#f8b277" },
];

const PAID_COLORS: PaletteItem[] = [
  { name: "Medium Gray", hex: "#aaaaaa" },
  { name: "Dark Red", hex: "#a50e1e" },
  { name: "Light Red", hex: "#fa8072" },
  { name: "Dark Orange", hex: "#e45c1a" },
  { name: "Dark Goldenrod", hex: "#9c8431" },
  { name: "Goldenrod", hex: "#c5ad31" },
  { name: "Light Goldenrod", hex: "#e8d45f" },
  { name: "Dark Olive", hex: "#4a6b3a" },
  { name: "Olive", hex: "#5a944a" },
  { name: "Light Olive", hex: "#84c573" },
  { name: "Dark Cyan", hex: "#0f799f" },
  { name: "Light Cyan", hex: "#bbfaf2" },
  { name: "Light Blue", hex: "#7dc7ff" },
  { name: "Dark Indigo", hex: "#4d31b8" },
  { name: "Dark Slate Blue", hex: "#4a4284" },
  { name: "Slate Blue", hex: "#7a71c4" },
  { name: "Light Slate Blue", hex: "#b5aef1" },
  { name: "Dark Peach", hex: "#9b5249" },
  { name: "Peach", hex: "#d18078" },
  { name: "Light Peach", hex: "#fab6a4" },
  { name: "Light Brown", hex: "#dba463" },
  { name: "Dark Tan", hex: "#7b6352" },
  { name: "Tan", hex: "#9c846b" },
  { name: "Light Tan", hex: "#d6b594" },
  { name: "Dark Beige", hex: "#d18051" },
  { name: "Light Beige", hex: "#ffc5a5" },
  { name: "Dark Stone", hex: "#6d643f" },
  { name: "Stone", hex: "#948c6b" },
  { name: "Light Stone", hex: "#cdc59e" },
  { name: "Dark Slate", hex: "#333941" },
  { name: "Slate", hex: "#6d758d" },
  { name: "Light Slate", hex: "#b3b9d1" },
];

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  const bigint = parseInt(h, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => {
        const s = v.toString(16);
        return s.length === 1 ? "0" + s : s;
      })
      .join("")
  );
}

function adjustSaturation(r: number, g: number, b: number, saturation: number) {
  // convert to HSL, adjust s, convert back
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  const d = max - min;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  s *= saturation; // scale saturation
  // hsl -> rgb
  function hue2rgb(p: number, q: number, tt: number) {
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  }
  let rr: number, gg: number, bb: number;
  if (s === 0) {
    rr = gg = bb = l; // gray
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    rr = hue2rgb(p, q, h + 1 / 3);
    gg = hue2rgb(p, q, h);
    bb = hue2rgb(p, q, h - 1 / 3);
  }
  return {
    r: Math.round(rr * 255),
    g: Math.round(gg * 255),
    b: Math.round(bb * 255),
  };
}

function nearestColor(
  r: number,
  g: number,
  b: number,
  palette: PaletteItem[]
): PaletteItem {
  let best: PaletteItem = palette[0];
  let bestDist = Infinity;
  for (const item of palette) {
    const c = hexToRgb(item.hex);
    const dr = r - c.r;
    const dg = g - c.g;
    const db = b - c.b;
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      best = item;
    }
  }
  return best;
}

export default function PixelConverter({ t }: PixelConverterProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [pixelSize, setPixelSize] = useState<number>(4);
  const [scale, setScale] = useState<number>(1);

  const [saturationPct, setSaturationPct] = useState<number>(100);
  const [removeSemiTransparent, setRemoveSemiTransparent] =
    useState<boolean>(false);
  const [selectedFree, setSelectedFree] = useState<string[]>(
    FREE_COLORS.map((c) => c.hex)
  );
  const [selectedPaid, setSelectedPaid] = useState<string[]>(
    PAID_COLORS.map((c) => c.hex)
  );
  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    hex: string;
    name: string;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  const activePalette = useMemo<PaletteItem[]>(() => {
    const free = FREE_COLORS.filter((c) => selectedFree.includes(c.hex));
    const paid = PAID_COLORS.filter((c) => selectedPaid.includes(c.hex));
    const merged = [...free, ...paid];
    console.log("[PixelConverter] activePalette", {
      freeCount: free.length,
      paidCount: paid.length,
      total: merged.length,
    });
    return merged;
  }, [selectedFree, selectedPaid]);

  const handleUpload = (file?: File) => {
    if (!file) return;
    const img = new Image();
    img.onload = () => setImage(img);
    img.src = URL.createObjectURL(file);
  };

  const processImage = useCallback(() => {
    if (!image || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = Math.round(image.width * scale);
    const height = Math.round(image.height * scale);
    canvas.width = width;
    canvas.height = height;

    // draw source image to temp canvas to get pixel data
    const temp = document.createElement("canvas");
    temp.width = width;
    temp.height = height;
    const tctx = temp.getContext("2d");
    if (!tctx) return;
    tctx.imageSmoothingEnabled = false;
    tctx.drawImage(image, 0, 0, width, height);
    const imageData = tctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    const pSize = Math.max(1, Math.floor(pixelSize));
    const satFactor = Math.max(0, saturationPct) / 100;
    const alphaThreshold = removeSemiTransparent ? 200 : 0; // 0-255

    // clear
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = false;

    console.time("processImage");
    for (let y = 0; y < height; y += pSize) {
      for (let x = 0; x < width; x += pSize) {
        const w = Math.min(pSize, width - x);
        const h = Math.min(pSize, height - y);

        // average color in the block
        let rSum = 0,
          gSum = 0,
          bSum = 0,
          aSum = 0,
          count = 0;
        for (let yy = 0; yy < h; yy++) {
          for (let xx = 0; xx < w; xx++) {
            const idx = ((y + yy) * width + (x + xx)) * 4;
            rSum += data[idx];
            gSum += data[idx + 1];
            bSum += data[idx + 2];
            aSum += data[idx + 3];
            count++;
          }
        }
        const rAvg = Math.round(rSum / count);
        const gAvg = Math.round(gSum / count);
        const bAvg = Math.round(bSum / count);
        const aAvg = Math.round(aSum / count);

        if (aAvg < alphaThreshold) {
          // transparent block
          continue;
        }

        // If no palette colors selected, skip drawing -> remains transparent
        if (activePalette.length === 0) {
          continue;
        }

        const sat = adjustSaturation(rAvg, gAvg, bAvg, satFactor);
        const nearest = nearestColor(sat.r, sat.g, sat.b, activePalette);
        ctx.fillStyle = nearest.hex;
        ctx.fillRect(x, y, w, h);
      }
    }
    console.timeEnd("processImage");
  }, [
    image,
    pixelSize,
    scale,
    saturationPct,
    removeSemiTransparent,
    activePalette,
  ]);

  useEffect(() => {
    processImage();
  }, [processImage]);

  const onMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const cx = Math.floor(
      ((e.clientX - rect.left) / rect.width) * canvasRef.current.width
    );
    const cy = Math.floor(
      ((e.clientY - rect.top) / rect.height) * canvasRef.current.height
    );
    const p = pixelSize;
    const gx = Math.floor(cx / p) * p;
    const gy = Math.floor(cy / p) * p;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const img = ctx.getImageData(gx, gy, 1, 1).data;
    const hex = rgbToHex(img[0], img[1], img[2]);
    const found = [...FREE_COLORS, ...PAID_COLORS].find(
      (c) => c.hex.toLowerCase() === hex.toLowerCase()
    );
    setHoverInfo({ x: gx, y: gy, hex, name: found?.name || "" });
  };

  const onDownload = async () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "wplace-pixel.png";
    a.click();
  };

  const onCopy = async () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob(async (blob) => {
      if (!blob) return;
      try {
        // Clipboard API (may require secure context)
        // @ts-ignore
        await navigator.clipboard.write([
          new window.ClipboardItem({ "image/png": blob }),
        ]);
      } catch {
        // fallback: open image
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
      }
    });
  };

  const resetAll = () => {
    setPixelSize(4);
    setScale(1);
    setSaturationPct(100);
    setRemoveSemiTransparent(false);
    setSelectedFree(FREE_COLORS.map((c) => c.hex));
    setSelectedPaid([]);
    setHoverInfo(null);
    processImage();
  };

  return (
    <div className="space-y-6">
      {/* First Row: Upload & Controls + Preview */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: Upload & Controls */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="mb-4 font-semibold">{t.title}</div>
            <p className="text-sm text-muted-foreground mb-4">
              {t.description}
            </p>
            <label className="block">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleUpload(e.target.files?.[0])}
                className="hidden"
                id="pixel-upload"
              />
              <Button asChild className="w-full">
                <label
                  htmlFor="pixel-upload"
                  className="cursor-pointer flex items-center justify-center"
                >
                  <Icon name="RiUpload2Line" className="mr-2 size-4" />
                  {t.upload_label}
                </label>
              </Button>
            </label>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4 sm:space-y-5">
            <div className="text-sm font-medium">
              {t.controls.scale}: {scale.toFixed(2)}x
            </div>
            <input
              type="range"
              min={0.2}
              max={3}
              step={0.01}
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full"
            />

            <div className="text-sm font-medium">
              {t.controls.pixel_size}: {pixelSize}px
            </div>
            <input
              type="range"
              min={1}
              max={50}
              step={1}
              value={pixelSize}
              onChange={(e) => setPixelSize(parseInt(e.target.value))}
              className="w-full"
            />

            <div className="text-sm font-medium">
              {t.controls.saturation}: {saturationPct}%
            </div>
            <input
              type="range"
              min={0}
              max={200}
              step={1}
              value={saturationPct}
              onChange={(e) => setSaturationPct(parseInt(e.target.value))}
              className="w-full"
            />

            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={removeSemiTransparent}
                onChange={(e) => setRemoveSemiTransparent(e.target.checked)}
              />
              <span className="text-sm">{t.controls.remove_semi}</span>
            </label>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="lg:col-span-3">
          <div
            ref={previewContainerRef}
            className="relative rounded-2xl border border-border bg-card p-2 sm:p-4 flex items-center justify-center min-h-full"
          >
            <canvas
              ref={canvasRef}
              onMouseMove={onMouseMove}
              className="rounded-md border border-border bg-transparent max-w-full max-h-full object-contain"
            />

            {hoverInfo && (
              <div className="absolute bottom-4 right-4 rounded-xl border bg-background/90 backdrop-blur px-3 py-2 text-xs shadow">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block size-4 rounded border"
                    style={{ backgroundColor: hoverInfo.hex }}
                  />
                  <span className="font-medium">{hoverInfo.name}</span>
                  <span className="text-muted-foreground">{hoverInfo.hex}</span>
                  <span className="text-muted-foreground">
                    ({hoverInfo.x}, {hoverInfo.y})
                  </span>
                </div>
                <div className="mt-1 text-muted-foreground">{t.hover_tip}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Second Row: Color Palettes */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Free Colors */}
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-primary border-primary/20">
              <Icon name="RiPaletteLine" className="mr-1 size-4" />
              {t.palettes.free_title}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2 mb-2">
            {FREE_COLORS.map((c) => (
              <button
                key={c.hex}
                onClick={() =>
                  setSelectedFree((prev) =>
                    prev.includes(c.hex)
                      ? prev.filter((h) => h !== c.hex)
                      : [...prev, c.hex]
                  )
                }
                className={`size-7 sm:size-6 rounded border ${
                  selectedFree.includes(c.hex)
                    ? "ring-2 ring-primary"
                    : "opacity-50"
                }`}
                style={{ backgroundColor: c.hex }}
                title={`${c.name} ${c.hex}`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const allSelected = selectedFree.length === FREE_COLORS.length;
              console.log(
                "[PixelConverter] Free -> toggle",
                allSelected ? "unselect-all" : "select-all"
              );
              setSelectedFree(allSelected ? [] : FREE_COLORS.map((c) => c.hex));
            }}
          >
            {selectedFree.length === FREE_COLORS.length &&
            t.palettes.free_unselect_all
              ? t.palettes.free_unselect_all
              : t.palettes.free_select_all || "Select All Free Colors"}
          </Button>
        </div>

        {/* Right: Paid Colors */}
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-amber-600 border-amber-600/20"
            >
              <Icon name="RiPaletteLine" className="mr-1 size-4" />
              {t.palettes.paid_title}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2 mb-2">
            {PAID_COLORS.map((c) => (
              <button
                key={c.hex}
                onClick={() =>
                  setSelectedPaid((prev) =>
                    prev.includes(c.hex)
                      ? prev.filter((h) => h !== c.hex)
                      : [...prev, c.hex]
                  )
                }
                className={`size-7 sm:size-6 rounded border ${
                  selectedPaid.includes(c.hex)
                    ? "ring-2 ring-amber-500"
                    : "opacity-50"
                }`}
                style={{ backgroundColor: c.hex }}
                title={`${c.name} ${c.hex}`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const allSelected = selectedPaid.length === PAID_COLORS.length;
              console.log(
                "[PixelConverter] Paid -> toggle",
                allSelected ? "unselect-all" : "select-all"
              );
              setSelectedPaid(allSelected ? [] : PAID_COLORS.map((c) => c.hex));
            }}
          >
            {selectedPaid.length === PAID_COLORS.length &&
            t.palettes.paid_unselect_all
              ? t.palettes.paid_unselect_all
              : t.palettes.paid_select_all}
          </Button>
        </div>
      </div>

      {/* Third Row: Action Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Button onClick={onDownload}>
          <Icon name="RiDownloadLine" className="mr-2 size-4" />
          {t.actions.download}
        </Button>
        <Button variant="secondary" asChild>
          <Link href="https://buymeacoffee.com/fongfiafiaq" target="_blank">
            <Icon name="FaCoffee" className="mr-2 size-4" />
              Support me ❤
          </Link>
        </Button>
        
        <Button variant="outline" onClick={onCopy}>
          <Icon name="RiFileCopyLine" className="mr-2 size-4" />
          {t.actions.copy}
        </Button>
        <Button variant="secondary" asChild>
          <Link href="https://wplace.live" target="_blank">
            <Icon name="RiExternalLinkLine" className="mr-2 size-4" />
            {t.actions.go_wplace}
          </Link>
        </Button>
        <Button variant="ghost" onClick={resetAll}>
          <Icon name="RiRefreshLine" className="mr-2 size-4" />
          {t.actions.reset}
        </Button>
        <Button variant="outline">
          <Link href="https://wplace.wiki/search-in-wplace" target="_blank">
           Go Search In Wplace
          </Link>
        </Button>
      </div>
    </div>
  );
}
