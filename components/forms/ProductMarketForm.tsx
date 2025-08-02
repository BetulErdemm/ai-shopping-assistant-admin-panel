import React, { useEffect, useState, ChangeEvent } from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { ProductMarketSchema } from "@/schema/ProductMarketSchema";
import { toast } from "react-toastify";
import {
  addProductMarket,
  updateProductMarket,
} from "@/store/slices/productMarketSlice";
import {
  setProductError,
  setProductLoading,
  setProducts,
} from "@/store/slices/productSlice";
import InputField from "../InputField";
import { ProductMarket } from "@/types/type";

type FormValues = {
  productId: number;
  productName: string;
  marketId: number;
  marketName: string;
  regularPrice: number;
  discountPrice: number | null | string;
  discountRate: number | null | string;
  stockAmount: number;
  startDate: Date | null;
  endDate: Date | null;
};

type ProductOption = {
  id: number;
  name: string;
};

type Props = {
  type: "create" | "update";
  data?: ProductMarket;
  closeModal: () => void;
  onSuccess?: () => void;
};

const ProductMarketForm: React.FC<Props> = ({
  type,
  data,
  closeModal,
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const adminId = useSelector((state: RootState) => state.auth.admin?.id);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);
  const [marketNameByAdmin, setMarketNameByAdmin] = useState<string>("");
  const [marketIdByAdmin, setMarketIdByAdmin] = useState<number>(0);

  useEffect(() => {
    const fetchMarketName = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/markets/getAdminMarket`,
          { withCredentials: true }
        );
        console.log(res.data.data.marketName);
        setMarketIdByAdmin(res.data.data?.id);
        if (res.data.success && res.data.data?.marketName) {
          setMarketNameByAdmin(res.data.data.marketName);
        }
        console.log(marketNameByAdmin);
      } catch (error) {
        console.error("Market adı alınamadı:", error);
      }
    };

    const fetchProducts = async () => {
      try {
        dispatch(setProductLoading(true));
        const res = await axios.get("http://localhost:8080/api/products");
        dispatch(setProducts(res.data));
        const formatted = res.data.map((p: any) => ({
          id: p.id,
          name: p.productName,
        }));
        setProductOptions(formatted);
      } catch (error) {
        dispatch(setProductError("Ürünler alınamadı."));
        console.error(error);
      } finally {
        dispatch(setProductLoading(false));
      }
    };

    fetchMarketName();
    fetchProducts();
  }, [adminId, dispatch]);

  const formik = useFormik<FormValues>({
    initialValues: {
      productId: data?.productId || 0,
      productName: data?.Product.productName || "",
      marketId: marketIdByAdmin || 0,
      marketName: marketNameByAdmin || "",
      regularPrice: data?.regularPrice || 0,
      discountPrice: data?.discountPrice || null, // handle as empty string if null
      discountRate: data?.discountRate || null, // handle as empty string if null
      stockAmount: data?.stockAmount || 0,
      startDate: data?.startDate ? new Date(data.startDate) : null,
      endDate: data?.endDate ? new Date(data.endDate) : null,
    },
    enableReinitialize: true,
    validationSchema: ProductMarketSchema,
    onSubmit: async (values) => {
      try {
        // Request data
        const requestData: any = {
          productId: values.productId,
          marketId: values.marketId,
          regularPrice: values.regularPrice,
          stockAmount: values.stockAmount,
        };

        // Start Date varsa string'e çevirip ekle
        if (values.startDate) {
          requestData.startDate = values.startDate.toISOString().split("T")[0];
        }

        // End Date varsa string'e çevirip ekle
        if (values.endDate) {
          requestData.endDate = values.endDate.toISOString().split("T")[0];
        }

        // discountPrice sadece boş değilse ekle
        if (
          values.discountPrice !== null &&
          values.discountPrice !== undefined &&
          values.discountPrice !== ""
        ) {
          requestData.discountPrice = values.discountPrice;
        }

        // discountRate sadece boş değilse ekle
        if (
          values.discountRate !== null &&
          values.discountRate !== undefined &&
          values.discountRate !== ""
        ) {
          requestData.discountRate = values.discountRate;
        }

        console.log("Request Data:", requestData); // Log the request data

        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/productMarket",
            requestData,
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          console.log("Response Data:", response.data); // Log the response data
          dispatch(addProductMarket(response.data));
          toast.success("Ürün başarıyla eklendi.");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/productMarket/${data.id}`,
            requestData,
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          console.log("Response Data:", response.data); // Log the response data
          dispatch(updateProductMarket(response.data));
          toast.success("Ürün başarıyla güncellendi.");
        }

        onSuccess?.();
        closeModal();
      } catch (err) {
        console.error("Hata oluştu:", err); // Log the error
        if (err) {
          console.error("Server Response:", err); // Log the server's response error message
        }
        toast.error("Bir hata oluştu.");
      }
    },
  });

  const saleProductFormItems = [
    {
      id: 1,
      label: "Ürün Adı",
      name: "productName",
      type: "select",
      value: formik.values.productName,
      error: formik.errors.productName,
      touched: formik.touched.productName,
      onChange: (e: ChangeEvent<HTMLSelectElement>) => {
        const selectedProductId = Number(e.target.value);
        formik.setFieldValue("productId", selectedProductId);
        formik.setFieldValue("productName", e.target.selectedOptions[0].text);
      },
      options: productOptions,
    },
    {
      id: 2,
      label: "Market Adı",
      name: "marketName",
      type: "text",
      value: formik.values.marketName,
      error: formik.errors.marketName,
      touched: formik.touched.marketName,
      onChange: formik.handleChange,
      disabled: true,
    },
    {
      id: 3,
      label: "Normal Fiyat",
      name: "regularPrice",
      type: "number",
      value: formik.values.regularPrice,
      error: formik.errors.regularPrice,
      touched: formik.touched.regularPrice,
      onChange: formik.handleChange,
    },
    {
      id: 4,
      label: "İndirimli Fiyat",
      name: "discountPrice",
      type: "number",
      value: formik.values.discountPrice ?? "",
      error: formik.errors.discountPrice,
      touched: formik.touched.discountPrice,
      onChange: formik.handleChange,
    },
    {
      id: 5,
      label: "İndirim Oranı",
      name: "discountRate",
      type: "number",
      value: formik.values.discountRate ?? "",
      error: formik.errors.discountRate,
      touched: formik.touched.discountRate,
      onChange: formik.handleChange,
    },
    {
      id: 6,
      label: "Stok Miktarı",
      name: "stockAmount",
      type: "number",
      value: formik.values.stockAmount,
      error: formik.errors.stockAmount,
      touched: formik.touched.stockAmount,
      onChange: formik.handleChange,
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
    },
  ];

  useEffect(() => {
    if (data && productOptions.length > 0) {
      const matchedProduct = productOptions.find(
        (p) => p.id === data.productId
      );
      if (matchedProduct) {
        formik.setFieldValue("productId", matchedProduct.id);
        formik.setFieldValue("productName", matchedProduct.name);
      }
    }
  }, [data, productOptions]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        {type === "create" ? "Ürün Ekle" : "Ürün Güncelle"}
      </h2>
      <form
        onSubmit={formik.handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {saleProductFormItems.map((item) => (
          <div key={item.id}>
            <label>{item.label}</label>
            {item.type === "select" ? (
              <select
                name={item.name}
                value={formik.values.productId}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                  const selectedProductId = Number(e.target.value);
                  const selectedProductName =
                    e.target.selectedOptions[0]?.text || "";
                  formik.setFieldValue("productId", selectedProductId);
                  formik.setFieldValue("productName", selectedProductName);
                }}
                className="w-full border mt-1 border-gray-300 rounded-md px-3 py-[7px] text-sm outline-none"
              >
                <option value="">Ürün Seç</option>
                {item.options?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            ) : (
              <InputField
                name={item.name}
                value={item.value}
                onChange={
                  item.onChange as React.ChangeEventHandler<HTMLInputElement>
                }
                type={item.type}
                disabled={item.disabled}
              />
            )}
            {item.error && item.touched && (
              <div className="text-red-600 text-sm">{item.error}</div>
            )}
          </div>
        ))}
        <div className="flex justify-between mt-4">
          <button
            className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
            type="submit"
          >
            {type === "create" ? "Ekle" : "Güncelle"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductMarketForm;
