import * as Yup from "yup";

export const CategorySchema = Yup.object().shape({
  categoryName: Yup.string()
    .min(3, "Kategori adı en az 3 karakterli olmalı")
    .required("Kategori adı alanı girilmesi zorunludur"),
  categoryImage: Yup.mixed<File>()
    .required("Kategori resmi alanı girilmesi zorunludur")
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
