"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import useAdmin from "../../../hooks/useAdmin";

export default function AdminPage() {
  const { loading } = useAdmin();
  const admin = useSelector((state: RootState) => state.auth.admin);

  if (loading) return <div>Yükleniyor...</div>;

  if (!admin) return <div>Giriş yapılmamış</div>;

  return (
    <div>
      <h1>Hoş geldin, {admin.name}</h1>
      <span>{admin.adminRole}</span>
    </div>
  );
}
