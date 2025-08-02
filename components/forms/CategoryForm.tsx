"use client";
import Image from "next/image";
import React, { useState, ChangeEvent, useEffect } from "react";
import InputField from "../InputField";
import { Category, CategoryFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import { CategorySchema } from "@/schema/CategorySchema";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addCategory, updateCategory } from "@/store/slices/categorySlice";
import { toast } from "react-toastify";

const urlToFile = async (
  url: string,
  filename: string,
  mimeType: string
): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
};

const CategoryForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "create" | "update";
  data?: Category;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const formik = useFormik<CategoryFormValues>({
    initialValues: {
      categoryName: data?.categoryName || "",
      categoryImage: null,
    },
    validationSchema: CategorySchema,
    onSubmit: async (
      values: CategoryFormValues,
      actions: FormikHelpers<CategoryFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("categoryName", values.categoryName);
        if (imageFile) {
          formData.append("categoryImage", imageFile);
        } else if (data?.categoryImage?.public_id) {
          formData.append("existingImage", data.categoryImage.public_id);
        }
        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/categories",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(addCategory(response.data.category));
          console.log(response.data);
          toast.success("Kategori başarıyla eklendi.");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/categories/${data.id}`,
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(updateCategory(response.data.category));
          toast.success("Kategori basşarıyla güncellendi.");
        }
        actions.resetForm();
        closeModal();
        onSuccess?.();
      } catch (error) {
        console.error("Kategori işlemi başarısız:", error);
        toast.error("Bir hata oluştu");
      }
    },
  });

  useEffect(() => {
    const loadExistingImage = async () => {
      if (type === "update" && data?.categoryImage.url) {
        const file = await urlToFile(
          data.categoryImage.url,
          "category-image.jpg",
          "image/jpeg"
        );
        setImageFile(file);
        setImagePreview(data.categoryImage.url);
        formik.setFieldValue("categoryImage", file);
      }
    };
    loadExistingImage();
  }, [type, data]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("categoryImage", file);
    }
  };

  return (
    <div className="w-full">
      <h1 className="text-xl font-bold mb-4">
        {type === "create" ? "Kategori Ekle" : "Kategoriyi Güncelle"}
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
        {formik.touched.categoryImage && formik.errors.categoryImage && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.categoryImage as string}
          </span>
        )}
        <div className="mb-4">
          <label htmlFor="categoryName" className="text-sm mb-1 block">
            Kategori Adı
          </label>
          <InputField
            name="categoryName"
            type="text"
            value={formik.values.categoryName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.categoryName && formik.errors.categoryName && (
            <span className="text-xs text-red-900">
              {formik.errors.categoryName}
            </span>
          )}
        </div>
        <button
          type="submit"
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end rounded-md cursor-pointer"
        >
          {type === "create" ? "Kategori Ekle" : "Kategori Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default CategoryForm;
