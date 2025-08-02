import * as Yup from "yup";

export const MarketSchema = Yup.object().shape({
  marketName: Yup.string()
    .min(2, "Market adı en az 2 karakterli olmalı")
    .required("Market adı alanı girilmesi zorunludur"),

  marketImage: Yup.mixed<File>()
    .nullable()
    .test("fileSize", "Resim dosyasının boyutu 2MB'yi geçemez", (value) => {
      if (!value) return true; // zorunlu değilse boş geçilebilir
      return value.size <= 2 * 1024 * 1024;
    })
    .test(
      "fileType",
      "Yalnızca .jpg, .jpeg, .png uzantılı dosyalar kabul edilir",
      (value) => {
        if (!value) return true;
        return (
          value.type === "image/jpeg" ||
          value.type === "image/png" ||
          value.type === "image/jpg"
        );
      }
    ),

  adminId: Yup.number().required("Admin seçimi yapılmalıdır"),
  marketLocation: Yup.string().required("Market konumu zorunludur"),
  marketPhone: Yup.string()
    .matches(
      /^(\+?\d{1,4}[-.\s]?)?\d{10}$/,
      "Geçerli bir telefon numarası girin"
    )
    .required("Telefon numarası zorunludur"),
});
