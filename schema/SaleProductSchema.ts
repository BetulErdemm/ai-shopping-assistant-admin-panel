import * as Yup from "yup";

export const SaleProductSchema = Yup.object().shape({
  productName: Yup.string()
    .min(2, "Ürün adı en az 2 karakterli olmalı")
    .required("Ürün adı alanı girilmesi zorunludur"),
  productImage: Yup.mixed<File>()
    .required("Ürün resmi alanı girilmesi zorunludur")
    .test("fileSize", "Resim dosyasının boyutu 2MB'yi geçemez", (value) => {
      return value && value.size <= 2 * 1024 * 1024; // Maksimum 2MB
    })
    .test(
      "fileType",
      "Yalnızca .jpg, .jpeg, .png uzantılı dosyalar kabul edilir",
      (value) => {
        return (
          value &&
          (value.type === "image/jpeg" ||
            value.type === "image/png" ||
            value.type === "image/jpg")
        );
      }
    ),
  marketName: Yup.string()
    .min(2, "Ürün adı en az 2 karakterli olmalı")
    .required("Ürün adı alanı girilmesi zorunludur"),
  regularPrice: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .positive("Normal fiyatı pozitif bir değer olmalıdır")
    .required("Normal fiyat alanı girilmesi zorunludur"),
  discountPrice: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .positive("İndirimli fiyat pozitif bir değer olmalıdır")
    .required("İndirimli fiyat alanı girilmesi zorunludur"),
  discountRate: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .positive("İndirim yüzdesi pozitif bir değer olmalıdır")
    .required("İndirim yüzdesi alanı girilmesi zorunludur"),
  stockAmount: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .integer("Stok miktarı tam sayı olmalıdır")
    .positive("Stok miktarı pozitif bir değer olmalıdır")
    .required("Stok miktarı alanı girilmesi zorunludur"),
  startDate: Yup.date().nullable().required("Başlangıç tarihi zorunludur."),
  endDate: Yup.date().nullable().required("Bitiş tarihi zorunludur."),
});
