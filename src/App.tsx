"use client";
import Header from "./components/header.tsx";
import Footer from "./components/footer.tsx";
import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  AlertTriangle,
  Users,
  Activity,
  Home,
  Truck,
  Package,
  ChevronRight,
  Bell,
  Navigation,
} from "lucide-react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Polygon,
  Circle,
  DirectionsRenderer,
} from "@react-google-maps/api";



/* ---------------------------------- TYPES ---------------------------------- */


interface BarangayData {
  name: string;
  population: number;
  level: "High" | "Medium" | "Low";
  color: string;
}


interface EvacuationCenter {
  id: string;
  name: string;
  position: { lat: number; lng: number };
  capacity: number;
  currentOccupancy: number;
  status: "active" | "full" | "standby";
}


interface HotspotArea {
  id: string;
  name: string;
  paths: { lat: number; lng: number }[];
  center: { lat: number; lng: number };
  radiusMeters?: number;
  level: "critical" | "high" | "moderate";
  description: string;
}


interface Building {
  id: string;
  name: string;
  position: { lat: number; lng: number };
  population: number;
}


/* ---------------------------------- DATA ---------------------------------- */


const barangayData: BarangayData[] = [
  { name: "Fort Bonifacio", population: 15000, level: "High", color: "#ef4444" },
  { name: "Central Signal Village", population: 11234, level: "Medium", color: "#f59e0b" },
  { name: "Lower Bicutan", population: 9800, level: "Medium", color: "#f59e0b" },
  { name: "Upper Bicutan", population: 7200, level: "Low", color: "#10b981" },
  { name: "Ususan", population: 5400, level: "Low", color: "#10b981" },
];


const evacuationCenters: EvacuationCenter[] = [
  {
    id: "1",
    name: "Taguig Sports Complex",
    position: { lat: 14.5535, lng: 121.0221 },
    capacity: 500,
    currentOccupancy: 150,
    status: "active",
  },
  {
    id: "2",
    name: "Barangay Ususan Covered Court",
    position: { lat: 14.5561, lng: 121.0312 },
    capacity: 300,
    currentOccupancy: 90,
    status: "active",
  },
  {
    id: "3",
    name: "Taguig City Elementary School",
    position: { lat: 14.5568, lng: 121.0283 },
    capacity: 400,
    currentOccupancy: 380,
    status: "active",
  },
  {
    id: "4",
    name: "BGC Activity Center",
    position: { lat: 14.5519, lng: 121.0260 },
    capacity: 800,
    currentOccupancy: 200,
    status: "active",
  },
];


const hotspotAreas: HotspotArea[] = [
  {
    id: "1",
    name: "Downtown Taguig",
    level: "critical",
    description: "High population density area with vulnerable infrastructure",
    center: { lat: 14.554, lng: 121.023 },
    radiusMeters: 100,
    paths: [
      { lat: 14.553, lng: 121.021 },
      { lat: 14.555, lng: 121.021 },
      { lat: 14.555, lng: 121.026 },
      { lat: 14.553, lng: 121.026 },
    ],
  },
  {
    id: "2",
    name: "BGC District",
    level: "high",
    description: "Commercial area with high daytime population",
    center: { lat: 14.5538, lng: 121.0305 },
    radiusMeters: 120,
    paths: [
      { lat: 14.551, lng: 121.030 },
      { lat: 14.555, lng: 121.030 },
      { lat: 14.555, lng: 121.035 },
      { lat: 14.551, lng: 121.035 },
    ],
  },
  {
    id: "3",
    name: "Old Residential Zone",
    level: "moderate",
    description: "Aging infrastructure with elderly population",
    center: { lat: 14.557, lng: 121.0225 },
    radiusMeters: 90,
    paths: [
      { lat: 14.556, lng: 121.020 },
      { lat: 14.559, lng: 121.020 },
      { lat: 14.559, lng: 121.025 },
      { lat: 14.556, lng: 121.025 },
    ],
  },
];


const buildings = [
  { id: "1", name: "Residential Complex A", position: { lat: 14.5542, lng: 121.0231 }, population: 450 },
  { id: "2", name: "Office Tower B", position: { lat: 14.5555, lng: 121.0284 }, population: 800 },
  { id: "3", name: "Shopping Center C", position: { lat: 14.5531, lng: 121.025 }, population: 350 },
];


const mapCenter = { lat: 14.5547, lng: 121.0244 };


const getHotspotColor = (level: HotspotArea["level"]) => {
  switch (level) {
    case "critical":
      return { fillColor: "#ef4444", strokeColor: "#dc2626", fillOpacity: 0.25, strokeOpacity: 0.9 };
    case "high":
      return { fillColor: "#f97316", strokeColor: "#ea580c", fillOpacity: 0.2, strokeOpacity: 0.8 };
    case "moderate":
      return { fillColor: "#eab308", strokeColor: "#ca8a04", fillOpacity: 0.15, strokeOpacity: 0.7 };
    default:
      return { fillColor: "#6b7280", strokeColor: "#4b5563", fillOpacity: 0.12, strokeOpacity: 0.6 };
  }
};


/* ---------------------------- COMPONENT ---------------------------- */


export default function App() {
  const [alertVisible, setAlertVisible] = useState(true);
  const [activeFilter, setActiveFilter] = useState<"all" | "hotspot" | "center" | "none">("all");


  const [mapInstance, setMapInstance] = useState<any>(null);
  const [directions, setDirections] = useState<any>(null);
  const [showRoutes, setShowRoutes] = useState(false);


  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [selectedCenter, setSelectedCenter] = useState<EvacuationCenter | null>(null);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotArea | null>(null);


  const [time, setTime] = useState(new Date());
  const [showEvacPicker, setShowEvacPicker] = useState(false);


  /* ✅ NEW: BARANGAY POPUP STATE */
  const [selectedBarangay, setSelectedBarangay] = useState<BarangayData | null>(null);


  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);


  const onMapLoad = useCallback((m: any) => setMapInstance(m), []);


  /* ------------------ ROUTE LOGIC ------------------ */


  const calculateRoute = useCallback((b: Building, c: EvacuationCenter) => {
    if (typeof window === "undefined") return;
    const google = (window as any).google;
    const service = new google.maps.DirectionsService();


    service.route(
      {
        origin: b.position,
        destination: c.position,
        travelMode: google.maps.TravelMode.WALKING,
      },
      (result: any, status: any) => {
        if (status === "OK") setDirections(result);
      }
    );
  }, []);


  const findNearestCenter = (b: Building) => {
    let nearest = evacuationCenters[0];
    let min = Infinity;
    evacuationCenters.forEach((c) => {
      const d = Math.hypot(c.position.lat - b.position.lat, c.position.lng - b.position.lng);
      if (d < min) {
        min = d;
        nearest = c;
      }
    });
    return nearest;
  };


  const showEvacRoute = (b: Building) => {
    const center = findNearestCenter(b);
    setSelectedBuilding(b);
    setSelectedCenter(center);
    calculateRoute(b, center);
    setShowRoutes(true);
    if (mapInstance) mapInstance.panTo(b.position);
  };


  const totalPopulation = barangayData.reduce((a, b) => a + b.population, 0);


  /* ------------------ UI ACTIONS ------------------ */


  const toggleHotspots = () => {
    setSelectedHotspot(null);
    setDirections(null);
    setShowRoutes(false);
    setActiveFilter((p) => (p === "hotspot" ? "all" : "hotspot"));
  };


  const toggleCenters = () => {
    setSelectedHotspot(null);
    setDirections(null);
    setShowRoutes(false);
    setActiveFilter((prev) => (prev === "center" ? "all" : "center"));
  };




  const openEvacPicker = () => setShowEvacPicker(true);


  /* ------------------ RETURN ------------------ */


  return (
    <div className="fixed inset-0 bg-[#7998ca] overflow-hidden flex flex-col">
     
      {/* HEADER */}
      <Header />


      {/* ALERT BAR */}
      {alertVisible && (
        <div className="w-full px-6 mt-2">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="h-[60px] bg-[#5c89c6] text-white rounded-lg shadow-md w-full flex items-center px-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <AlertTriangle size={18} />
              </div>
              <div>
                <div className="font-medium">Emergency Alert: Earthquake Detected</div>
                <div className="text-xs opacity-90">Magnitude 5.2 detected at 14:23 PM</div>
              </div>
            </div>


            <button onClick={() => setAlertVisible(false)} className="ml-auto p-2">
              <X size={18} />
            </button>
          </motion.div>
        </div>
      )}


      {/* MAIN CONTENT */}
      <div className="flex-1 px-6 py-4 overflow-hidden">
        <main className="h-full bg-white/95 rounded-lg shadow-lg w-full p-4 overflow-hidden">
          <div className="h-full grid grid-cols-[330px_1fr_330px] gap-6 overflow-hidden">


            {/* LEFT SIDEBAR */}
            <aside className="bg-[#f0f3fa] rounded-lg shadow-sm p-4 overflow-auto">
             
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-[#638ecb] text-white flex items-center justify-center">
                  <Users size={18} />
                </div>
                <div className="text-[#395886] font-semibold text-sm">Population per Barangay</div>
              </div>


              <div className="space-y-3">
                {barangayData.map((b) => (
                  <div
                    key={b.name}


                    // ✅ NEW CLICK HANDLER
                    onClick={() => setSelectedBarangay(b)}


                    className="bg-white p-3 rounded-md border-l-4 shadow-sm cursor-pointer"
                    style={{ borderLeftColor: b.color }}
                  >
                    <div className="flex justify-between">
                      <div className="text-[#395886]">{b.name}</div>
                      <div className="text-white text-xs px-2 py-0.5 rounded-md" style={{ backgroundColor: b.color }}>
                        {b.level}
                      </div>
                    </div>
                    <div className="text-lg text-[#395886] font-semibold">{b.population.toLocaleString()}</div>
                  </div>
                ))}
              </div>


              <div className="pt-4 mt-4 border-t border-neutral-300">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Total Population</span>
                  <span className="text-[#638ecb] font-semibold">{totalPopulation.toLocaleString()}</span>
                </div>
              </div>


            </aside>


            {/* MAP */}
            <section className="overflow-hidden">
              <div className="h-full flex flex-col overflow-hidden">


                <div className="flex justify-between mb-3 items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-white px-3 py-2 rounded-md shadow-sm">
                      <div className="text-xs text-neutral-500">Critical Alert</div>
                      <div className="text-sm font-semibold text-[#17334d]">Population density exceeds safety threshold</div>
                    </div>
                    <div className="text-xs text-neutral-500">Immediate action required</div>
                  </div>
                  <button className="px-3 py-2 bg-[#1f6fbe] text-white rounded-md">View Details</button>
                </div>


                <div className="relative bg-white rounded-md shadow-md overflow-hidden flex-1" style={{ height: alertVisible ? "calc(100vh - 190px)" : "calc(100vh - 130px)" }}>


                  <LoadScript googleMapsApiKey="AIzaSyBS-G1QC596VzXeM_66cmK7qbZBPwd76v8">
                    <GoogleMap
                      key={activeFilter}
                      onLoad={onMapLoad}
                      center={mapCenter}
                      zoom={14}
                      mapContainerStyle={{ width: "100%", height: "100%" }}
                    >
                      {/* HOTSPOT MODE */}
                      {activeFilter === "hotspot" && (
                        <>
                          {hotspotAreas.map((hot) => (
                            <Circle
                              key={hot.id}
                              center={hot.center}
                              radius={hot.radiusMeters ?? 100}
                              options={{
                                clickable: true,
                                ...getHotspotColor(hot.level),
                                strokeWeight: 2,
                              }}
                              onClick={() => setSelectedHotspot(hot)}
                            />
                          ))}


                          {selectedHotspot && (
                            <Polygon
                              paths={selectedHotspot.paths}
                              options={{
                                fillOpacity: 0,
                                strokeColor: getHotspotColor(selectedHotspot.level).strokeColor,
                                strokeWeight: 3,
                              }}
                            />
                          )}
                        </>
                      )}


                      {/* CENTER MODE */}
                      {activeFilter === "center" && (
                        <>
                          {evacuationCenters.map((ec) => (
                            <Marker
                              key={ec.id}
                              position={ec.position}
                              onClick={() => mapInstance?.panTo(ec.position)}
                            />
                          ))}
                        </>
                      )}


                      {/* ALL MODE */}
                      {activeFilter === "all" && (
                        <>
                          {buildings.map((b) => (
                            <Marker
                              key={b.id}
                              position={b.position}
                              label={{ text: "🏢", fontSize: "18px" }}
                              onClick={() => showEvacRoute(b)}
                            />
                          ))}


                          {evacuationCenters.map((ec) => (
                            <Marker key={ec.id} position={ec.position} />
                          ))}
                        </>
                      )}


                      {/* ROUTES */}
                      {showRoutes && directions && activeFilter !== "hotspot" && (
                        <DirectionsRenderer
                          directions={directions}
                          options={{
                            polylineOptions: {
                              strokeColor: "#10b981",
                              strokeWeight: 5,
                            },
                          }}
                        />
                      )}


                    </GoogleMap>
                  </LoadScript>


                  {/* MAP OVERLAYS */}
                  <div className="absolute top-1 left-50 bg-white rounded-md p-2 text-xs shadow-md">
                    <div className="text-neutral-500">Epicenter Location</div>
                    <div className="font-semibold text-[#17334d]">14.5547°N, 121.0244°E</div>
                  </div>


                  <div className="absolute bottom-4 left-4 bg-white rounded-md p-2 text-xs w-40 shadow-md text-black">
                    <div className="flex gap-2 mb-1">
                      <div className="w-3 h-3 bg-red-500 rounded-sm" />
                      Critical Hotspot
                    </div>
                    <div className="flex gap-2 mb-1">
                      <div className="w-3 h-3 bg-orange-500 rounded-sm" />
                      High Risk Area
                    </div>
                    <div className="flex gap-2">
                      <span className="text-sm">🏥</span> Evac Centers
                    </div>
                  </div>


                  {/* RIGHT BUTTONS */}
                  <div className="absolute right-4 top-14 flex flex-col gap-3">
                    <button
                      onClick={toggleHotspots}
                      className={`px-3 py-2 rounded-md shadow-sm flex gap-2 items-center ${
                        activeFilter === "hotspot" ? "bg-red-500 text-white" : "bg-neutral-700 text-white/90"
                      }`}
                    >
                      <AlertTriangle size={16} /> Hotspots
                    </button>


                    <button onClick={openEvacPicker} className="px-3 py-2 rounded-md shadow-sm flex gap-2 items-center bg-green-600 text-white">
                      <Navigation size={16} /> Evac Route
                    </button>


                    <button
                      onClick={toggleCenters}
                      className={`px-3 py-2 rounded-md shadow-sm flex gap-2 items-center ${
                        activeFilter === "center" ? "bg-[#638ecb] text-white" : "bg-[#638ecb]/80 text-white"
                      }`}
                    >
                      <Home size={16} /> Evac Centers
                    </button>
                  </div>


                  {/* EVAC PICKER MODAL */}
                  <AnimatePresence>
                    {showEvacPicker && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center"
                        onClick={() => setShowEvacPicker(false)}
                      >
                        <motion.div
                          initial={{ y: 8, scale: 0.98 }}
                          animate={{ y: 0, scale: 1 }}
                          exit={{ y: 8, scale: 0.98 }}
                          className="bg-white rounded-lg p-4 w-[360px] max-w-full shadow-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="text-lg font-semibold text-[#395886] mb-3">Choose Building</div>
                          <div className="space-y-2">
                            {buildings.map((b) => (
                              <button
                              key={b.id}
                              onClick={() => showEvacRoute(b)}
                              className="w-full text-left px-3 py-2 rounded-md bg-neutral-100 hover:bg-neutral-200"
                            >                            
                                <div className="flex justify-between">
                                  <div className="text-sm text-neutral-700">{b.name}</div>
                                  <div className="text-xs text-neutral-600">Pop: {b.population}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>


                  {/* HOTSPOT MODAL */}
                  <AnimatePresence>
                    {activeFilter === "hotspot" && selectedHotspot && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
                        onClick={() => setSelectedHotspot(null)}
                      >
                        <motion.div
                          initial={{ y: 10, scale: 0.98 }}
                          animate={{ y: 0, scale: 1 }}
                          exit={{ y: 10, scale: 0.98 }}
                          className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex justify-between items-start mb-4">
                            <h3 className="text-2xl text-[#395886]">{selectedHotspot.name}</h3>
                            <button onClick={() => setSelectedHotspot(null)} className="text-neutral-500 hover:text-neutral-700">
                              <X className="w-6 h-6" />
                            </button>
                          </div>


                          <div className="space-y-3">
                            <div className="text-sm text-neutral-600">Level</div>
                            <div className="text-lg font-semibold text-[#395886]">{selectedHotspot.level.toUpperCase()}</div>


                            <div className="text-sm text-neutral-600">Description</div>
                            <div className="text-neutral-700">{selectedHotspot.description}</div>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>


                </div>
              </div>
            </section>


            {/* RIGHT SIDEBAR */}
            <aside className="flex flex-col gap-4 overflow-hidden">
             
              <div className="flex-1 bg-[#f0f3fa] rounded-lg shadow-sm p-4 overflow-auto">


                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-neutral-500 text-white flex items-center justify-center">
                    <Activity size={18} />
                  </div>
                  <div className="text-[#395886] font-semibold">Risk Assessment</div>
                </div>


                <div className="bg-white rounded-md p-3 shadow-sm mb-4">
                  <div className="text-xs text-neutral-600 mb-1">Overall Risk Level</div>
                  <div className="h-3 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: "75%" }} />
                  </div>
                  <div className="text-xs text-right mt-1 font-semibold text-[#395886]">HIGH</div>
                </div>


                {[
                  { label: "Seismic Activity", value: "Critical", desc: "Magnitude 5.2 detected" },
                  { label: "Population Density", value: "High", desc: "Exceeds safe threshold" },
                  { label: "Weather Conditions", value: "Moderate", desc: "Heavy rainfall expected" },
                  { label: "Infrastructure", value: "Stable", desc: "All systems operational" },
                ].map((i) => (
                  <div key={i.label} className="bg-white rounded-md p-3 shadow-sm mb-2">
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-[#395886]">{i.label}</div>
                      <div className="text-xs px-2 py-0.5 rounded-md bg-neutral-100 text-[#395886]">{i.value}</div>
                    </div>
                    <div className="text-xs text-neutral-600 mt-1">{i.desc}</div>
                  </div>
                ))}


              </div>


              <div className="bg-[#f0f3fa] rounded-lg shadow-sm p-4 overflow-auto">
                <div className="text-[#395886] font-semibold mb-4">Emergency Resources</div>


                {[
                  { icon: Home, label: "Evacuation Centers", value: "12" },
                  { icon: Truck, label: "Response Teams", value: "8 Active" },
                  { icon: Package, label: "Medical Supplies", value: "85%" },
                ].map((r) => (
                  <div key={r.label} className="bg-white rounded-md p-3 shadow-sm mb-2 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-[#638ecb] text-white flex items-center justify-center">
                      <r.icon size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-neutral-600">{r.label}</div>
                      <div className="text-[#395886] font-semibold">{r.value}</div>
                    </div>
                    <ChevronRight size={16} className="text-neutral-400" />
                  </div>
                ))}
              </div>


            </aside>
          </div>
        </main>
      </div>


      {/* FOOTER */}
      <Footer />


      {/* ------------------------------------------------------------------ */}
      {/* ✅ BARANGAY POPUP — EXACT SAME AS YOUR OLD WORKING VERSION */}
      {/* ------------------------------------------------------------------ */}


      <AnimatePresence>
        {selectedBarangay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
            onClick={() => setSelectedBarangay(null)}
          >
            <motion.div
              initial={{ y: 10, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 10, scale: 0.98 }}
              className="bg-white rounded-lg p-6 max-w-lg w-full mx-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl text-[#395886]">{selectedBarangay.name}</h3>
                <button onClick={() => setSelectedBarangay(null)} className="text-neutral-500 hover:text-neutral-700">
                  <X className="w-6 h-6" />
                </button>
              </div>


              <div className="space-y-4">
                <div>
                  <div className="text-sm text-neutral-600">Population</div>
                  <div className="text-3xl text-[#638ecb] font-semibold">
                    {selectedBarangay.population.toLocaleString()}
                  </div>
                </div>


                <div>
                  <div className="text-sm text-neutral-600">Risk Level</div>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm ${
                      selectedBarangay.level === "High"
                        ? "bg-red-100 text-red-700"
                        : selectedBarangay.level === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {selectedBarangay.level}
                  </div>
                </div>


                <div className="pt-4 border-t">
                  <div className="text-sm text-neutral-600 mb-2">Status</div>
                  <div className="text-neutral-700">
                    All residents have been notified. Emergency protocols are active.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


    </div>
  );
}



