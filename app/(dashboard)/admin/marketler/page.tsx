"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { RootState } from "@/store";
import { setError, setLoading, setMarkets } from "@/store/slices/marketSlice";
import { Market } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/avatarImage.jpg";

const Markets = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const markets = useSelector((state: RootState) => state.market.markets);
  const headers = useSelector((state: RootState) => state.market.headers);
  const loading = useSelector((state: RootState) => state.market.loading);

  const fetchMarketsAndAdmins = async () => {
    try {
      dispatch(setLoading(true));

      const [marketsRes, adminsRes] = await Promise.all([
        axios.get("http://localhost:8080/api/markets"),
        axios.get("http://localhost:8080/api/admin/get"),
      ]);
      const admins = adminsRes.data;

      const marketsWithAdminNames = marketsRes.data.map((market: Market) => {
        const admin = admins.find((a: any) => a.id === market.adminId);
        return {
          ...market,
          adminName: admin ? admin.name : "Bilinmiyor",
        };
      });

      dispatch(setMarkets(marketsWithAdminNames));
      dispatch(setError(null));
    } catch (error) {
      console.error("Veriler alınırken hata:", error);
      dispatch(setError("Marketler yüklenirken hata oluştu."));
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchMarketsAndAdmins();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));

  const renderRow = (item: Market) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td className="p-4">
        <Image
          src={item.marketImage?.url || defaultImage}
          alt="marketPic"
          width={50}
          height={50}
          className="rounded-md"
        />
      </td>
      <td className="p-4 text-gray-700">{item.marketName}</td>
      <td className="p-4 text-gray-700">
        {item.marketLocation ? item.marketLocation : "-"}
      </td>
      <td className="p-4 text-gray-700">{item.marketPhone}</td>
      <td className="p-4 text-gray-700">{item.adminName}</td>
      <td className="p-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FormModal
            modal={{ table: "marketler", type: "update", data: item }}
            onSuccess={fetchMarketsAndAdmins}
          />
          <FormModal
            modal={{ table: "marketler", type: "delete", data: item }}
            onSuccess={fetchMarketsAndAdmins}
          />
        </div>
      </td>
    </tr>
  );
  const filteredMarkets = markets.filter((market) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      market.marketName.toLowerCase().includes(lowerSearch) ||
      market.marketLocation?.toLowerCase().includes(lowerSearch) ||
      market.marketPhone.toLowerCase().includes(lowerSearch) ||
      market.adminName?.toLowerCase().includes(lowerSearch)
    );
  });

  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Marketler</h1>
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
              modal={{ table: "marketler", type: "create" }}
              onSuccess={fetchMarketsAndAdmins}
            />
          </div>
        </div>
      </div>
      <div>
        {loading ? (
          <p className="text-sm text-gray-500 p-4">Marketler yükleniyor...</p>
        ) : (
          <Table
            columns={columns}
            renderRow={renderRow}
            data={filteredMarkets as Market[]}
          />
        )}
      </div>
      <div>
        <Pagination />
      </div>
    </div>
  );
};

export default Markets;
