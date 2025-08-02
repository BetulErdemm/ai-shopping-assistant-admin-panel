"use client";
import Image from "next/image";
import React, { useState } from "react";
import profilPic from "@/public/assets/images/avatarImage.jpg";
import FormModal from "@/components/FormModal";
import InputField from "@/components/InputField";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { PasswordFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import { PasswordSchema } from "@/schema/passwordSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("account");
  const admin = useSelector((state: RootState) => state.admin.currentAdmin);
  const personalInfoItems = [
    {
      id: 1,
      label: "Adı",
      name: admin?.name,
    },
    {
      id: 2,
      label: "Soyadı",
      name: admin?.surname,
    },
    {
      id: 3,
      label: "Kullanıcı Adı",
      name: admin?.username,
    },
    {
      id: 4,
      label: "E-posta",
      name: admin?.email,
    },
    {
      id: 5,
      label: "Telefon Numarası",
      name: admin?.phoneNumber,
    },
    {
      id: 6,
      label: "Şehir",
      name: admin?.city,
    },
    {
      id: 7,
      label: "Admin Rolü",
      name: admin?.adminRole,
    },
  ];
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showNewAgainPassword, setShowNewAgainPassword] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const formik = useFormik<PasswordFormValues>({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      newPasswordAgain: "",
    },
    enableReinitialize: true,
    validationSchema: PasswordSchema,
    onSubmit: async (
      values: PasswordFormValues,
      actions: FormikHelpers<PasswordFormValues>
    ) => {
      const requestData = {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      };
      const response = await axios.put(
        "http://localhost:8080/api/admin/update-password",
        requestData
      );
      console.log(response.data);
      toast.success("Şifre başarılı bir şekilde değiştirildi.");
      actions.resetForm();
      setShowOldPassword(false);
      setShowNewPassword(false);
      setShowNewAgainPassword(false);
    },
  });

  const renderContent = () => {
    switch (activeTab) {
      case "account":
        return (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between border border-slate-200 p-4 rounded-lg">
              <div className="flex gap-3 items-center">
                {admin?.profilePic?.url && (
                  <Image
                    src={admin.profilePic.url}
                    alt="profilPic"
                    width={90}
                    height={90}
                    className="rounded-full object-cover"
                  />
                )}

                <div className="flex flex-col">
                  <span className="font-semibold text-sm">{admin?.name}</span>
                  <span className="text-slate-500 text-[13px] font-medium">
                    {admin?.adminRole}
                  </span>
                </div>
              </div>
            </div>
            <div className="border border-slate-200 p-4 rounded-lg">
              <div>
                <span className="font-semibold">Kişisel Bilgiler</span>
                <ul className="my-2 grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-6 mt-5">
                  {personalInfoItems.map((item) => (
                    <li key={item.id} className="flex flex-col gap-0.5">
                      <span className="text-slate-400 text-sm font-semibold">
                        {item.label}
                      </span>
                      <span className="text-slate-600 text-sm font-semibold">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      case "password":
        return (
          <div>
            <ul className="flex flex-col gap-4">
              <li className="w-80 flex flex-col gap-0.5">
                <label htmlFor="">Eski Şİfre</label>
                <div className="relative">
                  <InputField
                    value={formik.values.oldPassword}
                    onBlur={formik.handleBlur("oldPassword")}
                    onChange={formik.handleChange("oldPassword")}
                    type={showOldPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute top-2.5 right-3"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                  >
                    {showOldPassword ? (
                      <FaEyeSlash size={24} color="black" />
                    ) : (
                      <FaEye size={24} color="black" />
                    )}
                  </button>
                </div>
              </li>
              {formik.errors.oldPassword && formik.touched.oldPassword && (
                <span className="text-[#B22222] text-[12px]">
                  {formik.errors.oldPassword}
                </span>
              )}
              <li className="w-80 flex flex-col gap-0.5">
                <label htmlFor="">Yeni Şifre</label>
                <div className="relative">
                  <InputField
                    value={formik.values.newPassword}
                    onBlur={formik.handleBlur("newPassword")}
                    onChange={formik.handleChange("newPassword")}
                    type={showNewPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute top-2.5 right-3"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <FaEyeSlash size={24} color="black" />
                    ) : (
                      <FaEye size={24} color="black" />
                    )}
                  </button>
                </div>
              </li>
              {formik.errors.newPassword && formik.touched.newPassword && (
                <span className="text-[#B22222] text-[12px]">
                  {formik.errors.newPassword}
                </span>
              )}
              <li className="w-80 flex flex-col gap-0.5">
                <label htmlFor="">Yeni Şİfre Tekrar</label>
                <div className="relative">
                  <InputField
                    value={formik.values.newPasswordAgain}
                    onBlur={formik.handleBlur("newPasswordAgain")}
                    onChange={formik.handleChange("newPasswordAgain")}
                    type={showNewAgainPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute top-2.5 right-3"
                    onClick={() =>
                      setShowNewAgainPassword(!showNewAgainPassword)
                    }
                  >
                    {showNewAgainPassword ? (
                      <FaEyeSlash size={24} color="black" />
                    ) : (
                      <FaEye size={24} color="black" />
                    )}
                  </button>
                </div>
              </li>
              {formik.errors.newPasswordAgain &&
                formik.touched.newPasswordAgain && (
                  <span className="text-[#B22222] text-[12px]">
                    {formik.errors.newPasswordAgain}
                  </span>
                )}
            </ul>
            <button
              type="submit"
              onClick={() => formik.handleSubmit()}
              className="bg-blue-800 text-white px-4 py-2 mt-4 rounded-md cursor-pointer"
            >
              Şifre Değiştir
            </button>
          </div>
        );
      default:
        return null;
    }
  };
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <div className="flex justify-between">
        <h1 className="mb-6 font-semibold text-lg">Ayarlar</h1>
        <FormModal modal={{ table: "profil", type: "update", data: admin }} />
      </div>
      <div className="flex flex-col lg:flex-row gap-4 w-full">
        <div className="lg:w-[10%]">
          <ul className="flex lg:flex-col lg:justify-center gap-6">
            <li
              onClick={() => setActiveTab("account")}
              className={`cursor-pointer font-medium ${
                activeTab === "account" ? "text-blue-800" : "text-gray-600"
              }`}
            >
              Hesap Bilgileri
            </li>
            <li
              onClick={() => setActiveTab("password")}
              className={`cursor-pointer font-medium ${
                activeTab === "password" ? "text-blue-800" : "text-gray-600"
              }`}
            >
              Şifre Değiştir
            </li>
          </ul>
        </div>
        <div className="flex-1">{renderContent()}</div>
      </div>
    </div>
  );
};

export default Settings;
