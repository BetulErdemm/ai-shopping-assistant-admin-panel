"use client";
import Image from "next/image";
import { MarketSchema } from "@/schema/MarketSchema";
import { Market, MarketFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import React, { useState, ChangeEvent, useEffect } from "react";
import InputField from "../InputField";
import { setAdmins, setError, setLoading } from "@/store/slices/adminSlice";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addMarket, updateMarket } from "@/store/slices/marketSlice";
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

const MarketForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "create" | "update";
  data?: Market;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [adminOptions, setAdminOptions] = useState<
    { id: number; name: string }[]
  >([]);

  const fetchAdmins = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/admin/get");
      dispatch(setAdmins(response.data));
      dispatch(setError(null));
      const formattedAdmins = response.data.map((admin: any) => ({
        id: admin.id,
        name: `${admin.name} ${admin.surname}`,
      }));
      setAdminOptions(formattedAdmins);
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

  const formik = useFormik<MarketFormValues>({
    initialValues: {
      marketImage: null,
      marketName: data?.marketName || "",
      marketLocation: data?.marketLocation || "",
      adminId: data?.adminId || 0, // Burada adminId'yi kullanmalısınız
      adminName: data?.adminId
        ? adminOptions.find((admin) => admin.id === data.adminId)?.name
        : "", // adminName'i seçili admin'e göre ayarlayın
      marketPhone: data?.marketPhone || "",
    },
    validationSchema: MarketSchema,
    onSubmit: async (
      values: MarketFormValues,
      actions: FormikHelpers<MarketFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("marketName", values.marketName);
        formData.append("marketLocation", values.marketLocation || "");
        formData.append("adminId", values.adminId.toString()); // Burada adminId kullanmalısınız
        formData.append("marketPhone", values.marketPhone);
        if (imageFile) {
          formData.append("marketImage", imageFile);
        } else if (data?.marketImage.public_id) {
          formData.append("existingImage", data.marketImage.public_id);
        }
        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/markets",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(addMarket(response.data.market));
          toast.success("Market başarıyla eklendi");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/markets/${data.id}`,
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(updateMarket(response.data.market));
          toast.success("Market başarıyla güncellendi.");
        }
        actions.resetForm();
        closeModal();
        onSuccess?.();
      } catch (error) {
        console.error("Admin işlemi başarısız:", error);
        toast.error("Bir hata oluştu");
      }
    },
  });

  useEffect(() => {
    const loadExistingImage = async () => {
      if (type === "update" && data?.marketImage?.url) {
        const file = await urlToFile(
          data.marketImage.url,
          "market-image.jpg",
          "image/jpeg"
        );
        setImageFile(file);
        setImagePreview(data.marketImage.url);
        formik.setFieldValue("marketImage", file);
      }
    };
    loadExistingImage();
  }, [type, data]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("marketImage", file);
    }
  };

  const marketFormItems = [
    {
      id: 1,
      label: "Market Adı",
      name: "marketName",
      type: "text",
      value: formik.values.marketName,
      error: formik.errors.marketName,
      touched: formik.touched.marketName,
      onChange: formik.handleChange("marketName"),
      onBlur: formik.handleBlur("marketName"),
    },
    {
      id: 2,
      label: "Konumu",
      name: "marketLocation",
      type: "text",
      value: formik.values.marketLocation,
      error: formik.errors.marketLocation,
      touched: formik.touched.marketLocation,
      onChange: formik.handleChange("marketLocation"),
      onBlur: formik.handleBlur("marketLocation"),
    },
    {
      id: 3,
      label: "Telefon Numarası",
      name: "marketPhone",
      type: "text",
      value: formik.values.marketPhone,
      error: formik.errors.marketPhone,
      touched: formik.touched.marketPhone,
      onChange: formik.handleChange("marketPhone"),
      onBlur: formik.handleBlur("marketPhone"),
    },
    {
      id: 4,
      label: "Admin",
      name: "adminName",
      type: "select",
      value: formik.values.adminName,
      error: formik.errors.adminName,
      touched: formik.touched.adminName,
      onChange: (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedAdminId = Number(e.target.value);
        formik.setFieldValue("adminId", selectedAdminId); // Admin ID'yi kaydediyoruz
        formik.setFieldValue("adminName", e.target.selectedOptions[0].text); // Admin adını kaydediyoruz
      },
      onBlur: formik.handleBlur("adminName"),
      options: adminOptions,
    },
  ];

  console.log(adminOptions);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">
        {type === "create" ? "Market Ekle" : "Marketi Güncelle"}
      </h1>
      <form className="flex flex-col" onSubmit={formik.handleSubmit}>
        <div className="relative w-full h-40 mb-4">
          <label htmlFor="market-image-upload">
            <div className="w-full h-full rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer transition hover:border-blue-400 hover:bg-blue-50 relative group">
              {imagePreview ? (
                <>
                  <Image
                    src={imagePreview}
                    alt="Market Logosu"
                    className="object-contain w-full h-full p-4"
                    fill
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm font-medium transition">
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
            id="market-image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            onBlur={() => formik.setFieldTouched("marketImage", true)}
            className="hidden"
          />
        </div>
        {formik.touched.marketImage && formik.errors.marketImage && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.marketImage}
          </span>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
          {marketFormItems.map((item) => (
            <div key={item.id}>
              <label className="text-sm" htmlFor={item.name}>
                {item.label}
              </label>
              {item.name === "adminName" ? (
                <>
                  <select
                    name={item.name}
                    value={formik.values.adminId || ""} // adminId'yi value olarak kullan
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                      const selectedAdminId = Number(e.target.value);
                      formik.setFieldValue("adminId", selectedAdminId); // Admin ID'yi kaydediyoruz
                      formik.setFieldValue(
                        "adminName",
                        e.target.selectedOptions[0].text
                      ); // Admin adını kaydediyoruz
                    }}
                    onBlur={item.onBlur}
                    className="w-full border mt-1 border-gray-300 rounded-md px-3 py-[7px] text-sm"
                  >
                    <option value="">Admin Seç</option>
                    {item.options?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-xs text-red-900">
                    {item.touched && item.error ? item.error : ""}
                  </span>
                </>
              ) : (
                <>
                  <InputField
                    type={item.type}
                    value={item.value}
                    name={item.name}
                    onChange={
                      item.onChange as React.ChangeEventHandler<HTMLInputElement>
                    } // Bu satırı ekledik
                    onBlur={item.onBlur}
                  />
                  <span className="text-xs text-red-900">
                    {item.touched && item.error ? item.error : ""}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
        <button
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
          type="submit"
        >
          {type === "create" ? "Market Ekle" : "Market Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default MarketForm;
