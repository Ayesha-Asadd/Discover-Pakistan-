import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import FadeUp from "../components/FadeUp";

type LocationType = {
  name: string;
  position: [number, number];
  description: string;
};

const locations: LocationType[] = [
  { name: "Lahore", position: [31.5204, 74.3587], description: "The cultural heart and historical crown of Pakistan." },
  { name: "Islamabad", position: [33.6844, 73.0479], description: "The structural administrative capital known for modernist planning." },
  { name: "Karachi", position: [24.8607, 67.0011], description: "A vast coastal mega-city and primary commercial trade epicentre." },
  { name: "Peshawar", position: [34.0151, 71.5249], description: "A storied historical gateway deeply rooted in Pashtun folklore." },
  { name: "Hunza", position: [36.3167, 74.65], description: "A magnificent valley oasis framed by Karakoram mountain walls." },
];

/* Minimal Premium Marker Setup */
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [22, 36],
  iconAnchor: [11, 36],
});

type FlyProps = { position: [number, number] };
const FlyToLocation = ({ position }: FlyProps) => {
  const map = useMap();
  map.flyTo(position, 7, { duration: 2.5, easeLinearity: 0.25 });
  return null;
};

const PakistanMap = () => {
  const [search, setSearch] = useState("");

  const searchedLocation = locations.find((loc) =>
    loc.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="bg-surface py-32 px-8 border-t border-soft">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
              Geographic Grid
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
              Interactive <span className="font-medium">Cartography</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-muted-color max-w-xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
              Locate primary structural domains, major urban networks, and legendary northern destinations.
            </p>
          </FadeUp>
        </div>

        {/* Minimal Search Field */}
        <div className="flex justify-center mb-12">
          <FadeUp delay={0.4}>
            <input
              type="text"
              placeholder="Search destination (e.g., Lahore, Hunza)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-[520px] px-6 py-4 rounded-full bg-surface-strong border border-soft outline-none focus:border-primary text-base-color text-sm font-light tracking-wide backdrop-blur-md placeholder:text-muted-color transition-all duration-300 shadow-inner"
            />
          </FadeUp>
        </div>

        {/* Premium Map Canvas Container */}
        <FadeUp delay={0.5}>
          <div className="overflow-hidden rounded-[2.5rem] border border-soft shadow-2xl relative bg-surface-strong">
            <MapContainer
              center={[30.3753, 69.3451]}
              zoom={5}
              scrollWheelZoom={false}
              className="h-[600px] w-full filter invert-[0.9] hue-rotate-[180deg] contrast-[0.95]"
            >
              {/* Premium Light/Minimal Map Style Grid Tiles */}
              <TileLayer
                attribution='&copy; CARTO & OpenStreetMap'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />

              {searchedLocation && <FlyToLocation position={searchedLocation.position} />}

              {/* Conditionally map out Marker Arrays */}
              {!search &&
                locations.map((loc, idx) => (
                  <Marker key={idx} position={loc.position} icon={customIcon}>
                    <Popup>
                      <div className="p-2 font-sans">
                        <h4 className="font-medium text-base-color text-sm mb-1">{loc.name}</h4>
                        <p className="text-muted-color text-xs font-light leading-relaxed">{loc.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}

              {search && searchedLocation && (
                <Marker position={searchedLocation.position} icon={customIcon}>
                  <Popup>
                    <div className="p-2 font-sans">
                      <h4 className="font-medium text-base-color text-sm mb-1">{searchedLocation.name}</h4>
                      <p className="text-muted-color text-xs font-light leading-relaxed">{searchedLocation.description}</p>
                    </div>
                  </Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
        </FadeUp>

      </div>
    </section>
  );
};

export default PakistanMap;