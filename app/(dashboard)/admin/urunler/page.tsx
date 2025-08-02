"use client";
import { RootState } from "@/store";
import {
  setProductError,
  setHeaders,
  setProductLoading,
  setProducts,
} from "@/store/slices/productSlice";
import { Product } from "@/types/type";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/avatarImage.jpg";
import FormModal from "@/components/FormModal";
import TableSearch from "@/components/TableSearch";
import { IoIosOptions } from "react-icons/io";
import { FaArrowDownWideShort } from "react-icons/fa6";
import Table from "@/components/Table";
import Pagination from "@/components/Pagination";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.product.products);
  const headers = useSelector((state: RootState) => state.product.headers);
  const loading = useSelector((state: RootState) => state.product.loading);
  const adminRole = useSelector(
    (state: RootState) => state.auth.admin?.adminRole
  );

  useEffect(() => {
    if (adminRole) {
      dispatch(setHeaders(adminRole));
    }
  }, [adminRole, dispatch]);

  const fetchProductsWithDetails = async () => {
    try {
      dispatch(setProductLoading(true));

      const response = await axios.get(
        "http://localhost:8080/api/products/getProductData"
      );
      console.log(response.data);
      dispatch(setProducts(response.data));
    } catch (error) {
      console.error("Ürün verisi alınırken hata oluştu:", error);
    } finally {
      dispatch(setProductLoading(false));
    }
  };

  useEffect(() => {
    fetchProductsWithDetails();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));

  const filteredProducts = products.filter((product) =>
    product.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderRow = (item: Product) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td className="p-4">
        <Image
          src={item.productImage?.url || defaultImage}
          alt="productPic"
          width={50}
          height={50}
          className="rounded-md"
        />
      </td>
      <td className="p-4 text-gray-700">{item.productName}</td>
      <td className="p-4 text-gray-700">{item.productContents}</td>
      <td className="p-4 text-gray-700">{item.Category?.categoryName}</td>
      <td className="p-4 text-gray-700">{item.Brand?.brandName}</td>
      <td className="p-4 text-gray-700">{item.productGr}</td>
      <td className="p-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FormModal
            modal={{ table: "urunler", type: "update", data: item }}
            onSuccess={fetchProductsWithDetails}
          />
          <FormModal
            modal={{ table: "urunler", type: "delete", data: item }}
            onSuccess={fetchProductsWithDetails}
          />
        </div>
      </td>
    </tr>
  );

  return (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Ürünler</h1>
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
              modal={{ table: "urunler", type: "create" }}
              onSuccess={fetchProductsWithDetails}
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
            data={filteredProducts as Product[]}
          />
        )}
      </div>
      <div>
        <Pagination />
      </div>
    </div>
  );
};

export default Products;
