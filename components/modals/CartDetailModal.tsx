import { UserCart } from "@/types/type";
import React from "react";
import BaseModal from "./BaseModal";
import Image from "next/image";

interface CartDetailModalProps {
  open: boolean;
  onClose: () => void;
  carts: UserCart;
}

const CartDetailModal: React.FC<CartDetailModalProps> = ({
  open,
  onClose,
  carts,
}) => {
  // Toplam fiyatı hesaplama
  const totalPrice = carts.items.reduce((acc, item) => {
    const price = item.product_Market.discountPrice
      ? item.product_Market.discountPrice
      : item.product_Market.regularPrice;
    return acc + price * item.quantity;
  }, 0);

  return (
    <BaseModal open={open} onClose={onClose}>
      <div>
        <h1 className="text-xl font-bold mb-4">Sepet Detay</h1>
        <div className="overflow-auto customScrollbar max-h-[350px] rounded-md">
          <table className="w-full min-w-[600px]">
            <thead className="h-16">
              <tr className="text-left text-gray-500 text-sm border-b border-gray-200">
                <th className="p-4">Resim</th>
                <th className="p-4">Adı</th>
                <th className="p-4">Market Adı</th>
                <th className="p-4">Fiyat</th>
                <th className="p-4">Adet</th>
                <th className="p-4">Toplam Fiyat</th>
              </tr>
            </thead>
            <tbody>
              {carts.items.map((item, index) => (
                <tr key={index} className="text-sm">
                  <td className="p-4">
                    <Image
                      src={
                        item.product_Market?.Product?.productImage?.url || ""
                      }
                      alt={item.product_Market.Product.productName}
                      width={50}
                      height={50}
                    />
                  </td>
                  <td className="p-4 text-gray-700">
                    {item.product_Market.Product.productName}
                  </td>
                  <td className="p-4 text-gray-700">
                    {item.product_Market.Market.marketName}
                  </td>
                  <td className="p-4 text-gray-700">
                    {item.product_Market.discountPrice
                      ? item.product_Market.discountPrice
                      : item.product_Market.regularPrice}{" "}
                    TL
                  </td>
                  <td className="p-4 text-gray-700">{item.quantity}</td>
                  <td className="p-4 text-gray-700">
                    {item.quantity *
                      (item.product_Market.discountPrice
                        ? item.product_Market.discountPrice
                        : item.product_Market.regularPrice)}{" "}
                    TL
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center my-4">
          <span className="font-semibold text-md">Toplam Fiyat</span>
          <span className="font-bold text-sm">{totalPrice} TL</span>
        </div>
      </div>
    </BaseModal>
  );
};

export default CartDetailModal;
