// PixelArtEditorClient.tsx
"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Download,
  Upload,
  RotateCcw,
  Square,
  Palette,
  Grid3X3,
  Pencil,
} from "lucide-react";
import { DrawingPixelPage } from "@/types/pages/drawing-pixel";

// GalleryImgs 和 Colors 数据可以保持在这里，或者从父组件传递。
// 为简单起见，我们假设你将这些数据从服务器组件传递下来。
// 也可以直接在这里导入。

// props 的类型定义
interface PixelArtEditorClientProps {
  t: DrawingPixelPage;
  structuredData: any; // 结构化数据
  GalleryImgs: { alt: string; url: string }[];
  FREE_COLORS: { name: string; hex: string }[];
  PAID_COLORS: { name: string; hex: string }[];
}

// 核心的客户端组件
export default function PixelArtEditorClient({
  t,
  structuredData,
  GalleryImgs,
  FREE_COLORS,
  PAID_COLORS,
}: PixelArtEditorClientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gridSize, setGridSize] = useState(32);
  const [pixelSize, setPixelSize] = useState(12);
  const [currentColor, setCurrentColor] = useState("#000000");
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState("pencil");
  const [showGrid, setShowGrid] = useState(true);
  const [pixels, setPixels] = useState<{ [key: string]: string }>({});

  // 将所有与交互相关的逻辑（Hooks 和事件处理函数）都移到这里
  // ... (保留你原有的所有 Hooks, useEffect, useCallback, 以及所有事件处理函数)

  // useEffect 和所有函数...
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = gridSize * pixelSize;
    canvas.height = gridSize * pixelSize;
    redrawCanvas();
  }, [gridSize, pixelSize, pixels, showGrid]);

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const [key, color] of Object.entries(pixels)) {
      const [x, y] = key.split(",").map(Number);
      ctx.fillStyle = color;
      ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }
    if (showGrid) {
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= gridSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * pixelSize, 0);
        ctx.lineTo(i * pixelSize, gridSize * pixelSize);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * pixelSize);
        ctx.lineTo(gridSize * pixelSize, i * pixelSize);
        ctx.stroke();
      }
    }
  }, [gridSize, pixelSize, pixels, showGrid]);

  const getPixelPosition = useCallback((e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: -1, y: -1 };
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / pixelSize);
    const y = Math.floor((e.clientY - rect.top) / pixelSize);
    return { x, y };
  }, [pixelSize]);

  const drawPixel = useCallback((x: number, y: number) => {
    if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) return;
    const key = `${x},${y}`;
    if (tool === "pencil") {
      setPixels((prev) => ({ ...prev, [key]: currentColor }));
    } else if (tool === "eraser") {
      setPixels((prev) => {
        const newPixels = { ...prev };
        delete newPixels[key];
        return newPixels;
      });
    }
  }, [currentColor, gridSize, tool]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDrawing(true);
    const { x, y } = getPixelPosition(e);
    drawPixel(x, y);
  }, [drawPixel, getPixelPosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDrawing) return;
    const { x, y } = getPixelPosition(e);
    drawPixel(x, y);
  }, [isDrawing, drawPixel, getPixelPosition]);

  const handleMouseUp = useCallback(() => {
    setIsDrawing(false);
  }, []);

  const clearCanvas = useCallback(() => {
    setPixels({});
  }, []);

  const downloadImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "pixel-art.png";
    link.href = canvas.toDataURL();
    link.click();
  }, []);

  const uploadImage = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const img = new Image();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    img.onload = () => {
      canvas.width = gridSize;
      canvas.height = gridSize;
      const imgAspectRatio = img.width / img.height;
      const canvasAspectRatio = 1;
      let drawWidth = gridSize;
      let drawHeight = gridSize;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspectRatio > canvasAspectRatio) {
        drawHeight = gridSize / imgAspectRatio;
        offsetY = (gridSize - drawHeight) / 2;
      } else {
        drawWidth = gridSize * imgAspectRatio;
        offsetX = (gridSize - drawWidth) / 2;
      }
      ctx.clearRect(0, 0, gridSize, gridSize);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      const imageData = ctx.getImageData(0, 0, gridSize, gridSize);
      const newPixels: { [key: string]: string } = {};
      for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
          const i = (y * gridSize + x) * 4;
          const r = imageData.data[i];
          const g = imageData.data[i + 1];
          const b = imageData.data[i + 2];
          const a = imageData.data[i + 3];
          if (a > 128) {
            const hex = `#${r.toString(16).padStart(2, "0")}${g
              .toString(16)
              .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
            newPixels[`${x},${y}`] = hex;
          }
        }
      }
      setPixels(newPixels);
    };
    img.src = URL.createObjectURL(file);
  }, [gridSize]);

  return (
    <div className="min-h-screen">
      <div className="min-h-screen p-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Square className="w-8 h-8" />
                {t.header.title}
              </h1>
              <p className="text-purple-100 mt-2">{t.header.subtitle}</p>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
              />
            </div>
            {/* ... Rest of your JSX ... */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Tools Panel */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Pencil className="w-4 h-4" />
                      {t.tools.title}
                    </h2>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setTool("pencil")}
                        className={`p-3 rounded-lg transition-all ${
                          tool === "pencil" ? "bg-purple-600 text-white" : "bg-white hover:bg-gray-100"
                        }`}
                      >
                        <Pencil className="w-5 h-5 mx-auto" />
                        <span className="text-xs mt-1 block">{t.tools.pencil}</span>
                      </button>
                      <button
                        onClick={() => setTool("eraser")}
                        className={`p-3 rounded-lg transition-all ${
                          tool === "eraser" ? "bg-purple-600 text-white" : "bg-white hover:bg-gray-100"
                        }`}
                      >
                        <Square className="w-5 h-5 mx-auto" />
                        <span className="text-xs mt-1 block">{t.tools.eraser}</span>
                      </button>
                    </div>
                  </div>
                  {/* Canvas Settings */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Grid3X3 className="w-4 h-4" />
                      {t.canvas.title}
                    </h2>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">
                          {t.canvas.gridSizeLabel}
                        </label>
                        <select
                          value={gridSize}
                          onChange={(e) => setGridSize(Number(e.target.value))}
                          className="w-full p-2 border rounded-lg"
                        >
                          <option value={16}>{t.canvas.gridSizeOptions["16"]}</option>
                          <option value={32}>{t.canvas.gridSizeOptions["32"]}</option>
                          {/* <option value={64}>{t.canvas.gridSizeOptions["64"]}</option> */}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">
                          {t.canvas.pixelSizeLabel}
                        </label>
                        <input
                          type="range"
                          min="8"
                          max="20"
                          value={pixelSize}
                          onChange={(e) => setPixelSize(Number(e.target.value))}
                          className="w-full"
                        />
                        <span className="text-xs text-gray-500">
                          {t.canvas.pixelSizeValue.replace("{{pixelSize}}", pixelSize.toString())}
                        </span>
                      </div>
                      <button
                        onClick={() => setShowGrid(!showGrid)}
                        className={`w-full p-2 rounded-lg transition-all ${
                          showGrid ? "bg-purple-600 text-white" : "bg-white border"
                        }`}
                      >
                        {t.canvas.showGrid}
                      </button>
                    </div>
                  </div>
                  {/* Actions */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h2 className="font-semibold text-gray-800 mb-3">{t.actions.title}</h2>
                    <div className="space-y-2">
                      <button
                        onClick={clearCanvas}
                        className="w-full p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <RotateCcw className="w-4 h-4" />
                        {t.actions.clear}
                      </button>
                      <button
                        onClick={downloadImage}
                        className="w-full p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        {t.actions.download}
                      </button>
                      <label className="w-full p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                        <Upload className="w-4 h-4" />
                        {t.actions.upload}
                        <input type="file" accept="image/*" onChange={uploadImage} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>
                {/* Canvas Area */}
                <div className="lg:col-span-2 flex items-center justify-center bg-gray-100 rounded-xl p-4">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    className="border border-gray-300 rounded-lg shadow-lg cursor-crosshair"
                  />
                </div>
                {/* Color Palette */}
                <div className="lg:col-span-1">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      {t.colors.title}
                    </h2>
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-green-700 mb-2 flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        {t.colors.freeColorsTitle}
                      </h3>
                      <div className="grid grid-cols-6 gap-1">
                        {FREE_COLORS.map((color, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentColor(color.hex)}
                            className={`w-6 h-6 rounded border transition-all hover:scale-110 ${
                              currentColor === color.hex ? "ring-2 ring-purple-600 ring-offset-1" : ""
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-amber-700 mb-2 flex items-center gap-1">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        {t.colors.premiumColorsTitle}
                      </h3>
                      <div className="grid grid-cols-6 gap-1 p-2 bg-amber-50 rounded-lg relative">
                        {PAID_COLORS.map((color, index) => (
                          <button
                            key={`paid-${index}`}
                            onClick={() => setCurrentColor(color.hex)}
                            className={`w-6 h-6 rounded border transition-all hover:scale-110 relative ${
                              currentColor === color.hex ? "ring-2 ring-amber-500 ring-offset-1" : ""
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={t.colors.premiumColorTooltip.replace("{{colorName}}", color.name)}
                          >
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full flex items-center justify-center">
                              <span className="text-xs text-white font-bold">★</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Gallery */}
      <section className="py-14 container lg:col-span-2 rounded-xl p-6 mb-20 border">
        <h2 className="text-2xl font-bold">{t.gallery.title}</h2>
        <p className="font-medium mt-2">{t.gallery.subtitle}</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {GalleryImgs.map((img, i) => (
            <div
              key={i}
              className="w-full h-full bg-gray-100 rounded overflow-hidden border flex items-center justify-center text-sm text-gray-400"
            >
              <img src={img.url} alt={img.alt} className="object-cover w-full h-full" />
            </div>
          ))}
        </div>
      </section>
      {/* FAQ */}
      <section className="py-14 container rounded-xl p-6 border">
        <h2 className="text-2xl font-bold">{t.faq.title}</h2>
        <div className="mt-3 space-y-3">
          {t.faq.items.map((item, index) => (
            <details key={index} className="p-3 border rounded">
              <summary className="font-medium">{item.question}</summary>
              <p className="text-gray-600 mt-2">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}