"use client";
import React, { useState, useEffect, ChangeEvent } from "react";
import { useFormik, FormikHelpers } from "formik";
import { Brand, BrandFormValues } from "@/types/type";
import { BrandSchema } from "@/schema/BrandSchema";
import { useDispatch } from "react-redux";
import { addBrand, updateBrand } from "@/store/slices/brandSlice";
import axios from "axios";
import { toast } from "react-toastify";
import InputField from "../InputField";
import Image from "next/image";

// URL'yi gerçek bir dosyaya çeviren yardımcı fonksiyon
const urlToFile = async (
  url: string,
  filename: string,
  mimeType: string
): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
};

const BrandForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "create" | "update";
  data?: Brand;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const formik = useFormik<BrandFormValues>({
    initialValues: {
      brandName: data?.brandName || "",
      brandImage: null,
    },
    validationSchema: BrandSchema,
    onSubmit: async (
      values: BrandFormValues,
      actions: FormikHelpers<BrandFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("brandName", values.brandName);

        if (imageFile) {
          formData.append("brandImage", imageFile);
        } else if (data?.brandImage?.public_id) {
          formData.append("existingImage", data.brandImage.public_id);
        }

        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/brands",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(addBrand(response.data.brand));
          toast.success("Marka başarıyla eklendi");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/brands/${data.id}`,
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(updateBrand(response.data.brand));
          toast.success("Marka başarıyla güncellendi");
        }

        actions.resetForm();
        closeModal();
        onSuccess?.();
      } catch (error) {
        console.error("Marka işlemi başarısız:", error);
        toast.error("Bir hata oluştu");
      }
    },
  });

  // Güncelleme modunda eski resmi File nesnesine çevir
  useEffect(() => {
    const loadExistingImage = async () => {
      if (type === "update" && data?.brandImage?.url) {
        const file = await urlToFile(
          data.brandImage.url,
          "brand-image.jpg",
          "image/jpeg"
        );
        setImageFile(file);
        setImagePreview(data.brandImage.url);
        formik.setFieldValue("brandImage", file);
      }
    };
    loadExistingImage();
  }, [type, data]);

  // Yeni resim seçilince
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("brandImage", file);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">
        {type === "create" ? "Marka Ekle" : "Markayı Güncelle"}
      </h1>
      <form onSubmit={formik.handleSubmit} className="flex flex-col">
        <div className="relative w-full h-40 mb-4">
          <label htmlFor="brand-image-upload">
            <div className="w-full h-full rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer transition hover:border-blue-400 hover:bg-blue-50 relative group">
              {imagePreview ? (
                <>
                  <Image
                    src={imagePreview}
                    alt="Brand Image"
                    fill
                    className="object-contain w-full h-full p-4"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex justify-center items-center text-white text-sm font-medium transition">
                    Değiştir
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <svg
                    className="w-10 h-10 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <p className="text-sm">Logo Yükle</p>
                </div>
              )}
            </div>
          </label>
          <input
            id="brand-image-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            onBlur={() => formik.setFieldTouched("brandImage", true)}
          />
        </div>
        {formik.touched.brandImage && formik.errors.brandImage && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.brandImage as string}
          </span>
        )}
        <div className="mb-4">
          <label htmlFor="brandName" className="text-sm mb-1 block">
            Marka Adı
          </label>
          <InputField
            name="brandName"
            type="text"
            value={formik.values.brandName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.brandName && formik.errors.brandName && (
            <span className="text-xs text-red-900">
              {formik.errors.brandName}
            </span>
          )}
        </div>
        <button
          type="submit"
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end rounded-md cursor-pointer"
        >
          {type === "create" ? "Marka Ekle" : "Markayı Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default BrandForm;
