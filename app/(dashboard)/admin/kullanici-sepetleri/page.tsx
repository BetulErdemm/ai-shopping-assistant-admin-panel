"use client";
import Table from "@/components/Table";
import { RootState } from "@/store";
import { UserCart } from "@/types/type";
import { FcSearch } from "react-icons/fc";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TableSearch from "@/components/TableSearch";
import { IoIosOptions } from "react-icons/io";
import { FaArrowDownWideShort } from "react-icons/fa6";
import Pagination from "@/components/Pagination";
import CartDetailModal from "@/components/modals/CartDetailModal";
import axios from "axios";
import { setCarts } from "@/store/slices/userCartSlice";

const UserCarts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCart, setSelectedCart] = useState<UserCart | null>(null); // Seçilen sepet bilgisini tutan state
  const [isModalOpen, setIsModalOpen] = useState(false); //Modalın açık mı kapalı mı olduğunu tutan state
  const [cartList, setCartList] = useState<UserCart[]>([]);
  const headers = useSelector((state: RootState) => state.userCarts.headers);
  const userCarts = useSelector((state: RootState) => state.userCarts.carts);
  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));
  const openCartDetails = (cart: UserCart) => {
    setSelectedCart(cart); //Seçilen kullanıcıyı state'e atıyoruz
    setIsModalOpen(true); //Modalı açıyoruz
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/cart/getCartDataAdmin"
        );
        console.log(response);
        dispatch(setCarts(response.data));
        setCartList(response.data);
      } catch (error) {
        console.error("Sepet verisi alınırken hata oluştu:", error);
      }
    };

    fetchCartData();
  }, []);

  const renderRow = (item: UserCart) => {
    // Toplam ürün sayısını hesaplamak
    const totalQuantity = item.items.reduce(
      (acc, currentItem) => acc + currentItem.quantity,
      0
    );
    const totalPrice = item.items.reduce((total, currentItem) => {
      const price =
        currentItem.product_Market.discountPrice !== null &&
        currentItem.product_Market.discountPrice !== undefined
          ? currentItem.product_Market.discountPrice
          : currentItem.product_Market.regularPrice;

      return total + price * currentItem.quantity;
    }, 0);
    return (
      <tr
        key={item.id}
        className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
      >
        <td className="p-4 text-gray-700">{item.name}</td>
        <td className="p-4 text-gray-700">{item.surname}</td>
        <td className="p-4 text-gray-700">{totalQuantity}</td>
        <td className="p-4 text-gray-700">{totalPrice.toFixed(2)}₺</td>
        <td className="p-4 text-gray-700 cursor-pointer">
          <FcSearch size={20} onClick={() => openCartDetails(item)} />
        </td>
      </tr>
    );
  };

  console.log(selectedCart);
  const filteredCarts = cartList.filter(
    (cart) =>
      cart.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cart.surname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">
          Kullanıcı Sepetleri
        </h1>
        <div className="flex gap-4 flex-col md:flex-row w-full md:w-auto">
          <div className="my-2">
            <TableSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          </div>
          <div className="flex items-center justify-end gap-4">
            {/* <IoIosOptions className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" />
            <FaArrowDownWideShort className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" /> */}
          </div>
        </div>
      </div>
      <Table columns={columns} data={filteredCarts} renderRow={renderRow} />
      <div className="">
        <Pagination />
      </div>
      {isModalOpen && selectedCart && (
        <CartDetailModal
          open={isModalOpen}
          onClose={closeModal}
          carts={selectedCart}
        />
      )}
    </div>
  );
};

export default UserCarts;
