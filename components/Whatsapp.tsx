"use client";

import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappButton = () => {
  const phoneNumber = "971505749786";
  const message = "Hello, I want to inquire about your services";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-10 right-5 z-50"
    >
      <div className="relative w-17 h-17">
        
        {/* Logo Circle */}
        <div className="w-full h-full rounded-full bg-white shadow-lg border flex items-center justify-center overflow-hidden hover:scale-105 transition">
          <Image
            src="/qcLogo.PNG" // replace with your logo
            alt="Company Logo"
            width={46}
            height={46}
            className="object-contain"
          />
        </div>

        {/* WhatsApp Dot */}
        <div className="absolute top-0 right-0 bg-green-500 rounded-full p-1 shadow border-2 border-white">
          <FaWhatsapp size={25} className="text-white" />
        </div>

      </div>
    </button>
  );
};

export default WhatsappButton;