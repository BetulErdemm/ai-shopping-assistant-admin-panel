import React, { ChangeEvent, useEffect, useState } from "react";
import { Product, ProductFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import { ProductSchema } from "@/schema/ProductSchema";
import InputField from "../InputField";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { setBrands, setError, setLoading } from "@/store/slices/brandSlice";
import axios from "axios";
import {
  setCategories,
  setCategoryError,
  setCategoryLoading,
} from "@/store/slices/categorySlice";
import { addProduct, updateProduct } from "@/store/slices/productSlice";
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

const ProductForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "create" | "update";
  data?: Product;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [brandOptins, setBrandOptions] = useState<
    { id: number; name: string }[]
  >([]);
  const [categoryOptions, setCategoryOptions] = useState<
    { id: number; name: string }[]
  >([]);

  const fetchBrands = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/brands");
      dispatch(setBrands(response.data.brands));
      dispatch(setError(null));
      const formattedBrands = response.data.brands.map((brand: any) => ({
        id: brand.id,
        name: `${brand.brandName}`,
      }));
      setBrandOptions(formattedBrands);
    } catch (error) {
      dispatch(setError("Markalar alınırken hata oluştu."));
      console.error("Markalar alınırken hata:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchCategories = async () => {
    try {
      dispatch(setLoading(true));
      const response = await axios.get("http://localhost:8080/api/categories");
      dispatch(setCategories(response.data));
      dispatch(setCategoryError(null));
      const formattedCategories = response.data.map((category: any) => ({
        id: category.id,
        name: `${category.categoryName}`,
      }));
      setCategoryOptions(formattedCategories);
    } catch (error) {
      dispatch(setCategoryError("Kategoriler alınırken hata oluştu."));
      console.error("Kategoriler alınırken hata:", error);
    } finally {
      dispatch(setCategoryLoading(false));
    }
  };

  useEffect(() => {
    fetchBrands();
    fetchCategories();
  }, [dispatch]);

  useEffect(() => {
    // Veri çekildikten sonra Formik'in initialValues'ini güncelle
    if (categoryOptions.length > 0 && brandOptins.length > 0 && data) {
      formik.setValues({
        productName: data?.productName || "",
        productImage: null,
        productContents: data?.productContents || "",
        categoryId: data?.categoryId || 0,
        categoryName: data?.categoryId
          ? categoryOptions.find((category) => category.id === data.categoryId)
              ?.name
          : "",
        brandId: data?.brandId || 0,
        brandName: data?.brandId
          ? brandOptins.find((brand) => brand.id === data.brandId)?.name
          : "",
        productGr: data?.productGr || 0,
      });
    }
  }, [categoryOptions, brandOptins, data]);

  const formik = useFormik<ProductFormValues>({
    initialValues: {
      productName: data?.productName || "",
      productImage: null,
      productContents: data?.productContents || "",
      categoryId: data?.categoryId || 0,
      categoryName: data?.categoryId
        ? categoryOptions.find((category) => category.id === data.categoryId)
            ?.name
        : "",
      brandId: data?.brandId || 0,
      brandName: data?.brandId
        ? brandOptins.find((brand) => brand.id === data.brandId)?.name
        : "",
      productGr: data?.productGr || 0,
    },
    validationSchema: ProductSchema,
    onSubmit: async (
      values: ProductFormValues,
      actions: FormikHelpers<ProductFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("productName", values.productName);
        formData.append("productContents", values.productContents);
        formData.append("categoryId", Number(values.categoryId).toString());
        formData.append("brandId", Number(values.brandId).toString());
        formData.append("productGr", values.productGr.toString());
        if (imageFile) {
          formData.append("productImage", imageFile);
        } else if (data?.productImage?.public_id) {
          formData.append("existingImage", data.productImage.public_id);
        }
        console.log("Product Name:", values.productName);
        console.log("Product Contents:", values.productContents);
        console.log("Category ID:", values.categoryId);
        console.log("Brand ID:", values.brandId);
        console.log("Product Gr:", values.productGr);
        console.log("Image File:", imageFile);
        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/products",
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );
          console.log(response);
          dispatch(addProduct(response.data.product));
          toast.success("Ürün başarıyla eklendi");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/products/${data.id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );
          console.log(response.data);
          dispatch(updateProduct(response.data.product));
          toast.success("Ürün başarıyla güncellendi.");
        }
        actions.resetForm();
        closeModal();
        onSuccess?.();
      } catch (error) {
        console.error("Ürün işlemi başarısız:", error);
        toast.error("Bir hata oluştu");
      }
    },
  });

  useEffect(() => {
    const loadExistingImage = async () => {
      if (type === "update" && data?.productImage?.url) {
        const file = await urlToFile(
          data.productImage.url,
          "product-image.jpg",
          "image/jpeg"
        );
        setImageFile(file);
        setImagePreview(data.productImage.url);
        formik.setFieldValue("productImage", file);
      }
    };
    loadExistingImage();
  }, [type, data]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("productImage", file);
    }
  };

  const productFormItems = [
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
      label: "İçindekiler",
      name: "productContents",
      type: "text",
      value: formik.values.productContents,
      error: formik.errors.productContents,
      touched: formik.touched.productContents,
      onChange: formik.handleChange("productContents"),
      onBlur: formik.handleBlur("productContents"),
    },
    {
      id: 3,
      label: "Kategori Adı",
      name: "categoryName",
      type: "select",
      value: formik.values.categoryName,
      error: formik.errors.categoryName,
      touched: formik.touched.categoryName,
      onChange: (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedCategoryId = Number(e.target.value);
        formik.setFieldValue("categoryId", selectedCategoryId);
        formik.setFieldValue("categoryName", e.target.selectedOptions[0].text);
      },
      onBlur: formik.handleBlur("categoryName"),
      options: categoryOptions,
    },
    {
      id: 4,
      label: "Marka Adı",
      name: "brandName",
      type: "select",
      value: formik.values.brandName,
      error: formik.errors.brandName,
      touched: formik.touched.brandName,
      onChange: (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedBrandId = Number(e.target.value);
        formik.setFieldValue("brandId", selectedBrandId);
        formik.setFieldValue("brandName", e.target.selectedOptions[0].text);
      },
      onBlur: formik.handleBlur("brandName"),
      options: brandOptins,
    },
    {
      id: 5,
      label: "Ürün Gramı",
      name: "productGr",
      type: "number",
      value: formik.values.productGr,
      error: formik.errors.productGr,
      touched: formik.touched.productGr,
      onChange: formik.handleChange("productGr"),
      onBlur: formik.handleBlur("productGr"),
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
          {productFormItems.map((product) => (
            <div key={product.id}>
              <label className="text-sm" htmlFor={product.name}>
                {product.label}
              </label>
              {product.name === "categoryName" ? (
                <>
                  <select
                    name="categoryId"
                    value={formik.values.categoryId || ""}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                      const selectedCategoryId = Number(e.target.value);
                      formik.setFieldValue("categoryId", selectedCategoryId);
                      formik.setFieldValue(
                        "categoryName",
                        e.target.selectedOptions[0].text
                      );
                    }}
                    onBlur={product.onBlur}
                    className="w-full border mt-1 border-gray-300 rounded-md px-3 py-[7px] text-sm"
                  >
                    <option value="">Kategori Seç</option>
                    {product.options?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </>
              ) : product.name === "brandName" ? (
                <>
                  <select
                    name="brandId"
                    value={formik.values.brandId || ""}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                      const selectedBrandId = Number(e.target.value);
                      formik.setFieldValue("brandId", selectedBrandId);
                      formik.setFieldValue(
                        "brandName",
                        e.target.selectedOptions[0].text
                      );
                    }}
                    onBlur={product.onBlur}
                    className="w-full border mt-1 border-gray-300 rounded-md px-3 py-[7px] text-sm"
                  >
                    <option value="">Marka Seç</option>
                    {product.options?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <InputField
                    type={product.type}
                    value={product.value}
                    name={product.name}
                    onChange={
                      product.onChange as React.ChangeEventHandler<HTMLInputElement>
                    }
                    onBlur={product.onBlur}
                  />
                  <span className="text-xs text-red-900">
                    {product.touched && product.error ? product.error : ""}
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
          {type === "create" ? "Ürün Ekle" : "Ürün Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
