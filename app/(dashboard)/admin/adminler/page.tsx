"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { RootState } from "@/store";
import { setAdmins, setLoading, setError } from "@/store/slices/adminSlice";
import { Admin } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/avatarImage.jpg";

const Admins = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const headers = useSelector((state: RootState) => state.admin.headers);
  const admins = useSelector((state: RootState) => state.admin.admins);
  const loading = useSelector((state: RootState) => state.admin.loading);

  const fetchAdmins = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/admin/get");
      dispatch(setAdmins(response.data));
      dispatch(setError(null));
    } catch (error: any) {
      dispatch(setError("Adminler alınırken hata oluştu."));
      console.error("Adminler alınırken hata:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));

  // Burada filtrelenmiş admin listesi oluşturuyoruz:
  const filteredAdmins = admins.filter((admin) => {
    const lowerSearch = searchTerm.toLowerCase();
    // Basit filtreleme: ad, soyad, kullanıcı adı, email gibi alanlarda arama yap
    return (
      admin.name.toLowerCase().includes(lowerSearch) ||
      admin.surname.toLowerCase().includes(lowerSearch) ||
      admin.username.toLowerCase().includes(lowerSearch) ||
      admin.email.toLowerCase().includes(lowerSearch) ||
      admin.city.toLowerCase().includes(lowerSearch) ||
      admin.adminRole.toLowerCase().includes(lowerSearch) ||
      (admin.phoneNumber && admin.phoneNumber.includes(lowerSearch))
    );
  });

  const renderRow = (item: Admin) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td>
        <div className="p-4">
          <Image
            src={item.profilePic?.url || defaultImage}
            alt="profilPic"
            width={50}
            height={50}
            className="rounded-full"
          />
        </div>
      </td>
      <td className="p-4 text-gray-700">{item.name}</td>
      <td className="p-4 text-gray-700">{item.surname}</td>
      <td className="p-4 text-gray-700">{item.username}</td>
      <td className="p-4 text-gray-700">{item.email}</td>
      <td className="p-4 text-gray-700">{item.phoneNumber}</td>
      <td className="p-4 text-gray-700">{item.city}</td>
      <td className="p-4 text-gray-700">{item.adminRole}</td>
      <td className="p-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FormModal
            modal={{ table: "adminler", type: "update", data: item }}
            onSuccess={fetchAdmins}
          />
          <FormModal
            modal={{ table: "adminler", type: "delete", data: item }}
            onSuccess={fetchAdmins}
          />
        </div>
      </td>
    </tr>
  );
  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Adminler</h1>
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
            <FormModal
              modal={{ table: "adminler", type: "create" }}
              onSuccess={fetchAdmins}
            />
          </div>
        </div>
      </div>
      <div>
        {loading ? (
          <p className="text-sm text-gray-500 p-4">Adminler yükleniyor...</p>
        ) : (
          <Table
            columns={columns}
            renderRow={renderRow}
            data={filteredAdmins as Admin[]}
          />
        )}
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );
};

export default Admins;
