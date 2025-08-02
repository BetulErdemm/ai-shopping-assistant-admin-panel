import * as Yup from "yup";

export const ProductMarketSchema = Yup.object().shape({
  productId: Yup.number()
    .typeError("Ürün adı alanı girilmesi zorunludur")
    .required("Ürün adı alanı girilmesi zorunludur"),
  marketId: Yup.number()
    .typeError("Market adı alanı girilmesi zorunludur")
    .required("Market adı alanı girilmesi zorunludur"),
  regularPrice: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .positive("Normal fiyatı pozitif bir değer olmalıdır")
    .required("Normal fiyat alanı girilmesi zorunludur"),
  discountPrice: Yup.number().nullable(),
  discountRate: Yup.number().nullable(),
  stockAmount: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .integer("Stok miktarı tam sayı olmalıdır")
    .positive("Stok miktarı pozitif bir değer olmalıdır")
    .required("Stok miktarı alanı girilmesi zorunludur"),
  startDate: Yup.date().nullable(),
  endDate: Yup.date().nullable(),
});
