import svgPaths from "../imports/svg-kp69bziji8";
import imgChannels4ProfileRemovebgPreview1 from "figma:asset/0f909d2fcf50dc4ec5770274636f787413d5b5fa.png";
import { imgGroup } from "../imports/svg-mk03g";
import Header from "../components/header.tsx";
import Footer from "../components/footer.tsx";

export default function evacuationCenter() {
  return (
    <div className="min-h-screen w-full bg-[#5a7baa] flex flex-col overflow-hidden">
      <Header />

      {/* Main Content */}
      <main className="flex-1 px-6 py-4 overflow-hidden">
        {/* City-wide Summary */}
        <div className="bg-gradient-to-r from-[#7db9e8] to-[#a7d3f2] rounded-2xl p-8 mb-6">
          <h2 className="text-white text-base mb-6">City-wide Summary</h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-[rgba(255,255,255,0.2)] rounded-xl p-6">
              <div className="flex items-start gap-4">
                <svg className="w-5 h-6 mt-1" fill="none" viewBox="0 0 18 24">
                  <path d={svgPaths.p16072e80} fill="white" />
                </svg>
                <div>
                  <p className="text-white text-sm mb-1">Total Capacity</p>
                  <p className="text-white text-lg">2,850</p>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.2)] rounded-xl p-6">
              <div className="flex items-start gap-4">
                <svg className="w-8 h-6 mt-1" fill="none" viewBox="0 0 30 24">
                  <path d={svgPaths.pba1a780} fill="white" />
                </svg>
                <div>
                  <p className="text-white text-sm mb-1">Potential Evacuees</p>
                  <p className="text-white text-2xl">3,120</p>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(255,255,255,0.2)] rounded-xl p-6">
              <div className="flex items-start gap-4">
                <svg className="w-7 h-6 mt-1" fill="none" viewBox="0 0 27 24">
                  <path d={svgPaths.p1d488700} fill="white" />
                </svg>
                <div>
                  <p className="text-white text-sm mb-1">Utilization</p>
                  <p className="text-white text-2xl">109%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        <div className="bg-[#fde8e8] border border-red-200 rounded-xl p-5 mb-6 flex items-center gap-4">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1fd4bac0} fill="#EF4444" />
          </svg>
          <p className="text-red-700">City-wide capacity shortfall detected. Additional shelters needed.</p>
        </div>

        {/* Evacuation Centers */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-gray-800 text-lg">Evacuation Centers</h2>
              <span className="bg-[#a7d3f2] text-[#4a6fa5] text-sm px-4 py-1 rounded-full">12 Centers</span>
            </div>
            <div className="flex items-center gap-4">
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>Sort by Distance</option>
              </select>
              <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>All Safety Levels</option>
              </select>
              <button className="bg-[#7db9e8] text-white px-6 py-2 rounded-lg flex items-center gap-2 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.pae62080} fill="white" />
                </svg>
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Center Cards Grid */}
        <div className="grid grid-cols-3 gap-4">
          {/* Card 1 - Barangay Hall */}
          <div className="bg-white rounded-xl shadow-sm border border-red-200 p-4 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-gray-800 text-lg mb-0.5">Baranggay Hall Complex</h3>
                <p className="text-gray-500 text-sm">0.8 km away</p>
              </div>
              <span className="bg-red-100 text-red-700 text-xs px-2.5 py-1 rounded-full whitespace-nowrap">Needs Improvement</span>
            </div>
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Safety Level</span>
                <span className="bg-[#fff4d6] text-yellow-700 px-2.5 py-0.5 rounded-lg text-xs">Moderate</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Capacity</span>
                <span className="text-gray-800">380/500</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Space Left</span>
                <span className="text-red-600">120 people</span>
              </div>
            </div>
            <div className="bg-gray-200 h-2 rounded-full overflow-hidden mb-3">
              <div className="bg-red-400 h-full" style={{ width: '76%' }}></div>
            </div>
            <button className="bg-[#7db9e8] text-white py-2 rounded-lg flex items-center justify-center gap-2 mt-auto">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p220fba00} fill="white" />
              </svg>
              Get Directions
            </button>
          </div>

          {/* Card 2 - Central Elementary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-gray-800 text-lg mb-0.5">Central Elementary School</h3>
                <p className="text-gray-500 text-sm">1.2 km away</p>
              </div>
              <span className="bg-[#dff6e0] text-green-700 text-xs px-2.5 py-1 rounded-full">High</span>
            </div>
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Safety Level</span>
                <span className="bg-[#dff6e0] text-green-700 px-2.5 py-0.5 rounded-lg text-xs">High</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Capacity</span>
                <span className="text-gray-800">250/400</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Space Left</span>
                <span className="text-green-600">280 people</span>
              </div>
            </div>
            <div className="bg-gray-200 h-2 rounded-full overflow-hidden mb-3">
              <div className="bg-green-400 h-full" style={{ width: '62.5%' }}></div>
            </div>
            <button className="bg-[#7db9e8] text-white py-2 rounded-lg flex items-center justify-center gap-2 mt-auto">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p220fba00} fill="white" />
              </svg>
              Get Directions
            </button>
          </div>

          {/* Card 3 - Sports Complex */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-gray-800 text-lg mb-0.5">Sports Complex Arena</h3>
                <p className="text-gray-500 text-sm">2.1 km away</p>
              </div>
              <span className="bg-[#dff6e0] text-green-700 text-xs px-2.5 py-1 rounded-full">High</span>
            </div>
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Safety Level</span>
                <span className="bg-[#dff6e0] text-green-700 px-2.5 py-0.5 rounded-lg text-xs">High</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Capacity</span>
                <span className="text-gray-800">420/800</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Need</span>
                <span className="text-green-600">450 people</span>
              </div>
            </div>
            <div className="bg-gray-200 h-2 rounded-full overflow-hidden mb-3">
              <div className="bg-green-400 h-full" style={{ width: '56%' }}></div>
            </div>
            <button className="bg-[#7db9e8] text-white py-2 rounded-lg flex items-center justify-center gap-2 mt-auto">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p220fba00} fill="white" />
              </svg>
              Get Directions
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
