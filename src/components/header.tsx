import { motion } from "framer-motion";
import { Bell } from "lucide-react"; // Make sure you have lucide-react installed
import imgChannels4ProfileRemovebgPreview1 from "figma:asset/0f909d2fcf50dc4ec5770274636f787413d5b5fa.png";

export default function Header() {
  return (
    <div className="w-full bg-[#7998ca] px-6 pt-4">
      <header className="h-[80px] bg-white rounded-lg shadow-md w-full px-4 flex items-center justify-between">
        {/* left */}
        <div className="flex items-center gap-3">
          <img
            src={imgChannels4ProfileRemovebgPreview1.src}
            className="w-10 h-10 object-cover rounded-md shadow-sm"
          />
          <div className="leading-tight">
            <div className="text-[#17334d] font-semibold text-base">
              Disaster Management System
            </div>
            <div className="text-[11px] text-neutral-500">
              Real-time Monitoring & Response
            </div>
          </div>
        </div>

        {/* right */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            className="px-3 py-1.5 bg-[#638ecb] text-white rounded-md flex items-center gap-2 text-sm"
          >
            <Bell size={16} /> Alerts
          </motion.button>

          <div className="bg-white px-3 py-1.5 rounded-md shadow-sm flex items-center gap-2">
            <img
              src={imgChannels4ProfileRemovebgPreview1.src}
              className="w-8 h-8 rounded-full border-2 border-[#638ecb]"
            />
            <span className="text-[#395886]">Admin User</span>
          </div>
        </div>
      </header>
    </div>
  );
}
