"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import saleProducts from "@/lib/saleProduct";
import { RootState } from "@/store";
import { setHeaders } from "@/store/slices/saleProductSlice";
import { SaleProducts } from "@/types/type";
import Image from "next/image";
import React, { useEffect } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("tr-TR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
};

const SalesProduct = () => {
  const dispatch = useDispatch();
  const role = useSelector((state: RootState) => state.auth.admin?.adminRole);
  console.log(role);
  const headers = useSelector((state: RootState) => state.saleProduct.headers);
  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));
  useEffect(() => {
    if (role) {
      dispatch(setHeaders(role as "admin" | "super-admin"));
    }
  }, [role, dispatch]);
  const renderRow = (item: SaleProducts) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td className="p-4">
        <Image
          src={item.productImage}
          alt="profilPic"
          width={50}
          height={50}
          className="rounded-md"
        />
      </td>
      <td className="p-4 text-gray-700">{item.productName}</td>
      <td className="p-4 text-gray-700">{item.marketName}</td>
      <td className="p-4 text-gray-700">{item.regularPrice}</td>
      <td className="p-4 text-gray-700">{item.discountPrice}</td>
      <td className="p-4 text-gray-700">{item.discountRate}</td>
      <td className="p-4 text-gray-700">{item.stockAmount}</td>
      <td className="p-4 text-gray-700">
        {item.startDate ? formatDate(item.startDate) : "-"}
      </td>
      <td className="p-4 text-gray-700">
        {item.endDate ? formatDate(item.endDate) : "-"}
      </td>
      {role === "admin" && (
        <td className="p-4 text-gray-700">
          <div className="flex items-center gap-2">
            <FormModal modal={{ table: "indirimli-urunler", type: "update" }} />
            <FormModal modal={{ table: "indirimli-urunler", type: "delete" }} />
          </div>
        </td>
      )}
    </tr>
  );
  const AdminContent = () => (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">
          İndirimli Ürünler
        </h1>
        <div className="flex gap-4 flex-col md:flex-row w-full md:w-auto">
          <div className="my-2">
            <TableSearch />
          </div>
          <div className="flex items-center justify-end gap-4">
            <IoIosOptions className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" />
            <FaArrowDownWideShort className="bg-[#FAE27C] p-[6px] rounded-lg w-7 h-7 cursor-pointer" />
            <FormModal modal={{ table: "indirimli-urunler", type: "create" }} />
          </div>
        </div>
      </div>
      <div>
        <Table columns={columns} renderRow={renderRow} data={saleProducts} />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );

  const SuperAdminContent = () => (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">
          İndirimli Ürünler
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
      <div>
        <Table columns={columns} renderRow={renderRow} data={saleProducts} />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );

  return (
    <div>
      {role === "super-admin" ? (
        <SuperAdminContent />
      ) : role === "admin" ? (
        <AdminContent />
      ) : (
        <div>Yetkisiz erişim.</div>
      )}
    </div>
  );
};

export default SalesProduct;
