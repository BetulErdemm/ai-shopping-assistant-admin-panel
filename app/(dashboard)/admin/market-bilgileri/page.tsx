"use client";
import FormModal from "@/components/FormModal";
import Image from "next/image";
import React, { useState } from "react";
import profilPic from "@/public/assets/images/market.png";

const MarketInfo = () => {
  const marketInfoItems = [
    {
      id: 1,
      label: "Market Adı",
      name: "Market A",
    },
    {
      id: 2,
      label: "Konumu",
      name: "İstanbul",
    },
    {
      id: 3,
      label: "Telefon Numarası",
      name: "05555555555",
    },
    {
      id: 4,
      label: "Admin Adı",
      name: "Admin A",
    },
  ];
  // Yüklenen dosyanın önizlemesini tutmak için
  const [preview, setPreview] = useState<string | null>(null);
  // Yüklenen dosya nesnesini tutmak için
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="bg-white p-4 rounded-md shadow-lg">
      <div className="flex justify-between">
        <h1 className="mb-6 font-semibold text-lg">Market Bilgileri</h1>
        <FormModal modal={{ table: "market-bilgileri", type: "update" }} />
      </div>
      <div className="flex gap-12 border border-slate-200 p-4 rounded-lg">
        <div className="flex gap-3 items-center">
          <Image src={profilPic} alt="profilPic" width={90} height={90} />
        </div>
        <ul className="my-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-24 gap-y-6 mt-5">
          {marketInfoItems.map((item) => (
            <li key={item.id} className="flex flex-col gap-0.5">
              <span className="text-slate-400 text-sm font-semibold">
                {item.label}
              </span>
              <span className="text-slate-600 text-sm font-semibold">
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MarketInfo;
