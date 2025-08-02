import * as Yup from "yup";

export const AdminSchema = Yup.object({
  name: Yup.string()
    .min(2, "İsim en az 2 karakter olmalıdır")
    .max(50, "İsim en fazla 50 karakter olmalıdır")
    .required("İsim alanı zorunludur"),
  surname: Yup.string()
    .min(2, "Soyisim en az 2 karakter olmalıdır")
    .max(50, "Soyisim en fazla 50 karakter olmalıdır")
    .required("Soyisim alanı zorunludur"),
  username: Yup.string()
    .min(4, "Kullanıcı adı en az 4 karakter olmalıdır")
    .max(30, "Kullanıcı adı en fazla 30 karakter olmalıdır")
    .required("Kullanıcı adı alanı zorunludur"),
  email: Yup.string()
    .email("Geçerli bir e-posta adresi girin")
    .required("E-posta adresi alanı zorunludur"),
  password: Yup.string()
    .required("Şifre alanı zorunludur")
    .min(8, "Şifre en az 8 karakter olmalıdır")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.]).+$/,
      "Şifre en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir."
    ),
  confirmPassword: Yup.string()
    .required("Tekrar şifre alanı zorunludur")
    .oneOf([Yup.ref("password")], "Şifreler eşleşmelidir"),
  phoneNumber: Yup.string()
    .matches(
      /^(\+?\d{1,4}[-.\s]?)?\d{10}$/,
      "Geçerli bir telefon numarası girin"
    )
    .required("Telefon numarası zorunludur"),
  profilePic: Yup.mixed<File>()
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
  city: Yup.string()
    .min(3, "Şehir adı en az 3 karakter olmalıdır")
    .max(50, "Şehir adı en fazla 50 karakter olmalıdır")
    .required("Şehir alanı zorunludur"),
  adminRole: Yup.string()
    .oneOf(["super-admin", "admin"], "Geçersiz rol seçildi")
    .required("Admin rolü alanı zorunludur"),
});
