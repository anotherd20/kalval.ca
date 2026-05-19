/* global React, L */
const { useEffect: useEffectAM, useRef: useRefAM, useState: useStateAM } = React;
const { useLang: useLangAM } = window;

// Real interactive map of Africa with markers for the markets we cover.
// Uses Leaflet + CartoDB Positron tiles (open data, no API key).
function AfricaMap({ active: activeProp, onPick }) {
  const { t: tr } = useLangAM();
  const containerRef = useRefAM(null);
  const mapRef = useRefAM(null);
  const markerLayerRef = useRefAM(null);
  const [active, setActive] = useStateAM(activeProp || "ke");

  const markets = [
    { id: "sn", code: "SN", name: "Senegal",        lat: 14.50, lng: -14.45 },
    { id: "ml", code: "ML", name: "Mali",           lat: 17.57, lng:  -3.99 },
    { id: "gn", code: "GN", name: "Guinea",         lat:  9.95, lng:  -9.70 },
    { id: "bf", code: "BF", name: "Burkina Faso",   lat: 12.24, lng:  -1.56 },
    { id: "ci", code: "CI", name: "Côte d'Ivoire",  lat:  7.54, lng:  -5.55 },
    { id: "gh", code: "GH", name: "Ghana",          lat:  7.95, lng:  -1.02 },
    { id: "cm", code: "CM", name: "Cameroon",       lat:  7.37, lng:  12.35 },
    { id: "ug", code: "UG", name: "Uganda",         lat:  1.37, lng:  32.29 },
    { id: "ke", code: "KE", name: "Kenya",          lat: -0.02, lng:  37.91 },
    { id: "tz", code: "TZ", name: "Tanzania",       lat: -6.37, lng:  34.89 },
    { id: "bw", code: "BW", name: "Botswana",       lat: -22.33, lng: 24.68 },
  ];

  // Initialize the map once
  useEffectAM(() => {
    if (!containerRef.current || mapRef.current || !window.L) return;

    const map = L.map(containerRef.current, {
      center: [3, 17],
      zoom: 3,
      minZoom: 2,
      maxZoom: 6,
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: true,
      attributionControl: true,
    });

    // CartoDB Positron — clean light grey tiles, no API key required.
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · © <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);

    // Add a country labels layer on top so capitals/labels show
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);

    // Tight bounds so panning doesn't wander
    map.setMaxBounds([[-40, -30], [40, 60]]);

    markerLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerLayerRef.current = null;
    };
  }, []);

  // Draw / redraw markers when `active` changes
  useEffectAM(() => {
    if (!markerLayerRef.current) return;
    markerLayerRef.current.clearLayers();

    // Read brand colors from CSS so the markers adapt to the active palette.
    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--accent").trim() || "#f06a25";
    const accentDeep = css.getPropertyValue("--accent-deep").trim() || "#c8541c";
    const ink = css.getPropertyValue("--ink").trim() || "#0d1d4a";

    markets.forEach(m => {
      const isActive = m.id === active;
      // Outer pulse ring for active marker
      if (isActive) {
        L.circleMarker([m.lat, m.lng], {
          radius: 16,
          color: "transparent",
          fillColor: accent,
          fillOpacity: 0.18,
          interactive: false,
        }).addTo(markerLayerRef.current);
      }
      // Main marker
      L.circleMarker([m.lat, m.lng], {
        radius: isActive ? 8 : 5,
        color: isActive ? ink : "transparent",
        weight: isActive ? 2 : 0,
        fillColor: isActive ? accentDeep : accent,
        fillOpacity: 1,
      })
        .addTo(markerLayerRef.current)
        .bindTooltip(m.name, {
          direction: "top",
          offset: [0, -6],
          className: "africa-tip",
        })
        .on("click", () => {
          setActive(m.id);
          onPick && onPick(m.id);
        });
    });
  }, [active]);

  // Allow external prop to drive selection
  useEffectAM(() => {
    if (activeProp && activeProp !== active) setActive(activeProp);
  }, [activeProp]);

  const activeMarket = markets.find(m => m.id === active);

  return (
    <div className="africa-wrap" style={{ aspectRatio: "100 / 110", position: "relative", overflow: "hidden" }}>
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          background: "var(--bg-deep)",
        }}
      />

      {/* Bottom-left overlay: list of all countries we serve */}
      <div className="africa-legend" style={{
        position: "absolute",
        left: 12,
        bottom: 12,
        background: "rgba(251, 243, 224, 0.94)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        border: "1px solid var(--rule)",
        borderRadius: 8,
        padding: "10px 12px",
        maxWidth: 220,
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        color: "var(--ink-soft)",
        zIndex: 400,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, opacity: 0.7 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)" }}></span>
          <span>{tr.map.legend}</span>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3px 10px",
        }}>
          {markets.map(m => (
            <button
              key={m.id}
              onClick={() => { setActive(m.id); onPick && onPick(m.id); if (mapRef.current) mapRef.current.flyTo([m.lat, m.lng], 5, { duration: 0.8 }); }}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 10,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: m.id === active ? "var(--accent-deep)" : "inherit",
                fontWeight: m.id === active ? 600 : 400,
              }}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      {/* Top-right overlay: active country */}
      {activeMarket && (
        <div className="africa-focus" style={{
          position: "absolute",
          right: 12,
          top: 12,
          background: "var(--ink)",
          color: "#ffffff",
          borderRadius: 8,
          padding: "8px 12px",
          fontSize: 12,
          zIndex: 400,
          maxWidth: 200,
        }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, opacity: 0.6, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {tr.map.focus}
          </div>
          <div className="focus-name" style={{ fontFamily: "var(--font-display)", fontSize: 22, lineHeight: 1.1, marginTop: 2 }}>
            {activeMarket.name}
          </div>
        </div>
      )}

      <style>{`
        .africa-tip {
          background: var(--ink) !important;
          color: var(--cream) !important;
          border: none !important;
          font-family: var(--font-body) !important;
          font-size: 11px !important;
          padding: 4px 8px !important;
          box-shadow: 0 4px 10px rgba(29,18,69,0.18) !important;
        }
        .africa-tip::before {
          border-top-color: var(--ink) !important;
        }
        .leaflet-container {
          background: var(--bg-deep) !important;
          font-family: var(--font-body);
        }
        .leaflet-control-attribution {
          background: rgba(251, 243, 224, 0.6) !important;
          font-size: 9px !important;
          padding: 1px 6px !important;
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { AfricaMap });
