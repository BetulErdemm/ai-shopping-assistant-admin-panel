"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { RootState } from "@/store";
import { setLoading } from "@/store/slices/authSlice";
import { setCategories, setCategoryError } from "@/store/slices/categorySlice";
import { Category } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/upload.png";

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const headers = useSelector((state: RootState) => state.category.headers);
  const categories = useSelector(
    (state: RootState) => state.category.categories
  );
  const loading = useSelector((state: RootState) => state.category.loading);
  const fetchCategories = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/categories");
      dispatch(setCategories(response.data));
      console.log(response.data);
      dispatch(setCategoryError(null));
    } catch (error: any) {
      dispatch(setCategoryError("Kategoriler alınırken hata oluştu."));
      console.error("Kategoriler alınırken hata:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));

  const filteredCategories = categories.filter((category) =>
    category.categoryName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderRow = (item: Category) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td>
        <div className="p-4">
          <Image
            src={item.categoryImage.url || defaultImage}
            alt="Kategori Resmi"
            width={50}
            height={50}
          />
        </div>
      </td>
      <td className="p-4 text-gray-700">{item.categoryName}</td>
      <td className="p-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FormModal
            modal={{ table: "kategoriler", type: "update", data: item }}
            onSuccess={fetchCategories}
          />
          <FormModal
            modal={{ table: "kategoriler", type: "delete", data: item }}
            onSuccess={fetchCategories}
          />
        </div>
      </td>
    </tr>
  );
  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Kategoriler</h1>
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
              modal={{ table: "kategoriler", type: "create" }}
              onSuccess={fetchCategories}
            />
          </div>
        </div>
      </div>
      <div>
        {loading ? (
          <p className="text-sm text-gray-500 p-4">Kategoriler yükleniyor...</p>
        ) : (
          <Table
            columns={columns}
            renderRow={renderRow}
            data={filteredCategories}
          />
        )}
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );
};

export default Categories;
