import { SaleProductSchema } from "@/schema/SaleProductSchema";
import { SaleProducts } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import React, { ChangeEvent, useState } from "react";
import InputField from "../InputField";
import Image from "next/image";

const SaleProductForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const onSubmit = async (
    values: SaleProducts,
    actions: FormikHelpers<SaleProducts>
  ) => {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    actions.resetForm();
    setImagePreview(null);
    setImageFile(null);
  };

  const formik = useFormik<SaleProducts>({
    initialValues: {
      id: 0,
      productImage: "",
      productName: "",
      marketName: "",
      regularPrice: 0,
      discountPrice: 0,
      discountRate: 0,
      stockAmount: 0,
      startDate: null,
      endDate: null,
    },
    onSubmit,
    validationSchema: SaleProductSchema,
  });

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("productImage", file);
    }
  };

  const saleProductFormItems = [
    {
      id: 1,
      label: "Ürün Adı",
      name: "productName",
      type: "text",
      value: formik.values.productName,
      error: formik.errors.productName,
      touched: formik.touched.productName,
      onChange: formik.handleChange("productName"),
      onBlur: formik.handleBlur("productName"),
    },
    {
      id: 2,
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
      id: 3,
      label: "Normal Fiyat",
      name: "regularPrice",
      type: "number",
      value: formik.values.regularPrice,
      error: formik.errors.regularPrice,
      touched: formik.touched.regularPrice,
      onChange: formik.handleChange("regularPrice"),
      onBlur: formik.handleBlur("regularPrice"),
    },
    {
      id: 4,
      label: "İndirimli Fiyat",
      name: "discountPrice",
      type: "number",
      value: formik.values.discountPrice,
      error: formik.errors.discountPrice,
      touched: formik.touched.discountPrice,
      onChange: formik.handleChange("discountPrice"),
      onBlur: formik.handleBlur("discountPrice"),
    },
    {
      id: 5,
      label: "İndirim Oranı",
      name: "discountRate",
      type: "number",
      value: formik.values.discountRate,
      error: formik.errors.discountRate,
      touched: formik.touched.discountRate,
      onChange: formik.handleChange("discountRate"),
      onBlur: formik.handleBlur("discountRate"),
    },
    {
      id: 6,
      label: "Stok Miktarı",
      name: "stockAmount",
      type: "number",
      value: formik.values.stockAmount,
      error: formik.errors.stockAmount,
      touched: formik.touched.stockAmount,
      onChange: formik.handleChange("stockAmount"),
      onBlur: formik.handleBlur("stockAmount"),
    },
    {
      id: 7,
      label: "Başlangıç Tarihi",
      name: "startDate",
      type: "date",
      value: formik.values.startDate
        ? new Date(formik.values.startDate).toISOString().split("T")[0]
        : "",
      error: formik.errors.startDate,
      touched: formik.touched.startDate,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        const dateValue = e.target.value ? new Date(e.target.value) : null;
        formik.setFieldValue("startDate", dateValue);
      },
      onBlur: formik.handleBlur("startDate"),
    },
    {
      id: 8,
      label: "Bitiş Tarihi",
      name: "endDate",
      type: "date",
      value: formik.values.endDate
        ? new Date(formik.values.endDate).toISOString().split("T")[0]
        : "",
      error: formik.errors.endDate,
      touched: formik.touched.endDate,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        const dateValue = e.target.value ? new Date(e.target.value) : null;
        formik.setFieldValue("endDate", dateValue);
      },
      onBlur: formik.handleBlur("endDate"),
    },
  ];
  return (
    <div>
      <h1 className="text-xl font-bold my-4">
        {type === "create" ? "Ürün Ekle" : "Ürünü Güncelle"}
      </h1>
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
        {formik.touched.productImage && formik.errors.productImage && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.productImage}
          </span>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
          {saleProductFormItems.map((product) => (
            <div key={product.id}>
              <label className="text-sm" htmlFor={product.name}>
                {product.label}
              </label>
              <InputField
                type={product.type}
                value={product.value}
                name={product.name}
                onChange={product.onChange}
                onBlur={product.onBlur}
              />
              <span className="text-xs text-red-900">
                {product.touched && product.error ? product.error : ""}
              </span>
            </div>
          ))}
        </div>
        <button
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
          type="submit"
        >
          {type === "create" ? "Ürün Ekle" : "Ürünü Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default SaleProductForm;
