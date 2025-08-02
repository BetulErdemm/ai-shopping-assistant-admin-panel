import * as Yup from "yup";

export const LoginSchema = Yup.object().shape({
  username: Yup.string().required("Kullanıcı adı alanı girilmesi zorunludur"),
  password: Yup.string().required("Şifre alanı girilmesi zorunludur"),
});
