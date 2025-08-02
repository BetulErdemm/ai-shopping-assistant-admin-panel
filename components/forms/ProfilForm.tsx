import { AdminSchema } from "@/schema/AdminSchema";
import { ProfilFormValues } from "@/types/type";
import { FormikHelpers, useFormik } from "formik";
import Image from "next/image";
import React, { ChangeEvent, useEffect, useState } from "react";
import InputField from "../InputField";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { AppDispatch, RootState } from "@/store";
import { setCurrentAdmin, updateCurrentAdmin } from "@/store/slices/adminSlice";

const urlToFile = async (
  url: string,
  filename: string,
  mimeType: string
): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: mimeType });
};

const ProfilForm = ({
  type,
  data,
  closeModal,
  onSuccess,
}: {
  type: "update";
  data?: any;
  closeModal: () => void;
  onSuccess?: () => void;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const admin = useSelector((state: RootState) => state.admin.currentAdmin);
  console.log(admin);

  const formik = useFormik<ProfilFormValues>({
    enableReinitialize: true,
    initialValues: {
      name: admin?.name || "",
      surname: admin?.surname || "",
      username: admin?.username || "",
      email: admin?.email || "",
      phoneNumber: admin?.phoneNumber || "",
      city: admin?.city || "",
      adminRole: admin?.adminRole || "admin",
      profilePic: null,
    },
    onSubmit: async (
      values: ProfilFormValues,
      actions: FormikHelpers<ProfilFormValues>
    ) => {
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("surname", values.surname);
        formData.append("username", values.username);
        formData.append("email", values.email);
        formData.append("phoneNumber", values.phoneNumber);
        formData.append("city", values.city);
        formData.append("adminRole", values.adminRole);

        if (imageFile) {
          formData.append("profilePic", imageFile);
        } else if (data?.profilePic.public_id) {
          formData.append("existingImage", data.profilePic.public_id);
        }
        const response = await axios.put(
          "http://localhost:8080/api/admin/profile-update",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          }
        );
        console.log(response);
        dispatch(setCurrentAdmin(response.data.admin));
        dispatch(updateCurrentAdmin(response.data.admin));
        toast.success("Admin bilgileri başarıyla güncellendi.");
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
  const profilFormItems = [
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
      id: 6,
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
      id: 7,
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
      <h1 className="text-xl font-bold mb-4">Profil Bilgileri Güncelle</h1>
      <form className="flex flex-col" action="" onSubmit={formik.handleSubmit}>
        <div className="relative w-full h-36 mb-4">
          <label htmlFor="market-image-upload">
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
            id="market-image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            onBlur={() => formik.setFieldTouched("marketImage", true)}
            className="hidden"
          />
        </div>
        {formik.touched.profilePic && formik.errors.profilePic && (
          <span className="text-xs text-red-900 block mb-2">
            {formik.errors.profilePic}
          </span>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
          {profilFormItems.map((admin) => (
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
          Güncelle
        </button>
      </form>
    </div>
  );
};

export default ProfilForm;
