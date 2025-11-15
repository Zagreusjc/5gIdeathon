import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// helper to format the time
function formatTime(date: Date) {
  return date.toLocaleString(); // customize if you want
}

export default function Footer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000); // update every second
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="w-full px-6 pb-4">
      <footer className="h-[50px] bg-white rounded-lg shadow-md w-full px-4 flex items-center justify-between text-xs">
        <div className="text-neutral-600">© 2025 Disaster Management System. All rights reserved.</div>

        <div className="flex items-center gap-4">
          <div className="text-neutral-600">Last Updated: {formatTime(time)}</div>

          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 bg-green-500 rounded-full"
            />
            <div className="text-[#395886]">System Online</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
