// src/components/StickyResumeButton.jsx
import { Download } from "lucide-react";
import { toast } from "react-hot-toast";

export default function StickyResumeButton() {
  const handleClick = () => {
    toast.success("Resume is on your device. Let’s connect soon!");
  };

  return (
    <a
      href="/Shubhadip_Mazumder_CV_.pdf"
      download
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
    >
      <Download className="w-4 h-4" />
      <span className="hidden sm:inline">Download CV</span>
    </a>
  );
}

