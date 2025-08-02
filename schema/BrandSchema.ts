import * as Yup from "yup";

export const BrandSchema = Yup.object().shape({
  brandName: Yup.string()
    .min(3, "Marka adı en az 3 karakterli olmalı")
    .required("Marka adı alanı girilmesi zorunludur"),
  brandImage: Yup.mixed<File>()
    .required("Marka resmi alanı girilmesi zorunludur")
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
});
