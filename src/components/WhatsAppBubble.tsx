import React from "react";
import Image from "next/image";
import { CONTACT_INFO } from "@/data/academyData";

export function WhatsAppBubble() {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    "Hello Apex Academy (Demo), I would like to enquire about JEE / NEET / MHT-CET / Std. XI–XII Science batches."
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp (Replaceable Demo Number)"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#29A71A] ring-2 ring-white shadow-[0_10px_28px_rgba(20,33,61,0.28)] transition-all duration-200 hover:scale-105 hover:shadow-[0_14px_34px_rgba(20,33,61,0.34)] active:scale-95 sm:h-[60px] sm:w-[60px]"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 sm:block">
          WhatsApp Enquiry
        </span>
        <span className="relative h-full w-full overflow-hidden rounded-full">
          <Image
            src="/images/whatsapp-icon.png"
            alt=""
            fill
            sizes="60px"
            className="scale-[1.05] object-cover object-center"
          />
        </span>
      </a>
    </div>
  );
}
