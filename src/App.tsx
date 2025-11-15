import svgPaths from "./imports/svg-u5bjhdfas8";
import imgImg from "figma:asset/60902ca1cacf157d6ef1d32e8b80cc68abf287d6.png";
import imgImg1 from "figma:asset/26d9a1ae9eff979680289ec5ae4e9d7d17c5836d.png";
import imgImg2 from "figma:asset/10f9bd974c82aa3b484d09816b5f428fe1e2867e.png";
import imgChannels4ProfileRemovebgPreview1 from "figma:asset/0f909d2fcf50dc4ec5770274636f787413d5b5fa.png";
import {
  AlertTriangle,
  Bell,
  Video,
  Gauge,
  Activity,
} from "lucide-react";

export default function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#5677a6] flex flex-col">
      {/* Header */}
      <header className="bg-[rgba(255,255,255,0.95)] shadow-lg mx-6 mt-4 rounded-lg px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <img
            src={imgChannels4ProfileRemovebgPreview1}
            alt="Logo"
            className="h-14 w-14"
          />
          <div>
            <h1 className="text-[#395886] text-xl">
              Disaster Management System
            </h1>
            <p className="text-neutral-600 text-sm">
              Real-time Monitoring & Response
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-[#638ecb] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#5677a6] transition-colors">
            <Bell className="h-4 w-4" />
            Alerts
          </button>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full border-2 border-[#638ecb] bg-white overflow-hidden">
              <img
                src={imgChannels4ProfileRemovebgPreview1}
                alt="User"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-[#395886]">Admin User</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto px-6 py-4">
        <div className="h-full flex flex-col gap-4">
          {/* Evacuation Alert */}
          <div className="bg-gradient-to-r from-[#ffedd5] to-[#fff7ed] border-l-4 border-orange-400 rounded-2xl p-6 shadow-lg shrink-0">
            <div className="flex items-start gap-4">
              <div className="bg-orange-400 rounded-full p-3">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-orange-900 text-lg mb-1">
                  Evacuation Capacity Alert
                </h2>
                <p className="text-orange-800 text-sm mb-3">
                  Projected evacuees (12,450) exceed total
                  citywide capacity (10,800). Evacuation
                  planning requires immediate review.
                </p>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg text-sm hover:bg-orange-600 transition-colors">
                  View Evacuation Dashboard
                </button>
              </div>
            </div>
          </div>

          {/* PHIVOLCS Feed */}
          <div className="bg-white rounded-2xl shadow-lg p-6 shrink-0">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-[#5677A6]" />
                <h2 className="text-gray-800 text-lg">
                  PHIVOLCS Real-Time Feed
                </h2>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs flex items-center gap-1">
                <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                Live Aftershock Monitoring
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="border border-blue-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-600 text-sm">
                    Latest Event
                  </span>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs">
                    M 3.2
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  15km SE of Mandaluyong
                </p>
                <p className="text-gray-500 text-xs">
                  2 minutes ago
                </p>
              </div>
              <div className="border border-yellow-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-600 text-sm">
                    Aftershock
                  </span>
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs">
                    M 2.8
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  12km E of Mandaluyong
                </p>
                <p className="text-gray-500 text-xs">
                  18 minutes ago
                </p>
              </div>
              <div className="border border-red-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-600 text-sm">
                    Main Event
                  </span>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs">
                    M 5.8
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-2">
                  8km NW of Mandaluyong
                </p>
                <p className="text-gray-500 text-xs">
                  1 hour 24 minutes ago
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
            {/* Camera Monitoring */}
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <Video className="h-5 w-5 text-[#5677A6]" />
                <h2 className="text-gray-800 text-lg">
                  Camera-Based Structural Monitoring
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="border border-green-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 text-sm">
                      Online Cameras
                    </span>
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d={svgPaths.p124e9100}
                        fill="#22C55E"
                      />
                    </svg>
                  </div>
                  <p className="text-green-600 text-3xl">24</p>
                </div>
                <div className="border border-red-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 text-sm">
                      Offline Cameras
                    </span>
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d={svgPaths.p2b888700}
                        fill="#EF4444"
                      />
                    </svg>
                  </div>
                  <p className="text-red-600 text-3xl">3</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3">
                <div className="bg-gradient-to-r from-[#f0f9ff] to-[#eff6ff] border border-sky-100 rounded-xl p-4 flex gap-3">
                  <img
                    src={imgImg}
                    alt="Camera view"
                    className="w-24 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-gray-800">
                        Structural Integrity Viewpoints
                      </h3>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                        8 Online
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Monitoring building facades and structural
                      stress points
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-[#f0f9ff] to-[#eff6ff] border border-sky-100 rounded-xl p-4 flex gap-3">
                  <img
                    src={imgImg1}
                    alt="Bridge camera"
                    className="w-24 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-gray-800">
                        Bridge Cameras
                      </h3>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                        6 Online
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Real-time bridge stability and traffic
                      flow monitoring
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-[#f0f9ff] to-[#eff6ff] border border-sky-100 rounded-xl p-4 flex gap-3">
                  <img
                    src={imgImg2}
                    alt="Exit camera"
                    className="w-24 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-gray-800">
                        Building Exit Cameras
                      </h3>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                        10 Online
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Emergency exit accessibility and crowd
                      flow tracking
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Thermal & Sensors */}
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <Gauge className="h-5 w-5 text-[#5677A6]" />
                <h2 className="text-gray-800 text-lg">
                  Thermal & Structural Health Sensors
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="border border-purple-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 text-sm">
                      Thermal Sensors
                    </span>
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 13 20"
                    >
                      <path
                        d={svgPaths.p36d14680}
                        fill="#A855F7"
                      />
                    </svg>
                  </div>
                  <p className="text-purple-600 text-3xl">16</p>
                  <p className="text-gray-500 text-xs mt-1">
                    Active nodes
                  </p>
                </div>
                <div className="border border-teal-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 text-sm">
                      Accelerometers
                    </span>
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 25 20"
                    >
                      <path
                        d={svgPaths.p96f000}
                        fill="#14B8A6"
                      />
                    </svg>
                  </div>
                  <p className="text-teal-600 text-3xl">22</p>
                  <p className="text-gray-500 text-xs mt-1">
                    Vibration detectors
                  </p>
                </div>
              </div>

              <div className="border border-slate-100 rounded-xl p-4 mb-4 flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d={svgPaths.p1efa7f0}
                      fill="#5677A6"
                    />
                  </svg>
                  <h3 className="text-gray-800">
                    Real-Time Vibration Monitoring
                  </h3>
                </div>
                <div className="h-40 bg-slate-50 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-400 text-sm">
                    <Activity className="h-8 w-8 mx-auto mb-2" />
                    Sensor data visualization
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-gradient-to-r from-[#fffbeb] to-[#fff7ed] border border-amber-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700 text-sm">
                      Hotspot Detection
                    </span>
                    <span className="bg-amber-500 text-white px-2 py-1 rounded-full text-xs">
                      2 Alerts
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs">
                    Elevated thermal readings detected in
                    structural zones 4A and 7B
                  </p>
                </div>
                <div className="bg-gradient-to-r from-[#eff6ff] to-[#f0f9ff] border border-blue-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700 text-sm">
                      Structural Stress Index
                    </span>
                    <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                      Normal
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs">
                    All accelerometer nodes reporting within
                    safe thresholds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}