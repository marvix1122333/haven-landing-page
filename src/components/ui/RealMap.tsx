import { useEffect, useRef } from 'react'
import type { LatLngTuple, Map as LeafletMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'

const HAVEN_COORDS: LatLngTuple = [46.4886, 6.7535]

/**
 * Real street map of the Lavaux shore, using CARTO's dark basemap on top of
 * OpenStreetMap data. Leaflet keeps it interactive (drag, zoom, keyboard) while
 * the dark tiles sit naturally inside the navy band. Scroll-wheel zoom is off so
 * the page still scrolls normally over the map on desktop.
 *
 * Leaflet and its tiles are only downloaded once the panel nears the viewport.
 */
export function RealMap({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    let map: LeafletMap | undefined
    let cancelled = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        void import('leaflet').then(({ default: L }) => {
          if (cancelled || !ref.current) return

          map = L.map(ref.current, {
            center: HAVEN_COORDS,
            zoom: 14,
            zoomControl: false,
            scrollWheelZoom: false,
            attributionControl: false,
          })

          const pinIcon = L.divIcon({
            className: 'haven-map-pin',
            iconSize: [48, 60],
            iconAnchor: [24, 56],
            html: `
              <span class="haven-map-pin__halo" aria-hidden="true"></span>
              <svg viewBox="0 0 48 60" width="48" height="60" aria-hidden="true" focusable="false">
                <path d="M24 2C13.5 2 5 10.6 5 21.2 5 35 24 57 24 57s19-22 19-35.8C43 10.6 34.5 2 24 2Z" fill="#d4b252" stroke="#f1e2b4" stroke-width="1.1"/>
                <circle cx="24" cy="21" r="7.2" fill="#0a1724"/>
                <circle cx="24" cy="21" r="2.6" fill="#d4b252"/>
              </svg>
            `,
          })

          L.control.attribution({ position: 'bottomright', prefix: false }).addTo(map)
          L.control.zoom({ position: 'topright' }).addTo(map)

          // Real OpenStreetMap tiles; the tile pane is inverted in CSS to a
          // dark, navy-friendly basemap (labels stay light, water stays blue).
          L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
          }).addTo(map)

          L.marker(HAVEN_COORDS, {
            icon: pinIcon,
            alt: 'HAVEN at Cully, Lavaux',
            keyboard: false,
            riseOnHover: true,
          }).addTo(map)

          const resize = new ResizeObserver(() => map?.invalidateSize())
          resize.observe(ref.current)

          map.once('unload', () => resize.disconnect())
          map.whenReady(() => map?.invalidateSize())
        })
      },
      { rootMargin: '420px 0px' },
    )

    observer.observe(node)

    return () => {
      cancelled = true
      observer.disconnect()
      map?.remove()
      map = undefined
    }
  }, [])

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Interactive map of Lake Geneva and the Lavaux shore, centred on HAVEN at Cully"
      className={`haven-map isolate z-0 ${className}`}
    />
  )
}
