"use client";
import { AdminSchema } from "@/schema/AdminSchema";
import { AdminFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import React, { ChangeEvent, useEffect, useState } from "react";
import InputField from "../InputField";
import Image from "next/image";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addAdmin, updateAdmin } from "@/store/slices/adminSlice";
import { toast } from "react-toastify";

const urlToFile = async (
  url: string,
  filename: string,
  mimeType: string
): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
};

const AdminForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "create" | "update";
  data?: any;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const formik = useFormik<AdminFormValues>({
    initialValues: {
      name: data?.name || "",
      surname: data?.surname || "",
      username: data?.username || "",
      email: data?.email || "",
      password: data?.password || "",
      confirmPassword: data?.confirmPassword || "",
      phoneNumber: data?.phoneNumber || "",
      city: data?.city || "",
      profilePic: null,
      adminRole: data?.adminRole || "admin",
    },
    validationSchema: AdminSchema,

    onSubmit: async (
      values: AdminFormValues,
      actions: FormikHelpers<AdminFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("surname", values.surname);
        formData.append("username", values.username);
        formData.append("email", values.email);
        formData.append("password", values.password);
        formData.append("phoneNumber", values.phoneNumber);
        formData.append("city", values.city);
        formData.append("adminRole", values.adminRole);

        if (imageFile) {
          formData.append("profilePic", imageFile);
        } else if (data?.profilePic.public_id) {
          formData.append("existingImage", data.profilePic.public_id);
        }
        let response;
        if (type === "create") {
          response = await axios.post(
            "http://localhost:8080/api/admin/register",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(addAdmin(response.data.admin));
          console.log(response);
          toast.success("Admin başarıyla eklendi.");
        } else if (type === "update" && data?.id) {
          response = await axios.put(
            `http://localhost:8080/api/admin/updateAdmin/${data.id}`,
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );
          dispatch(updateAdmin(response.data.admin));
          toast.success("Admin başarıyla güncellendi");
        }
        actions.resetForm();
        closeModal();
        onSuccess?.();
      } catch (error) {
        console.error("Admin işlemi başarısız:", error);
        toast.error("Bir hata oluştu");
      }
    },
  });

  useEffect(() => {
    const loadExistingImage = async () => {
      if (type === "update" && data?.profilePic?.url) {
        const file = await urlToFile(
          data.profilePic.url,
          "admin-image.jpg",
          "image/jpeg"
        );
        setImageFile(file);
        setImagePreview(data.profilePic.url);
        formik.setFieldValue("profilePic", file);
      }
    };
    loadExistingImage();
  }, [type, data]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      formik.setFieldValue("profilePic", file);
    }
  };

  const adminFormItems = [
    {
      id: 1,
      label: "Adı",
      name: "name",
      type: "text",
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
      type: "text",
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
      type: "text",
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
      type: "email",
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
      type: "password",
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
      type: "password",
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
      type: "text",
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
      type: "text",
      value: formik.values.city,
      error: formik.errors.city,
      touched: formik.touched.city,
      onChange: formik.handleChange("city"),
      onBlur: formik.handleBlur("city"),
    },
    {
      id: 9,
      label: "Admin Rolü",
      name: "adminRole",
      type: "text",
      value: formik.values.adminRole,
      error: formik.errors.adminRole,
      touched: formik.touched.adminRole,
      onChange: formik.handleChange("adminRole"),
      onBlur: formik.handleBlur("adminRole"),
    },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">
        {type === "create" ? "Admin Ekle" : "Admini Güncelle"}
      </h1>
      <form className="flex flex-col" action="" onSubmit={formik.handleSubmit}>
        <div className="relative w-full h-36 mb-4">
          <label htmlFor="admin-image-upload">
            <div className="w-full h-full rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer transition hover:border-blue-400 hover:bg-blue-50 relative group">
              {imagePreview ? (
                <>
                  <Image
                    src={imagePreview}
                    alt="Market Logosu"
                    className="object-contain w-full h-full p-4"
                    fill
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm font-medium transition">
                    Değiştir
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <svg
                    className="w-10 h-10 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <p className="text-sm">Resim Yükle</p>
                </div>
              )}
            </div>
          </label>
          <input
            id="admin-image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            onBlur={() => formik.setFieldTouched("profilePic", true)}
            className="hidden"
          />
        </div>
        {formik.touched.profilePic && formik.errors.profilePic && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.profilePic}
          </span>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
          {adminFormItems.map((admin) => (
            <div key={admin.id}>
              <label className="text-sm" htmlFor={admin.name}>
                {admin.label}
              </label>
              <InputField
                type={admin.type}
                value={admin.value}
                name={admin.name}
                onChange={admin.onChange}
                onBlur={admin.onBlur}
              />
              <span className="text-xs text-red-900">
                {admin.touched && admin.error ? admin.error : ""}
              </span>
            </div>
          ))}
        </div>
        <button
          className="py-2 px-4 mt-6 mb-2 bg-blue-900 border border-blue-900 hover:bg-white hover:text-blue-900 transition-all duration-300 ease-in text-white font-medium w-max self-end text-end rounded-md cursor-pointer"
          type="submit"
        >
          {type === "create" ? "Admin Ekle" : "Admini Güncelle"}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;
