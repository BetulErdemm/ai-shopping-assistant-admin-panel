// layout.tsx
"use client";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import Image from "next/image";
import Link from "next/link";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import useAdmin from "@/hooks/useAdmin";
import { useEffect } from "react";
import { setCurrentAdmin } from "@/store/slices/adminSlice";
import { setLoggedInAdmin } from "@/store/slices/authSlice";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { loading } = useAdmin();
  const dispatch = useDispatch<AppDispatch>();
  const admin = useSelector((state: RootState) => state.auth.admin);

  useEffect(() => {
    const adminData = localStorage.getItem("admin");
    if (adminData) {
      dispatch(setCurrentAdmin(JSON.parse(adminData)));
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const admin = localStorage.getItem("admin"); // JSON.parse edilmesi gerekebilir
    if (token && admin) {
      dispatch(setLoggedInAdmin({ token, admin: JSON.parse(admin) }));
    }
  }, [dispatch]);

  if (loading) return <div>Yükleniyor...</div>;

  if (!admin) return <div>Giriş yapılmamış</div>;
  return (
    <div className="h-screen flex bg-[#F7F8FA]">
      <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4 rounded-e-2xl bg-white">
        <Link
          href="/"
          className="flex items-center justify-center lg:justify-start gap-2"
        >
          <Image
            src="/assets/images/logoImage.png"
            width={32}
            height={32}
            alt="logo"
            style={{ minWidth: "32px", minHeight: "32px" }}
          />
          <span className="hidden lg:block">Shopping</span>
        </Link>
        <Menu />
      </div>
      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#F7F8FA]">
        <div className="lg:max-w-[1800px] mx-auto bg-[#F7F8FA]">
          <Navbar />
          <div className="p-4 w-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
