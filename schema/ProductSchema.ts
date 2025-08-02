import * as Yup from "yup";

export const ProductSchema = Yup.object().shape({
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
  productContents: Yup.string()
    .min(5, "İçindekiler alanı en az 5 karakter olmalı")
    .required("İçindekiler alanı girilmesi zorunludur"),
  categoryId: Yup.string().required("Kategori adı alanı girilmesi zorunludur"),
  brandId: Yup.string().required("Marka adı alanı girilmesi zorunludur"),
  productGr: Yup.number()
    .typeError("Lütfen sayısal bir değer giriniz")
    .positive("Ürün gramı pozitif bir değer olmalıdır")
    .required("Ürün gramı alanı girilmesi zorunludur"),
});
