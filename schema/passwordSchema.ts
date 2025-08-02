import * as Yup from "yup";

export const PasswordSchema = Yup.object({
  oldPassword: Yup.string().required("Eski şifre alanı zorunludur"),
  newPassword: Yup.string()
    .required("Şifre alanı zorunludur")
    .min(8, "Şifre en az 8 karakter olmalıdır")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.]).+$/,
      "Şifre en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir."
    ),
  newPasswordAgain: Yup.string()
    .required("Tekrar şifre alanı zorunludur")
    .oneOf([Yup.ref("newPassword")], "Şifreler eşleşmelidir"),
});
