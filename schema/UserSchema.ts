import * as Yup from "yup";

export const UserSchema = Yup.object({
  name: Yup.string()
    .min(2, "İsim en az 2 karakter olmalıdır")
    .max(50, "İsim en fazla 50 karakter olmalıdır")
    .required("İsim alanı zorunludur"),
  surname: Yup.string()
    .min(2, "Soyisim en az 2 karakter olmalıdır")
    .max(50, "Soyisim en fazla 50 karakter olmalıdır")
    .required("Soyisim alanı zorunludur"),
  username: Yup.string()
    .min(3, "Kullanıcı adı en az 3 karakter olmalıdır")
    .max(30, "Kullanıcı adı en fazla 30 karakter olmalıdır")
    .required("Kullanıcı adı alanı zorunludur"),
  email: Yup.string()
    .email("Geçerli bir e-posta adresi girin")
    .required("E-posta adresi alanı zorunludur"),
  password: Yup.string()
    .required("Şifre alanı zorunludur")
    .min(8, "Şifre en az 8 karakter olmalıdır")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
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
  profilPic: Yup.string()
    .url("Geçerli bir profil fotoğrafı URL'si girin")
    .nullable(),
  city: Yup.string()
    .min(3, "Şehir adı en az 3 karakter olmalıdır")
    .max(50, "Şehir adı en fazla 50 karakter olmalıdır")
    .required("Şehir alanı zorunludur"),
});
