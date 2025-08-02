"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { RootState } from "@/store";
import { setBrands, setError, setLoading } from "@/store/slices/brandSlice";
import { Brand } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/upload.png";

const Brands = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const headers = useSelector((state: RootState) => state.brand.headers);
  const brands = useSelector((state: RootState) => state.brand.brands);
  const loading = useSelector((state: RootState) => state.brand.loading);
  console.log(brands);

  const fetchBrands = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/brands");
      dispatch(setBrands(response.data.brands));
      console.log(response.data);
      dispatch(setError(null));
    } catch (error: any) {
      dispatch(setError("Markalar alınırken hata oluştu."));
      console.error("Markalar alınırken hata:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchBrands();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));

  const filteredBrands = brands.filter((brand) =>
    brand.brandName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderRow = (item: Brand) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td>
        <div className="p-4">
          <Image
            src={item.brandImage?.url || defaultImage}
            alt="Marka Logosu"
            width={50}
            height={50}
          />
        </div>
      </td>
      <td className="p-4 text-gray-700">{item.brandName}</td>
      <td className="p-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FormModal
            modal={{ table: "markalar", type: "update", data: item }}
            onSuccess={fetchBrands}
          />
          <FormModal
            modal={{ table: "markalar", type: "delete", data: item }}
            onSuccess={fetchBrands}
          />
        </div>
      </td>
    </tr>
  );

  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Markalar</h1>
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
              modal={{ table: "markalar", type: "create" }}
              onSuccess={fetchBrands}
            />
          </div>
        </div>
      </div>
      <div>
        {loading ? (
          <p className="text-sm text-gray-500 p-4">Markalar yükleniyor...</p>
        ) : (
          <Table
            columns={columns}
            renderRow={renderRow}
            data={filteredBrands}
          />
        )}
      </div>
      <div>
        <Pagination />
      </div>
    </div>
  );
};

export default Brands;
