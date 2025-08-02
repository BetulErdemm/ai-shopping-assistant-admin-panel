"use client";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { userData } from "@/lib/userData";
import { RootState } from "@/store";
import { setError, setLoading, setUsers } from "@/store/slices/userSlice";
import { User } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/avatarImage.jpg";

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const headers = useSelector((state: RootState) => state.user.headers);
  const users = useSelector((state: RootState) => state.user.users);
  const loading = useSelector((state: RootState) => state.user.loading);

  console.log(users);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/users/get");
      dispatch(setUsers(response.data));
      dispatch(setError(null));
    } catch (error: any) {
      dispatch(setError("Kullanıcılar alınırken hata oluştu"));
      console.log("Kullanıcılar alınırken hata:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));
  const renderRow = (item: User) => (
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
    </tr>
  );
  // Kullanıcıları arama sorgusuna göre filtrele
  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();
    return (
      user.name.toLowerCase().includes(search) ||
      user.surname.toLowerCase().includes(search) ||
      user.username.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search) ||
      user.phoneNumber.toLowerCase().includes(search) ||
      user.city.toLowerCase().includes(search)
    );
  });
  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Kullanıcılar</h1>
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
      <div>
        <Table columns={columns} renderRow={renderRow} data={filteredUsers} />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );
};

export default Users;
