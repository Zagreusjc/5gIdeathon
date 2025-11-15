import { useState, useEffect } from "react";
import svgPaths from "./imports/svg-zb8h3n1dbg";
import imgChannels4ProfileRemovebgPreview1 from "figma:asset/0f909d2fcf50dc4ec5770274636f787413d5b5fa.png";
import imgImage5 from "figma:asset/acbf1e515335d0c2477b4688a37c6a8bc26a5625.png";
import { imgGroup } from "./imports/svg-2vpmp";
import { AlertCircle } from "lucide-react";

// ========================================
// DATA TYPES
// ========================================

interface BarangayData {
  id: number;
  name: string;
  currentPop: number;
  maxCapacity: number;
  occupancy: number;
  status: string;
  statusColor: string;
}

interface AtRiskBarangayData {
  id: number;
  name: string;
  predictedPop: number;
  riskScore: number;
  confidence: number;
  status: string;
  statusColor: string;
}

interface InsightData {
  text: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
}

// ========================================
// MOCK DATA SERVICE
// TODO: Replace this with your actual backend API calls
// ========================================

const mockDataService = {
  // TODO: Replace with actual API call
  getOverpopulatedBarangays: async (): Promise<BarangayData[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    return [
      {
        id: 1,
        name: "Barangay Golden State",
        currentPop: 155724,
        maxCapacity: 130000,
        occupancy: 119.79,
        status: "OVER CAPACITY",
        statusColor: "text-red-600"
      },
      {
        id: 2,
        name: "Barangay Lakers",
        currentPop: 25347,
        maxCapacity: 28000,
        occupancy: 90.52,
        status: "HIGH CAPACITY",
        statusColor: "text-[#ffbe0a]"
      },
      {
        id: 3,
        name: "Barangay Rockets",
        currentPop: 63422,
        maxCapacity: 85000,
        occupancy: 74.61,
        status: "MODERATE CAPACITY",
        statusColor: "text-[#2d1fec]"
      }
    ];
  },

  // TODO: Replace with actual API call
  getAtRiskBarangays: async (): Promise<AtRiskBarangayData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    return [
      {
        id: 1,
        name: "Barangay Golden State",
        predictedPop: 155724,
        riskScore: 82,
        confidence: 97,
        status: "PROVIDE SUPPORT",
        statusColor: "text-red-600"
      },
      {
        id: 2,
        name: "Barangay Lakers",
        predictedPop: 25347,
        riskScore: 75,
        confidence: 95,
        status: "CLOSE MONITORING",
        statusColor: "text-[#ffbe0a]"
      },
      {
        id: 3,
        name: "Barangay Rockets",
        predictedPop: 63422,
        riskScore: 72,
        confidence: 95,
        status: "MONITORING",
        statusColor: "text-[#2d1fec]"
      }
    ];
  },

  // TODO: Replace with actual API call
  getInsights: async (): Promise<InsightData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    return [
      { text: "Brgy. San Miguel shows a +22% population growth over the last 6 hours. Risk of overcrowding is elevated in central zones." },
      { text: "Brgy. Santo Niño remains above 90% of safe population capacity. Monitor evacuation readiness closely to prevent congestion." },
      { text: "Forecast indicates 3 new high-priority alerts in Brgy. Sta. Mesa within the next 12 hours, mainly due to sensor-detected congestion." },
      { text: "Based on predicted occupancy trends, Brgy. San Roque's primary evacuation center may reach 95% capacity by tomorrow morning." }
    ];
  },

  // TODO: Replace with actual API call
  sendChatMessage: async (message: string): Promise<string> => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    return "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc posuere augue nunc, eget placerat lorem vehicula bibendum. Donec ac gravida sem. Vestibulum dictum, dui id pretium molestie, nisl ante commodo enim, a sollicitudin lectus est ac lectus. Aenean pellentesque turpis bibendum elementum dictum. Fusce tincidant sem vitae eleifend vehicula.";
  }
};

// ========================================
// COMPONENTS
// ========================================

function LoadingPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-8 text-gray-400">
      <AlertCircle className="w-12 h-12 mb-2" />
      <p className="text-sm">{message}</p>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute contents left-[31px] top-[31px]">
      <div className="absolute bg-white h-[96px] left-[31px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[31px] w-[1376px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] leading-[normal] left-[137px] not-italic text-[#313131] text-[32px] text-nowrap top-[57px] whitespace-pre">Prediction and Risk Projections</p>
      <div className="absolute aspect-[500/500] left-[3.89%] right-[92.22%] top-[51px]">
        <img alt="Logo" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgChannels4ProfileRemovebgPreview1} />
      </div>
      <div className="absolute bg-[rgba(0,0,0,0)] h-[40px] left-[1116px] top-[59px] w-[252.828px]">
        <div className="absolute bg-[#638ecb] h-[40px] left-0 rounded-[8px] top-0 w-[100.297px] cursor-pointer hover:bg-[#5677a6] transition-colors">
          <div className="h-[16px] relative left-[21.39px] top-[7px] w-[14px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 16">
              <path d={svgPaths.p1868abf0} fill="white" />
            </svg>
          </div>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] leading-[normal] left-[65px] not-italic text-[16px] text-center text-white top-[11px] translate-x-[-50%] w-[46px]">Alerts</p>
        </div>
        <div className="absolute bg-[rgba(0,0,0,0)] h-[40px] left-[116.3px] top-0 w-[136.531px]">
          <div className="relative rounded-[9999px] shrink-0 size-[40px]">
            <div className="overflow-clip relative rounded-[inherit] size-[40px]">
              <div className="absolute contents inset-0">
                <div className="absolute inset-[6.3%_21.87%_-19.27%_10.98%] mask-intersect mask-luminance mask-no-clip mask-no-repeat mask-position-[-4.392px_-2.519px] mask-size-[40px_40px]" style={{ maskImage: `url('${imgGroup}')` }}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 46">
                    <path d={svgPaths.p159f2080} fill="white" />
                    <path clipRule="evenodd" d={svgPaths.p3f3af980} fill="black" fillRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border-2 border-[#638ecb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          </div>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[25px] leading-[24px] left-[52px] not-italic text-[#395886] text-[16px] top-[8px] w-[88px]">Admin User</p>
        </div>
      </div>
    </div>
  );
}

function OverpopulatedTable({ loading, data }: { loading: boolean; data: BarangayData[] | null }) {
  if (loading) {
    return (
      <div className="absolute contents left-[31px] top-[146px]">
        <div className="absolute bg-white h-[256px] left-[31px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[56px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Over-Populated Barangays</p>
        <div className="absolute left-[55px] top-[208px] w-[624px]">
          <LoadingPlaceholder className="h-[160px]" />
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="absolute contents left-[31px] top-[146px]">
        <div className="absolute bg-white h-[256px] left-[31px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[56px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Over-Populated Barangays</p>
        <div className="absolute left-[31px] top-[208px] w-[672px] h-[160px] flex items-center justify-center">
          <EmptyState message="No backend connected. Connect your data source to see barangay data." />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute contents left-[31px] top-[146px]">
      <div className="absolute bg-white h-[256px] left-[31px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[56px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Over-Populated Barangays</p>
      <div className="absolute bg-neutral-300 h-px left-[31px] top-[196px] w-[672px]" />
      
      {/* Table Header */}
      <div className="absolute bg-[#c1c6ff] h-[32px] left-[55px] rounded-[4px] top-[208px] w-[624px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] leading-[normal] left-[68px] not-italic size-[16px] text-[#313131] text-[12px] top-[216px]">#</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[128px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Barangay Name</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[268px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Current Pop</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[380px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Max Capacity</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[485px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Occupancy%</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[605px] not-italic text-[#313131] text-[12px] top-[216px] w-[48px]">Status</p>

      {/* Table Rows */}
      {data.map((item, index) => (
        <div key={item.id} className="absolute contents" style={{ top: `${246 + index * 57}px` }}>
          <p className="absolute font-['Inter:Regular',sans-serif] left-[68px] size-[16px] text-[#313131] text-[12px]" style={{ top: `${254 + index * 57}px` }}>{item.id}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[176px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${246 + index * 57}px` }}>{item.name}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[303px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${254 + index * 57}px` }}>{item.currentPop.toLocaleString()}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[412px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${254 + index * 57}px` }}>{item.maxCapacity.toLocaleString()}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[521px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${254 + index * 57}px` }}>{item.occupancy}%</p>
          <p className={`absolute font-['Inter:Bold',sans-serif] h-[16px] left-[624px] text-center text-[12px] translate-x-[-50%] w-[96px] ${item.statusColor}`} style={{ top: `${254 + index * 57}px` }}>{item.status}</p>
          {index < 2 && <div className="absolute bg-neutral-300 h-px left-[60px] w-[608px]" style={{ top: `${291 + index * 57}px` }} />}
        </div>
      ))}
    </div>
  );
}

function AtRiskTable({ loading, data }: { loading: boolean; data: AtRiskBarangayData[] | null }) {
  if (loading) {
    return (
      <div className="absolute contents left-[735px] top-[146px]">
        <div className="absolute bg-white h-[256px] left-[735px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[760px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Predicted At-Risk Barangays</p>
        <div className="absolute left-[759px] top-[208px] w-[624px]">
          <LoadingPlaceholder className="h-[160px]" />
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="absolute contents left-[735px] top-[146px]">
        <div className="absolute bg-white h-[256px] left-[735px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[760px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Predicted At-Risk Barangays</p>
        <div className="absolute left-[735px] top-[208px] w-[672px] h-[160px] flex items-center justify-center">
          <EmptyState message="No backend connected. Connect your data source to see predictions." />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute contents left-[735px] top-[146px]">
      <div className="absolute bg-white h-[256px] left-[735px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[146px] w-[672px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[760px] not-italic text-[#395886] text-[16px] top-[172px] w-[272px]">Top 3 Predicted At-Risk Barangays</p>
      <div className="absolute bg-neutral-300 h-px left-[735px] top-[196px] w-[672px]" />
      
      {/* Table Header */}
      <div className="absolute bg-[#c1c6ff] h-[32px] left-[759px] rounded-[4px] top-[208px] w-[624px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] leading-[normal] left-[772px] not-italic size-[16px] text-[#313131] text-[12px] top-[216px]">#</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[832px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Barangay Name</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[1010px] not-italic text-[#313131] text-[12px] text-center top-[216px] translate-x-[-50%] w-[120px]">Predicted Pop(24h)</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[1133px] not-italic text-[#313131] text-[12px] text-center top-[216px] translate-x-[-50%] w-[96px]">Risk Score</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[1189px] not-italic text-[#313131] text-[12px] top-[216px] w-[96px]">Confidence%</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[1309px] not-italic text-[#313131] text-[12px] top-[216px] w-[48px]">Status</p>

      {/* Table Rows */}
      {data.map((item, index) => (
        <div key={item.id} className="absolute contents" style={{ top: `${246 + index * 57}px` }}>
          <p className="absolute font-['Inter:Regular',sans-serif] left-[772px] size-[16px] text-[#313131] text-[12px]" style={{ top: `${254 + index * 57}px` }}>{item.id}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[880px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${246 + index * 57}px` }}>{item.name}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[1007px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${254 + index * 57}px` }}>{item.predictedPop.toLocaleString()}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[1129px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[24px]" style={{ top: `${254 + index * 57}px` }}>{item.riskScore}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] h-[16px] left-[1225px] text-[#313131] text-center text-[12px] translate-x-[-50%] w-[96px]" style={{ top: `${254 + index * 57}px` }}>{item.confidence}%</p>
          <p className={`absolute font-['Inter:Bold',sans-serif] h-[16px] left-[1328px] text-center text-[12px] translate-x-[-50%] w-[96px] ${item.statusColor}`} style={{ top: `${254 + index * 57}px` }}>{item.status}</p>
          {index < 2 && <div className="absolute bg-neutral-300 h-px left-[764px] w-[608px]" style={{ top: `${291 + index * 57}px` }} />}
        </div>
      ))}
    </div>
  );
}

function Statistics() {
  return (
    <div className="absolute contents left-[32px] top-[421px]">
      <div className="absolute bg-white h-[416px] left-[32px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[421px] w-[944px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[52px] not-italic text-[#395886] text-[16px] top-[444px] w-[553px]">HISTORICAL TREND GRAPH + ALERT FORECASTS</p>
      <div className="absolute bg-neutral-300 h-px left-[32px] top-[478px] w-[944px]" />
      
      {/* Barangay Selector */}
      <div className="absolute bg-white h-[28px] left-[99px] top-[495px] w-[224px] rounded-[4px] border border-[#b1b1b1] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.25)]">
        <div className="flex items-center h-full px-3">
          <p className="font-['Open_Sans:Regular',sans-serif] text-[10px] text-grey">Type or Select Barangay</p>
        </div>
      </div>
      
      {/* Time Range Selector - Left */}
      <div className="absolute left-[355px] top-[495px] flex">
        <div className="bg-[#395886] h-[28px] w-[28px] rounded-bl-[8px] rounded-tl-[8px] flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-white">24h</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] border-[0px_0px_0px_0.2px] border-black flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">1W</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] border-[0px_0px_0px_0.2px] border-black flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">1M</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] rounded-br-[8px] rounded-tr-[8px] flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">6M</p>
        </div>
      </div>

      {/* Graph placeholder */}
      <div className="absolute h-[256px] left-[72px] top-[539px] w-[864px]">
        <img alt="Chart placeholder" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      
      {/* Y-axis labels */}
      <div className="absolute flex h-[24px] items-center justify-center left-[110px] top-[571px] w-[176px] rotate-[270deg]">
        <p className="font-['Inter:Bold',sans-serif] text-[16px] text-[#313131]">POPULATION COUNT</p>
      </div>
      <div className="absolute flex h-[24px] items-center justify-center left-[517px] top-[531px] w-[238px] rotate-[270deg]">
        <p className="font-['Inter:Bold',sans-serif] text-[16px] text-[#313131]">FORECASTED NO. OF ALERTS</p>
      </div>
      
      {/* X-axis labels */}
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[282px] text-[#313131] text-[16px] top-[806px]">TIME</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[702px] text-[#313131] text-[16px] top-[806px]">TIME</p>

      {/* Time Range Selector - Right */}
      <div className="absolute left-[764px] top-[498px] flex">
        <div className="bg-[#395886] h-[28px] w-[28px] rounded-bl-[8px] rounded-tl-[8px] flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-white">24h</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] border-[0px_0px_0px_0.2px] border-black flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">1W</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] border-[0px_0px_0px_0.2px] border-black flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">1M</p>
        </div>
        <div className="bg-[#e6e6e6] h-[28px] w-[28px] rounded-br-[8px] rounded-tr-[8px] flex items-center justify-center">
          <p className="font-['Inter:Regular',sans-serif] text-[10px] text-[#313131]">6M</p>
        </div>
      </div>

      {/* Generate Insights Button */}
      <div className="absolute bg-[#638ecb] h-[24px] left-[831px] rounded-[4px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] top-[441px] w-[128px] cursor-pointer hover:bg-[#5677a6] transition-colors">
        <div className="absolute left-[100px] size-[16px] top-[4px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p7e35f80} fill="#EAEAEA" />
          </svg>
        </div>
        <p className="absolute font-['Inter:Bold',sans-serif] h-[16px] leading-[normal] left-[11px] not-italic text-[#eaeaea] text-[10px] top-[5px] w-[88px]">Generate Insights</p>
      </div>
    </div>
  );
}

function Insights({ loading, data }: { loading: boolean; data: InsightData[] | null }) {
  if (loading) {
    return (
      <div className="absolute contents left-[1007px] top-[421px]">
        <div className="absolute bg-white h-[416px] left-[1007px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[421px] w-[400px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[1027px] not-italic text-[#395886] text-[16px] top-[441px] w-[272px]">INSIGHTS (AUTO-GENERATED)</p>
        <div className="absolute bg-neutral-300 h-px left-[1007px] top-[475px] w-[400px]" />
        <div className="absolute left-[1031px] top-[492px] w-[352px] h-[320px]">
          <LoadingPlaceholder className="h-full" />
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="absolute contents left-[1007px] top-[421px]">
        <div className="absolute bg-white h-[416px] left-[1007px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[421px] w-[400px]" />
        <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[1027px] not-italic text-[#395886] text-[16px] top-[441px] w-[272px]">INSIGHTS (AUTO-GENERATED)</p>
        <div className="absolute bg-neutral-300 h-px left-[1007px] top-[475px] w-[400px]" />
        <div className="absolute left-[1007px] top-[492px] w-[400px] h-[320px] flex items-center justify-center">
          <EmptyState message="No backend connected. AI insights will appear here." />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute contents left-[1007px] top-[421px]">
      <div className="absolute bg-white h-[416px] left-[1007px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[421px] w-[400px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[1027px] not-italic text-[#395886] text-[16px] top-[441px] w-[272px]">INSIGHTS (AUTO-GENERATED)</p>
      <div className="absolute bg-neutral-300 h-px left-[1007px] top-[475px] w-[400px]" />
      <div className="absolute bg-[#f4f4f4] h-[320px] left-[1031px] rounded-[8px] top-[492px] w-[352px]" />
      <ul className="absolute block font-['Inter:Regular',sans-serif] h-[240px] leading-[0] left-[1044px] not-italic text-[#313131] text-[12px] top-[512px] w-[305px]">
        {data.map((insight, index) => (
          <li key={index} className="mb-0 ms-[18px]">
            <span className="leading-[normal]">
              {insight.text}
              <br />
              <br />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AskAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "user",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc posuere augue nunc."
    },
    {
      id: "2",
      role: "ai",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc posuere augue nunc, eget placerat lorem vehicula bibendum. Donec ac gravida sem. Vestibulum dictum, dui id pretium molestie, nisl ante commodo enim, a sollicitudin lectus est ac lectus. Aenean pellentesque turpis bibendum elementum dictum. Fusce tincidunt sem vitae eleifend vehicula. Cras porta posuere diam et iaculis. Fusce dignissim nisi erat, quis vulputate massa luctus ac. Suspendisse a vulputate eros. Vestibulum ut sodales odio."
    }
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || sending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setSending(true);

    try {
      // TODO: Replace with actual AI API call
      const aiResponse = await mockDataService.sendChatMessage(input);
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: aiResponse
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="absolute contents left-[32px] top-[871px]">
      <div className="absolute bg-white h-[416px] left-[32px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[871px] w-[944px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[24px] leading-[normal] left-[52px] not-italic text-[#395886] text-[16px] top-[893px] w-[553px]">ASK AI</p>
      <div className="absolute bg-neutral-300 h-px left-[32px] top-[927px] w-[944px]" />
      
      {/* Chat Messages */}
      <div className="absolute left-[122px] top-[956px] w-[800px] h-[220px] overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`mb-4 ${message.role === "user" ? "bg-[#f4f4f4]" : "bg-[#c1c6ff]"} rounded-[16px] p-4 relative`}>
            <div className="size-[32px] absolute left-[12px] top-[12px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <rect fill={message.role === "ai" ? "#DBFC71" : "white"} height="30" rx="15" width="30" x="1" y="1" />
                <rect height="30" rx="15" stroke="#1B1B1B" strokeWidth="2" width="30" x="1" y="1" />
                <path d={svgPaths.pfaa4c80} fill="#1B1B1B" />
              </svg>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-[12px] ml-[54px] leading-[24px] text-justify">
              {message.content}
            </p>
          </div>
        ))}
        {sending && (
          <div className="bg-[#c1c6ff] rounded-[16px] p-4 relative">
            <LoadingPlaceholder className="h-[20px] w-[100px]" />
          </div>
        )}
      </div>
      
      {/* Input Field */}
      <div className="absolute bg-white box-border flex gap-[8px] h-[48px] items-center left-[122px] pl-[14px] pr-[48px] py-[12px] rounded-[8px] top-[1194px] w-[800px] border-2 border-[#1b1b1b]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your prompt here..."
          className="flex-1 font-['Inter:Regular',sans-serif] text-[12px] text-[#313131] outline-none bg-transparent"
        />
      </div>
      
      {/* Send Button */}
      <div 
        className="absolute left-[883px] size-[24px] top-[1206px] cursor-pointer"
        onClick={handleSend}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <path d={svgPaths.p32e4a000} fill="#1B1B1B" />
        </svg>
      </div>
    </div>
  );
}

function NetworkStability() {
  return (
    <div className="absolute contents left-[1007px] top-[871px]">
      <div className="absolute bg-white h-[192px] left-[1007px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[871px] w-[400px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] h-[13.714px] leading-[normal] left-[1264px] not-italic text-[#535353] text-[10px] top-[890.71px] w-[128px]">Last Updated: 2m ago</p>
      <p className="absolute font-['Inter:Bold',sans-serif] h-[20.571px] leading-[normal] left-[1027px] not-italic text-[#395886] text-[16px] top-[889px] w-[272px]">5G PREDICTED STABILITY</p>
      <div className="absolute bg-neutral-300 h-[0.857px] left-[1007px] top-[918.14px] w-[400px]" />
      
      {/* Progress Bar */}
      <div className="absolute bg-gray-200 h-[6.857px] left-[1031px] rounded-[9999px] top-[934.43px] w-[297px]">
        <div className="absolute bg-yellow-500 h-[8px] left-0 rounded-[9999px] top-0 w-[220.563px]" />
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] h-[13.714px] leading-[normal] left-[1333px] not-italic text-[12px] text-black top-[931px] w-[32px]">77%</p>
      
      {/* Details */}
      <div className="absolute font-['Inter:Regular',sans-serif] h-[82.286px] leading-[normal] left-[1031px] not-italic text-[12px] text-black top-[961.86px] w-[360px]">
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Signal Strength: </span>Moderate
        </p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Latency: </span>31 ms
        </p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Forecast:</span> Slight network degradation expected in next 1 hr.
        </p>
      </div>
    </div>
  );
}

function DataConfidence() {
  return (
    <div className="absolute contents left-[1007px] top-[1095px]">
      <div className="absolute bg-white h-[192px] left-[1007px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1095px] w-[400px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[20.571px] leading-[normal] left-[1027px] not-italic text-[#395886] text-[16px] top-[1113px] w-[272px]">DATA CONFIDENCE</p>
      <div className="absolute bg-neutral-300 h-[0.857px] left-[1007px] top-[1142.14px] w-[400px]" />
      
      {/* Badge */}
      <div className="absolute bg-[#35c14a] h-[24px] left-[1251px] rounded-[16px] top-[1110px] w-[128px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] h-[15px] leading-[normal] left-[1263px] not-italic text-[10px] text-white top-[1116px] w-[114px]">96% Overall Reliability</p>
      
      {/* Details */}
      <div className="absolute font-['Inter:Regular',sans-serif] h-[82.286px] leading-[normal] left-[1032px] not-italic text-[12px] text-black top-[1162.71px] w-[360px]">
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Data Consistency: </span>96%
        </p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Data Freshness:</span> 3.2s delay
        </p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif]">Connection Drop Rate: </span>1.2%
        </p>
      </div>
    </div>
  );
}

function DownloadButton() {
  return (
    <div className="absolute contents left-[620px] top-[1328px]">
      <div className="absolute bg-[#f7f146] h-[48px] left-[620px] rounded-[4px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] top-[1328px] w-[200px] cursor-pointer hover:bg-[#e6e035] transition-colors" />
      <p className="absolute font-['Inter:Bold',sans-serif] h-[18px] leading-[normal] left-[638px] not-italic text-[#313131] text-[16px] top-[1343px] w-[144px]">Download Report</p>
      <div className="absolute left-[785.24px] size-[17.527px] top-[1343.24px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p1261f900} stroke="#313131" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

// ========================================
// MAIN APP
// ========================================

export default function App() {
  const [overpopulatedData, setOverpopulatedData] = useState<BarangayData[] | null>(null);
  const [atRiskData, setAtRiskData] = useState<AtRiskBarangayData[] | null>(null);
  const [insightsData, setInsightsData] = useState<InsightData[] | null>(null);
  const [loading, setLoading] = useState({
    overpopulated: true,
    atRisk: true,
    insights: true
  });

  useEffect(() => {
    // TODO: Replace these with your actual backend API calls
    // This simulates loading data from a backend
    
    // Load overpopulated barangays
    mockDataService.getOverpopulatedBarangays()
      .then(data => {
        setOverpopulatedData(data);
        setLoading(prev => ({ ...prev, overpopulated: false }));
      })
      .catch(err => {
        console.error("Failed to load overpopulated data:", err);
        setLoading(prev => ({ ...prev, overpopulated: false }));
      });

    // Load at-risk barangays
    mockDataService.getAtRiskBarangays()
      .then(data => {
        setAtRiskData(data);
        setLoading(prev => ({ ...prev, atRisk: false }));
      })
      .catch(err => {
        console.error("Failed to load at-risk data:", err);
        setLoading(prev => ({ ...prev, atRisk: false }));
      });

    // Load insights
    mockDataService.getInsights()
      .then(data => {
        setInsightsData(data);
        setLoading(prev => ({ ...prev, insights: false }));
      })
      .catch(err => {
        console.error("Failed to load insights:", err);
        setLoading(prev => ({ ...prev, insights: false }));
      });
  }, []);

  return (
    <div className="bg-[#5677a6] relative w-[1440px] h-[1408px]">
      <Header />
      <OverpopulatedTable loading={loading.overpopulated} data={overpopulatedData} />
      <AtRiskTable loading={loading.atRisk} data={atRiskData} />
      <Statistics />
      <Insights loading={loading.insights} data={insightsData} />
      <AskAI />
      <NetworkStability />
      <DataConfidence />
      <DownloadButton />
    </div>
  );
}
