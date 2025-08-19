"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Icon from "@/components/icon";
import Link from "next/link";

interface Props {
  t: any;
}

type NominatimItem = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
};

// Simple map preview component using OpenStreetMap tiles
function MapPreview({ lat, lon, zoom, displayName, showMarker = true }: { 
  lat: number; 
  lon: number; 
  zoom: number; 
  displayName: string;
  showMarker?: boolean;
}) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear previous content
    mapRef.current.innerHTML = '';

    // Calculate tile coordinates
    const tileSize = 256;
    const scale = Math.pow(2, zoom);
    const worldCoordX = ((lon + 180) / 360) * scale;
    const worldCoordY = ((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2) * scale;
    
    const tileX = Math.floor(worldCoordX);
    const tileY = Math.floor(worldCoordY);
    
    // Calculate pixel offset within the tile
    const pixelX = (worldCoordX - tileX) * tileSize;
    const pixelY = (worldCoordY - tileY) * tileSize;

    // Create map container
    const mapContainer = document.createElement('div');
    mapContainer.style.position = 'relative';
    mapContainer.style.width = '100%';
    mapContainer.style.height = '100%';
    mapContainer.style.overflow = 'hidden';
    mapContainer.style.backgroundColor = '#f0f0f0';

    // Load surrounding tiles for better coverage
    const tilesLoaded = new Set();
    const loadTile = (x: number, y: number, offsetX: number, offsetY: number) => {
      const tileKey = `${x}-${y}`;
      if (tilesLoaded.has(tileKey)) return;
      tilesLoaded.add(tileKey);

      const img = document.createElement('img');
      img.src = `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
      img.style.position = 'absolute';
      img.style.left = `${offsetX}px`;
      img.style.top = `${offsetY}px`;
      img.style.width = `${tileSize}px`;
      img.style.height = `${tileSize}px`;
      img.style.userSelect = 'none';
      img.style.pointerEvents = 'none';
      
      img.onload = () => {
        mapContainer.appendChild(img);
      };
      
      img.onerror = () => {
        // Create a placeholder for failed tiles
        const placeholder = document.createElement('div');
        placeholder.style.position = 'absolute';
        placeholder.style.left = `${offsetX}px`;
        placeholder.style.top = `${offsetY}px`;
        placeholder.style.width = `${tileSize}px`;
        placeholder.style.height = `${tileSize}px`;
        placeholder.style.backgroundColor = '#e0e0e0';
        placeholder.style.border = '1px solid #ccc';
        placeholder.style.display = 'flex';
        placeholder.style.alignItems = 'center';
        placeholder.style.justifyContent = 'center';
        placeholder.style.fontSize = '12px';
        placeholder.style.color = '#666';
        placeholder.textContent = 'Tile unavailable';
        mapContainer.appendChild(placeholder);
      };
    };

    // Calculate container center
    const containerRect = mapRef.current.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;

    // Load a 3x3 grid of tiles centered around the location
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const tileXOffset = tileX + dx;
        const tileYOffset = tileY + dy;
        const offsetX = centerX - pixelX + (dx * tileSize);
        const offsetY = centerY - pixelY + (dy * tileSize);
        loadTile(tileXOffset, tileYOffset, offsetX, offsetY);
      }
    }

    // Add marker for the location (only if showMarker is true)
    if (showMarker) {
      const marker = document.createElement('div');
      marker.style.position = 'absolute';
      marker.style.left = `${centerX - 12}px`;
      marker.style.top = `${centerY - 24}px`;
      marker.style.width = '24px';
      marker.style.height = '24px';
      marker.style.backgroundColor = '#ef4444';
      marker.style.borderRadius = '50% 50% 50% 0';
      marker.style.transform = 'rotate(-45deg)';
      marker.style.border = '2px solid white';
      marker.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
      marker.style.zIndex = '1000';
      marker.title = displayName;

      // Add inner dot to marker
      const markerDot = document.createElement('div');
      markerDot.style.position = 'absolute';
      markerDot.style.top = '50%';
      markerDot.style.left = '50%';
      markerDot.style.width = '8px';
      markerDot.style.height = '8px';
      markerDot.style.backgroundColor = 'white';
      markerDot.style.borderRadius = '50%';
      markerDot.style.transform = 'translate(-50%, -50%) rotate(45deg)';
      marker.appendChild(markerDot);

      mapContainer.appendChild(marker);
    }

    // Add attribution
    const attribution = document.createElement('div');
    attribution.style.position = 'absolute';
    attribution.style.bottom = '4px';
    attribution.style.right = '4px';
    attribution.style.fontSize = '10px';
    attribution.style.color = '#666';
    attribution.style.backgroundColor = 'rgba(255,255,255,0.8)';
    attribution.style.padding = '2px 4px';
    attribution.style.borderRadius = '2px';
    attribution.innerHTML = '© <a href="https://openstreetmap.org" target="_blank" style="color: #666;">OpenStreetMap</a>';
    mapContainer.appendChild(attribution);

    mapRef.current.appendChild(mapContainer);
  }, [lat, lon, zoom, displayName, showMarker]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-500"
    >
      Loading map...
    </div>
  );
}

export default function GeocodeClient({ t }: Props) {
  const [q, setQ] = useState("");
  const [zoom, setZoom] = useState(12);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<NominatimItem[]>([]);
  const [selected, setSelected] = useState<NominatimItem | null>(null);
  const [copied, setCopied] = useState(false);

  const link = useMemo(() => {
    if (!selected) return "";
    const lat = parseFloat(selected.lat).toFixed(6);
    const lon = parseFloat(selected.lon).toFixed(6);
    return `https://wplace.live/?lat=${lat}&lng=${lon}&zoom=${zoom}`;
  }, [selected, zoom]);

  const search = async () => {
    if (!q.trim()) return;
    setLoading(true);
    setSelected(null);
    setResults([]);
    try {
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("q", q.trim());
      url.searchParams.set("limit", "10");
      url.searchParams.set("accept-language", "en");
      // Nominatim usage policy suggests setting a proper User-Agent via headers; browsers restrict this. We add referer context and keep rate low.
      const res = await fetch(url.toString(), {
        headers: { Accept: "application/json" },
      });
      const data: any[] = await res.json();
      const parsed: NominatimItem[] = data.map((d) => ({
        place_id: d.place_id,
        display_name: d.display_name,
        lat: d.lat,
        lon: d.lon,
      }));
      setResults(parsed);
    } catch (e) {
      console.error("[Geocode] search failed", e);
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  useEffect(() => {
    const u = new URL(window.location.href);
    const qParam = u.searchParams.get("q");
    const zoomParam = u.searchParams.get("zoom");
    if (qParam) setQ(qParam);
    if (zoomParam) setZoom(Number(zoomParam));
    if (qParam) {
      search();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            placeholder={t.input_placeholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            className="w-full rounded-md border bg-background px-3 py-2"
          />
          <Button onClick={search} disabled={loading}>
            <Icon name="RiSearchLine" className="mr-2 size-4" />
            {t.search_button}
          </Button>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{t.select_hint}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm">{t.zoom_label}:</span>
            <input
              type="range"
              min={1}
              max={19}
              value={zoom}
              onChange={(e) => setZoom(parseInt(e.target.value))}
            />
            <Badge variant="outline">{zoom}</Badge>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="mb-3 font-semibold">{t.result_label}</div>
        <div className="space-y-2">
          {results.map((r) => (
            <button
              key={r.place_id}
              onClick={() => setSelected(r)}
              className={`w-full rounded-md border px-3 py-2 text-left hover:border-primary/40 ${
                selected?.place_id === r.place_id
                  ? "border-primary/50 bg-primary/5"
                  : "border-border"
              }`}
            >
              <div className="text-sm font-medium">{r.display_name}</div>
              <div className="text-xs text-muted-foreground">
                {parseFloat(r.lat).toFixed(5)}, {parseFloat(r.lon).toFixed(5)}
              </div>
            </button>
          ))}
          {results.length === 0 && (
            <div className="text-sm text-muted-foreground">No results</div>
          )}
        </div>
      </div>

             {/* Map Preview Section - Always visible */}
             <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="mb-4">
          <div className="text-sm font-medium mb-2">Map Preview</div>
          <div className="text-xs text-muted-foreground">
            {selected ? selected.display_name : "World Map - Search for a location to see details"}
          </div>
        </div>
        <div className="relative w-full h-64 sm:h-80 rounded-lg overflow-hidden border">
          <MapPreview 
            lat={selected ? parseFloat(selected.lat) : 0} 
            lon={selected ? parseFloat(selected.lon) : 0} 
            zoom={selected ? zoom : 2}
            displayName={selected ? selected.display_name : "World Map"}
            showMarker={!!selected}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="truncate">
            <div className="text-sm font-medium">wplace.live link</div>
            <div className="text-xs text-muted-foreground truncate max-w-full">
              {link || "—"}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={copy} disabled={!link} variant="outline">
              <Icon name="RiFileCopyLine" className="mr-2 size-4" />
              {copied ? t.copied : t.copy_link}
            </Button>
            <Button asChild disabled={!link}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <Icon name="RiExternalLinkLine" className="mr-2 size-4" />
                {t.open_link}
              </a>
            </Button>
            <Button variant="secondary" asChild>
          <Link href="https://buymeacoffee.com/fongfiafiaq" target="_blank">
            <Icon name="FaCoffee" className="mr-2 size-4" />
              Support me ❤
          </Link>
        </Button>
        
          </div>
        </div>
      </div>

      <Button variant="default">
          <Link href="https://wplace.wiki/image-to-pixel" target="_blank">
           Best Convert image to piexl Tool
          </Link>
        </Button>
    </div>
  );
}
