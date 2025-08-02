import { MarketSchema } from "@/schema/MarketSchema";
import { Market } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import Image from "next/image";
import React, { ChangeEvent, useState } from "react";
import InputField from "../InputField";

const MarketInfo = ({ type, data }: { type: "update"; data?: any }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const onSubmit = async (values: Market, actions: FormikHelpers<Market>) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    actions.resetForm();
    setImagePreview(null);
    setImageFile(null);
  };

  const formik = useFormik<Market>({
    initialValues: {
      id: 0,
      marketImage: "",
      marketName: "",
      marketLocation: "",
      marketPhone: "",
      adminName: "",
    },
    onSubmit,
    validationSchema: MarketSchema,
  });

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
      label: "Market Konumu",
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
      label: "Admin Adı",
      name: "adminName",
      type: "text",
      value: formik.values.adminName,
      error: formik.errors.adminName,
      touched: formik.touched.adminName,
      onChange: formik.handleChange("adminName"),
      onBlur: formik.handleBlur("adminName"),
    },
  ];
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Market Bilgileri Güncelle</h1>
      <form className="flex flex-col" action="" onSubmit={formik.handleSubmit}>
        <div className="relative w-full h-36 mb-4">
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
                  <p className="text-sm">Resim Yükle</p>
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
          {marketFormItems.map((market) => (
            <div key={market.id}>
              <label className="text-sm" htmlFor={market.name}>
                {market.label}
              </label>
              <InputField
                type={market.type}
                value={market.value}
                name={market.name}
                onChange={market.onChange}
                onBlur={market.onBlur}
              />
              <span className="text-xs text-red-900">
                {market.touched && market.error ? market.error : ""}
              </span>
            </div>
          ))}
        </div>
        <button
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
          type="submit"
        >
          Güncelle
        </button>
      </form>
    </div>
  );
};

export default MarketInfo;
