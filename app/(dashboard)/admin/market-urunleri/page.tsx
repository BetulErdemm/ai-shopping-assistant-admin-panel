"use client";
import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { RootState } from "@/store";
import {
  setMarketProductsError,
  setMarketProductsLoading,
  setProductsMarket,
} from "@/store/slices/productMarketSlice";
import { setHeaders } from "@/store/slices/productSlice";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { IoIosOptions } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import defaultImage from "../../../../public/assets/images/avatarImage.jpg";
import { ProductMarket } from "@/types/type";

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("tr-TR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
};

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const productMarketState = useSelector(
    (state: RootState) => state.productMarket.marketProducts
  );
  const headers = useSelector(
    (state: RootState) => state.productMarket.headers
  );
  const loading = useSelector(
    (state: RootState) => state.productMarket.loading
  );
  const adminRole = useSelector(
    (state: RootState) => state.auth.admin?.adminRole
  );
  const adminId = useSelector((state: RootState) => state.auth.admin?.id);

  useEffect(() => {
    if (adminRole) {
      dispatch(setHeaders(adminRole));
    }
  }, [adminRole, dispatch]);

  const fetchMarketProductsWithDetails = async () => {
    try {
      dispatch(setMarketProductsLoading(true));

      let response;

      if (adminRole === "super-admin") {
        response = await axios.get<ProductMarket[]>(
          "http://localhost:8080/api/productMarket/get"
        );
      } else if (adminRole === "admin" && adminId) {
        response = await axios.get<ProductMarket[]>(
          `http://localhost:8080/api/productMarket/get-product-market/${adminId}`
        );
      }
      console.log(response);
      if (response?.data) {
        dispatch(setProductsMarket(response.data));
      } else {
        dispatch(setMarketProductsError("Ürün verileri alınamadı"));
      }
    } catch (error) {
      console.error("Veriler alınırken hata:", error);
      dispatch(setMarketProductsError("Ürünler yüklenirken hata oluştu"));
    } finally {
      dispatch(setMarketProductsLoading(false));
    }
  };

  useEffect(() => {
    fetchMarketProductsWithDetails();
  }, [dispatch]);

  const columns = headers.map((header) => ({
    header,
    accessor: header.toLowerCase().replace(/\s/g, ""),
  }));
  const filteredProducts = useMemo(() => {
    return productMarketState.filter((item) => {
      const productName = item.Product?.productName.toLowerCase() || "";
      return productName.includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, productMarketState]);

  const renderRow = (item: ProductMarket, index: number) => (
    <tr
      key={index}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-[#F1F0FF]"
    >
      <td className="p-4">
        <Image
          src={item.Product?.productImage?.url || defaultImage}
          width={50}
          height={50}
          alt="Ürün Resmi"
          className="rounded-md"
        />
      </td>
      <td className="p-4 text-gray-700">{item.Product?.productName}</td>
      <td className="p-4 text-gray-700">{item.Product?.productGr}</td>
      <td className="p-4 text-gray-700">{item.Market?.marketName}</td>
      <td className="p-4 text-gray-700">{item.regularPrice}</td>
      <td className="p-4 text-gray-700">
        {item.discountPrice !== null ? item.discountPrice : "-"}
      </td>
      <td className="p-4 text-gray-700">
        {item.discountRate !== null ? item.discountRate : "-"}
      </td>
      <td className="p-4 text-gray-700">{item.stockAmount}</td>
      <td className="p-4 text-gray-700">
        {item.startDate ? formatDate(item.startDate) : "-"}
      </td>
      <td className="p-4 text-gray-700">
        {item.endDate ? formatDate(item.endDate) : "-"}
      </td>
      {adminRole === "admin" && (
        <td className="p-4 text-gray-700">
          <div className="flex items-center gap-2">
            <FormModal
              modal={{ table: "market-urunleri", type: "update", data: item }}
              onSuccess={fetchMarketProductsWithDetails}
            />
            <FormModal
              modal={{ table: "market-urunleri", type: "delete", data: item }}
              onSuccess={fetchMarketProductsWithDetails}
            />
          </div>
        </td>
      )}
    </tr>
  );

  const AdminContent = () => (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Tüm Ürünler</h1>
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
              modal={{ table: "market-urunleri", type: "create" }}
              onSuccess={fetchMarketProductsWithDetails}
            />
          </div>
        </div>
      </div>
      <div>
        <Table
          columns={columns}
          renderRow={(item, index) => renderRow(item, index)}
          data={filteredProducts as ProductMarket[]}
        />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );

  const SuperAdminContent = () => (
    <div className="bg-white px-4 rounded-lg h-full flex flex-col shadow-xl">
      <div className="flex items-center justify-between my-4">
        <h1 className="hidden md:flex text-lg font-semibold">Tüm Ürünler</h1>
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
        <Table
          columns={columns}
          renderRow={renderRow}
          data={filteredProducts}
        />
      </div>
      <div className="">
        <Pagination />
      </div>
    </div>
  );

  return (
    <div>
      {adminRole === "super-admin" ? (
        <SuperAdminContent />
      ) : adminRole === "admin" ? (
        <AdminContent />
      ) : (
        <div>Yetkisiz erişim.</div>
      )}
    </div>
  );
};

export default Products;
