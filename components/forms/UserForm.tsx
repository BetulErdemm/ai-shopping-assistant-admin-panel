import { UserSchema } from "@/schema/UserSchema";
import { User } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import React from "react";
import InputField from "../InputField";

const UserForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const onSubmit = async (values: User, actions: FormikHelpers<User>) => {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    actions.resetForm();
  };
  const formik = useFormik<User>({
    initialValues: {
      id: 0,
      name: "",
      surname: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      phoneNumber: "",
      city: "",
      profilPic: "",
    },
    onSubmit,
    validationSchema: UserSchema,
  });
  const userFormItems = [
    {
      id: 1,
      label: "Adı",
      name: "name",
      value: formik.values.name,
      error: formik.errors.name,
      touched: formik.touched.name,
      onChange: formik.handleChange("name"),
      onBlur: formik.handleBlur("name"),
    },
    {
      id: 2,
      label: "Soyadı",
      name: "surname",
      value: formik.values.surname,
      error: formik.errors.surname,
      touched: formik.touched.surname,
      onChange: formik.handleChange("surname"),
      onBlur: formik.handleBlur("surname"),
    },
    {
      id: 3,
      label: "Kullanıcı Adı",
      name: "username",
      value: formik.values.username,
      error: formik.errors.username,
      touched: formik.touched.username,
      onChange: formik.handleChange("username"),
      onBlur: formik.handleBlur("username"),
    },
    {
      id: 4,
      label: "E-posta",
      name: "email",
      value: formik.values.email,
      error: formik.errors.email,
      touched: formik.touched.email,
      onChange: formik.handleChange("email"),
      onBlur: formik.handleBlur("email"),
    },
    {
      id: 5,
      label: "Şifre",
      name: "password",
      value: formik.values.password,
      error: formik.errors.password,
      touched: formik.touched.password,
      onChange: formik.handleChange("password"),
      onBlur: formik.handleBlur("password"),
    },
    {
      id: 6,
      label: "Şifre Tekrar",
      name: "confirmPassword",
      value: formik.values.confirmPassword,
      error: formik.errors.confirmPassword,
      touched: formik.touched.confirmPassword,
      onChange: formik.handleChange("confirmPassword"),
      onBlur: formik.handleBlur("confirmPassword"),
    },
    {
      id: 7,
      label: "Telefon Numarası",
      name: "phoneNumber",
      value: formik.values.phoneNumber,
      error: formik.errors.phoneNumber,
      touched: formik.touched.phoneNumber,
      onChange: formik.handleChange("phoneNumber"),
      onBlur: formik.handleBlur("phoneNumber"),
    },
    {
      id: 8,
      label: "Şehir",
      name: "city",
      value: formik.values.city,
      error: formik.errors.city,
      touched: formik.touched.city,
      onChange: formik.handleChange("city"),
      onBlur: formik.handleBlur("city"),
    },
    {
      id: 9,
      label: "Resim",
      name: "profilPic",
      value: formik.values.profilPic,
      error: formik.errors.profilPic,
      touched: formik.touched.profilPic,
      onChange: formik.handleChange("profilPic"),
      onBlur: formik.handleBlur("profilPic"),
    },
  ];
  return (
    <div>
      <h1 className="text-xl font-bold my-4">
        {type === "create" ? "Kullanıcı Ekle" : "Kullanıcıyı Güncelle"}
      </h1>
      <form className="flex flex-col" action="" onSubmit={formik.handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
          {userFormItems.map((user) => (
            <div key={user.id}>
              <label className="text-sm" htmlFor={user.name}>
                {user.label}
              </label>
              <InputField
                value={user.value}
                onChange={user.onChange}
                onBlur={user.onBlur}
              />
              <span className="text-xs text-red-900">
                {user.touched && user.error ? user.error : ""}
              </span>
            </div>
          ))}
        </div>
        <button
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
          type="submit"
        >
          {type === "create" ? "Kullanıcı Ekle" : "Kullanıcıyı Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
