import { UserFavourite } from "@/types/type";
import React from "react";
import BaseModal from "./BaseModal";
import Image from "next/image";

interface FavDetailModalProps {
  open: boolean;
  onClose: () => void;
  fav: UserFavourite;
}

const FavDetailModal: React.FC<FavDetailModalProps> = ({
  open,
  onClose,
  fav,
}) => {
  return (
    <BaseModal open={open} onClose={onClose}>
      <h1 className="text-xl font-bold mb-4">Favori Detay</h1>
      <div className="overflow-auto customScrollbar max-h-[350px] rounded-md">
        <table className="w-full min-w-[600px]">
          <thead className="h-16">
            <tr className="text-left text-gray-500 text-sm border-b border-gray-200">
              <th className="p-4">Resim</th>
              <th className="p-4">Adı</th>
              <th className="p-4">Fiyat</th>
            </tr>
          </thead>
          <tbody>
            {fav.items.map((item) => (
              <tr key={item.id} className="text-sm">
                <td className="p-4">
                  <Image
                    src={item.productImage}
                    alt={item.productName}
                    width={50}
                    height={50}
                  />
                </td>
                <td className="p-4 text-gray-700">{item.productName}</td>
                <td className="p-4 text-gray-700">{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BaseModal>
  );
};

export default FavDetailModal;
