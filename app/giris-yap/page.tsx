"use client";
import { axiosClient, setAuthorizationHeader } from "@/api/axiosClient";
import InputField from "@/components/InputField";
import { LoginSchema } from "@/schema/LoginSchema";
import { setCurrentAdmin } from "@/store/slices/adminSlice";
import { setLoading, setLoggedInAdmin } from "@/store/slices/authSlice";
import { LoginType } from "@/types/type";
import axios from "axios";
import { FormikHelpers, useFormik } from "formik";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const onSubmit = async (
    values: LoginType,
    actions: FormikHelpers<LoginType>
  ) => {
    dispatch(setLoading(true));
    try {
      const response = await axiosClient.post(
        "/admin/login",
        {
          username: values.username,
          password: values.password,
        },
        {
          withCredentials: true,
        }
      );
      const token = response.data.token;
      const user = response.data.user;
      // Token'ı axios global header'ına kaydet
      if (response.status === 200) {
        setAuthorizationHeader({ isLoggedIn: true, token });
        axios.defaults.headers[
          "Authorization"
        ] = `Bearer ${response.data.token}`;
        console.log("Giriş başarılı");
        console.log(response.data.admin);
        console.log(response.data.token);
        localStorage.setItem("token", response.data.token);
        dispatch(
          setLoggedInAdmin({
            admin: response.data.admin,
            token: response.data.token,
          })
        );
        dispatch(setCurrentAdmin(response.data.admin));
        localStorage.setItem("admin", JSON.stringify(response.data.admin));

        toast.success("Giriş başarılı.");
        router.push("/admin");
      }
    } catch (err: any) {
      console.log("Giriş hatası", err.response?.data?.message || err.message);
      toast.error("Giriş başarısız");
    } finally {
      dispatch(setLoading(false));
      actions.setSubmitting(false);
      actions.resetForm();
    }
  };
  const formik = useFormik<LoginType>({
    initialValues: {
      id: 0,
      username: "",
      password: "",
    },
    onSubmit,
    validationSchema: LoginSchema,
  });
  const loginFormItems = [
    {
      id: 1,
      label: "Kullanıcı Adı",
      name: "username",
      value: formik.values.username,
      error: formik.errors.username,
      touched: formik.touched.username,
      onChange: formik.handleChange("username"),
      onBlur: formik.handleBlur("username"),
    },
    {
      id: 2,
      label: "Şifre",
      name: "password",
      value: formik.values.password,
      error: formik.errors.password,
      touched: formik.touched.password,
      onChange: formik.handleChange("password"),
      onBlur: formik.handleBlur("password"),
    },
  ];

  return (
    <div className="h-screen flex justify-center items-center bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 m-6 p-6 gap-x-8 justify-center items-center border border-slate-300 rounded-xl shadow-2xl bg-white">
        <Image
          src="/assets/images/loginPage.jpg"
          alt="Login Görseli"
          width={400}
          height={400}
          className="rounded-xl"
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-semibold">Giriş Yap</h1>
          <span className="text-xs text-gray-600 opacity-60">
            Devam etmek için lütfen giriş yapınız!
          </span>
          <form className="flex flex-col gap-2" onSubmit={formik.handleSubmit}>
            <div>
              {loginFormItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-1">
                  <label htmlFor="" className="text-sm font-medium">
                    {item.label}
                  </label>
                  <div className="relative">
                    <InputField
                      id={item.name}
                      value={item.value}
                      onChange={item.onChange}
                      onBlur={item.onBlur}
                      type={
                        item.name === "password" && !showPassword
                          ? "password"
                          : "text"
                      }
                    />
                    {item.name === "password" && (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      >
                        {showPassword ? (
                          <FiEyeOff size={20} />
                        ) : (
                          <FiEye size={20} />
                        )}
                      </button>
                    )}
                  </div>
                  <span className="text-xs text-red-900">
                    {item.touched && item.error ? item.error : ""}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="submit"
              className="text-md mt-2 font-semibold self-center border border-blue-800 bg-blue-800 transition-all ease-in-out duration-700 w-full text-white p-2 rounded-md hover:bg-white hover:text-blue-800 cursor-pointer"
            >
              Giriş Yap
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
