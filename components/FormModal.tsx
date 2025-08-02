"use client";
import React, { useState } from "react";
import { Modal } from "@/types/type";
import { MdDeleteOutline, MdEdit } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import ProductForm from "./forms/ProductForm";
import CategoryForm from "./forms/CategoryForm";
import { motion, AnimatePresence } from "framer-motion";
import AdminForm from "./forms/AdminForm";
import UserForm from "./forms/UserForm";
import BrandForm from "./forms/BrandForm";
import SaleProductForm from "./forms/SaleProductForm";
import MarketForm from "./forms/MarketForm";
import ProfilForm from "./forms/ProfilForm";
import MarketInfo from "./forms/MarketInfo";
import axios from "axios";
import { toast } from "react-toastify";
import ProductMarketForm from "./forms/ProductMarketForm";

interface ModalProps {
  modal: Modal;
  onSuccess?: () => void;
}

const handleDelete = async (
  modal: any,
  closeModal: () => void,
  onSuccess?: () => void
) => {
  try {
    let deleteUrl = "";
    switch (modal.table) {
      case "markalar":
        deleteUrl = `http://localhost:8080/api/brands/${modal.data.id}`;
        break;
      case "kategoriler":
        deleteUrl = `http://localhost:8080/api/categories/${modal.data.id}`;
        break;
      case "adminler":
        deleteUrl = `http://localhost:8080/api/admin/deleteAdmin/${modal.data.id}`;
        break;
      case "marketler":
        deleteUrl = `http://localhost:8080/api/markets/${modal.data.id}`;
        break;
      case "urunler":
        deleteUrl = `http://localhost:8080/api/products/${modal.data.id}`;
        break;
      case "market-urunleri":
        deleteUrl = `http://localhost:8080/api/productMarket/${modal.data.id}`;
        break;
      default:
        throw new Error("Tanımlanmamış silme türü.");
    }
    await axios.delete(deleteUrl);
    toast.success("Silme işlemi başarılı bir şekilde gerçekleşti.");
    if (onSuccess) {
      onSuccess();
    }
    closeModal();
  } catch (error) {
    console.error("Silme işlemi sırasında hata oluştu:", error);
  }
};

const FormModal: React.FC<ModalProps> = ({ modal, onSuccess }) => {
  const IconComponent =
    modal.type === "create"
      ? FiPlus
      : modal.type === "update"
      ? MdEdit
      : MdDeleteOutline;

  const bgColor =
    modal.type === "create"
      ? "bg-[#FAE27C]"
      : modal.type === "update"
      ? "bg-[#C3EBFA]"
      : "bg-[#CFCEFF]";

  const [open, setOpen] = useState(false);
  const closeModal = () => {
    setOpen(false);
  };

  const Form = () => {
    if (modal.type === "delete") {
      return (
        <form action="" className="py-4 flex flex-col gap-4">
          <span className="font-medium my-2 text-lg px-2">
            {modal.table === "markalar" &&
              "Markayı silmek istediğinizden emin misiniz?"}
            {modal.table === "kategoriler" &&
              "Kategoriyi silmek istediğinizden emin misiniz?"}
            {modal.table === "adminler" &&
              "Admini silmek istediğinizden emin misiniz?"}
            {modal.table === "marketler" &&
              "Marketi silmek istediğinizden emin misiniz?"}
            {modal.table === "urunler" &&
              "Ürünü silmek istediğinizden emin misiniz?"}
            {modal.table === "market-urunleri" &&
              "Ürünü marketten silmek istediğinize emin misiniz?"}
          </span>
          <div className="flex gap-2 items-center justify-end">
            <button
              onClick={() => handleDelete(modal, closeModal, onSuccess)}
              className="w-20 bg-red-800 text-white py-2 px-4 rounded-md border-none cursor-pointer"
            >
              Evet
            </button>
            <button
              onClick={closeModal}
              className="w-20 bg-slate-500 text-white py-2 px-4 rounded-md border-none cursor-pointer"
            >
              Hayır
            </button>
          </div>
        </form>
      );
    }
    switch (modal.table) {
      case "urunler":
        return (
          <ProductForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "market-urunleri":
        return (
          <ProductMarketForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "kategoriler":
        return (
          <CategoryForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "adminler":
        return (
          <AdminForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "kullanicilar":
        return <UserForm type={modal.type} data={modal.data} />;
      case "markalar":
        return (
          <BrandForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "marketler":
        return (
          <MarketForm
            type={modal.type}
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      case "market-bilgileri":
        return <MarketInfo type="update" data={modal.data} />;
      case "profil":
        return (
          <ProfilForm
            type="update"
            data={modal.data}
            closeModal={closeModal}
            onSuccess={onSuccess}
          />
        );
      default:
        return (
          <span className="text-center block p-4">
            Bu tablo için form bulunamadı.
          </span>
        );
    }
  };

  return (
    <>
      <button
        className={`w-7 h-7 flex items-center justify-center rounded-lg
           cursor-pointer ${bgColor}`}
        onClick={() => setOpen(true)}
      >
        <IconComponent size={20} />
      </button>
      <AnimatePresence>
        {open && (
          <div className="w-screen h-screen fixed left-0 top-0 z-50 flex items-center justify-center">
            <motion.div
              className="bg-white p-6 rounded-lg fixed z-20 w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%]"
              initial={{ opacity: 0, scale: 0.8, y: -50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Form />
              <div
                onClick={() => setOpen(false)}
                className="absolute top-7 right-6 cursor-pointer"
              >
                <RxCross2 size={22} />
              </div>
            </motion.div>
            <motion.div
              onClick={() => setOpen(false)}
              className="fixed top-0 left-0 h-full w-full bg-black opacity-50 cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            ></motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FormModal;
