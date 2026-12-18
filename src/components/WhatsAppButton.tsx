import React from 'react';

const WHATSAPP_NUMBER = '573161342415';
const DEFAULT_MESSAGE = 'Hola MPR Motopartes, necesito asesoría sobre un repuesto para mi moto.';

export const getWhatsAppUrl = (message: string = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con MPR Motopartes (+57 316 134 2415)"
      title="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 focus:outline-none"
    >
      {/* Desktop hover label */}
      <span className="hidden sm:inline-flex items-center gap-1.5 bg-neutral-950 text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg border border-white/10 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-[#25D366]" />
        <span>Asesoría por WhatsApp</span>
      </span>

      {/* Circular WhatsApp Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.6)] group-hover:scale-105 active:scale-95 transition-all duration-200">
        {/* Subtle pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-25 animate-ping pointer-events-none" />

        {/* Official WhatsApp SVG icon */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7 relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.636 2.667 2.667 8.636 2.667 16.004c0 2.352.616 4.647 1.785 6.667L2.667 29.333l6.843-1.795a13.28 13.28 0 0 0 6.494 1.688h.006c7.367 0 13.337-5.97 13.337-13.337 0-3.562-1.388-6.912-3.908-9.43a13.255 13.255 0 0 0-9.435-3.792zm7.756 18.886c-.326.916-1.912 1.751-2.648 1.856-.676.098-1.533.14-2.475-.158-.571-.182-1.304-.425-2.244-.831-3.949-1.706-6.528-5.684-6.726-5.948-.196-.264-1.606-2.138-1.606-4.079 0-1.94 1.016-2.894 1.377-3.288.361-.394.788-.492 1.05-.492.262 0 .525.002.755.014.242.012.567-.092.887.676.326.788 1.114 2.728 1.213 2.925.098.197.164.427.033.689-.131.263-.197.427-.394.656-.197.23-.414.513-.591.689-.197.197-.402.41-.172.804.23.394 1.021 1.684 2.192 2.728 1.505 1.342 2.775 1.758 3.169 1.955.394.197.624.164.853-.098.23-.263.984-1.148 1.247-1.542.263-.394.525-.328.886-.197.361.131 2.297 1.083 2.69 1.28.394.197.656.295.755.459.098.164.098.952-.228 1.868z" />
        </svg>
      </span>
    </a>
  );
};
