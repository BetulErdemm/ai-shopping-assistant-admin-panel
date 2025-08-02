"use client";
import FavDetailModal from "@/components/modals/FavDetailModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { favouriteData } from "@/lib/userFavouriteData";
import { RootState } from "@/store";
import { UserFavourite } from "@/types/type";
import React, { useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { FcSearch } from "react-icons/fc";
import { IoIosOptions } from "react-icons/io";
import { useSelector } from "react-redux";

const UserFavourites = () => {
  const [selectedFav, setSelectedFav] = useState<UserFavourite | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const headers = useSelector(
    (state: RootState) => state.userFavourites.headers
  );
  const userFavourites = useSelector(
    (state: RootState) => state.userFavourites.favourites
  );
  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));
  const openFavouriteDetails = (fav: UserFavourite) => {
    setSelectedFav(fav);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const renderRow = (item: UserFavourite) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td className="p-4 text-gray-700">{item.name}</td>
      <td className="p-4 text-gray-700">{item.surname}</td>
      <td className="p-4 text-gray-700">10</td>
      <td className="p-4 text-gray-700">
        {new Date(item.updatedAt).toLocaleDateString("tr-TR")}
      </td>
      <td className="p-4 text-gray-700 cursor-pointer">
        <FcSearch size={20} onClick={() => openFavouriteDetails(item)} />
      </td>
    </tr>
  );
  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">
          Kullanıcı Favorileri
        </h1>
        <div className="flex gap-4 flex-col md:flex-row w-full md:w-auto">
          <div className="my-2">
            <TableSearch />
          </div>
          <div className="flex items-center justify-end gap-4">
            <IoIosOptions className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" />
            <FaArrowDownWideShort className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" />
          </div>
        </div>
      </div>
      <Table columns={columns} data={favouriteData} renderRow={renderRow} />
      <div className="">
        <Pagination />
      </div>
      {isModalOpen && selectedFav && (
        <FavDetailModal
          open={isModalOpen}
          onClose={closeModal}
          fav={selectedFav}
        />
      )}
    </div>
  );
};

export default UserFavourites;
