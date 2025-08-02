"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  CiBookmark,
  CiGrid41,
  CiLogout,
  CiSettings,
  CiShoppingBasket,
  CiShoppingTag,
  CiShop,
  CiViewList,
  CiShoppingCart,
  CiHeart,
} from "react-icons/ci";
import {
  PiUsersFourThin,
  PiUsersThreeLight,
  PiStorefrontThin,
} from "react-icons/pi";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const Menu = () => {
  const pathname = usePathname();
  const router = useRouter();
  const role = useSelector((state: RootState) => state.auth.admin?.adminRole);

  if (!role) return null;

  const logout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/admin/logout",
        { withCredentials: true }
      );
      if (response.status === 200) {
        toast.success("Başarılı bir şekilde çıkış yapıldı.");
        router.push("/giris-yap");
      }
    } catch (error: any) {
      toast.error("Çıkış yapılıken hata oluştu.");
      console.error("Error logging out:", error);
    }
  };

  const menuItems = [
    {
      title: "MENÜ",
      items: [
        {
          icon: <CiGrid41 size={24} />,
          label: "Ana Sayfa",
          href: "/admin",
          roles: ["admin", "super-admin"],
        },
        {
          icon: <CiShoppingBasket size={24} />,
          label: "Ürünler",
          href: "/admin/urunler",
          roles: ["super-admin"],
        },
        {
          icon: <CiBookmark size={24} />,
          label: "Market Ürünleri",
          href: "/admin/market-urunleri",
          roles: ["admin", "super-admin"],
        },
        {
          icon: <PiStorefrontThin size={24} />,
          label: "Marketler",
          href: "/admin/marketler",
          roles: ["super-admin"],
        },
        // {
        //   icon: <PiStorefrontThin size={24} />,
        //   label: "Market Bilgileri",
        //   href: "/admin/market-bilgileri",
        //   roles: ["admin"],
        // },
        {
          icon: <PiUsersThreeLight size={24} />,
          label: "Adminler",
          href: "/admin/adminler",
          roles: ["super-admin"],
        },
        {
          icon: <PiUsersFourThin size={24} />,
          label: "Kullanıcılar",
          href: "/admin/kullanicilar",
          roles: ["super-admin"],
        },
        {
          icon: <CiViewList size={24} />,
          label: "Kategoriler",
          href: "/admin/kategoriler",
          roles: ["super-admin"],
        },
        {
          icon: <CiShoppingTag size={24} />,
          label: "Markalar",
          href: "/admin/markalar",
          roles: ["super-admin"],
        },
        {
          icon: <CiShoppingCart size={24} />,
          label: "Sepetler",
          href: "/admin/kullanici-sepetleri",
          roles: ["super-admin"],
        },
        // {
        //   icon: <CiHeart size={24} />,
        //   label: "Favoriler",
        //   href: "/admin/kullanici-favorileri",
        //   roles: ["super-admin"],
        // },
      ],
    },
    {
      title: "DİĞER",
      items: [
        {
          icon: <CiSettings size={24} />,
          label: "Ayarlar",
          href: "/admin/ayarlar",
          roles: ["admin", "super-admin"],
        },
        {
          icon: <CiLogout size={24} />,
          label: "Çıkış Yap",
          roles: ["admin", "super-admin"],
          onClick: logout,
        },
      ],
    },
  ];

  return (
    <div className="mt-5 text-sm flex flex-col gap-3">
      {menuItems
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => item.roles.includes(role)),
        }))
        .filter((section) => section.items.length > 0)
        .map((section) => (
          <div className="flex flex-col gap-3" key={section.title}>
            <span className="hidden lg:block text-gray-400 font-light my-4">
              {section.title}
            </span>
            {section.items.map((item) => {
              const isActive = pathname === item.href;
              return item.onClick ? (
                <button
                  key={item.label}
                  className={`flex items-center justify-center lg:justify-start gap-4 py-2 hover:text-blue-900 cursor-pointer ${
                    isActive ? "text-blue-900" : "text-gray-500"
                  }`}
                  onClick={item.onClick}
                >
                  <div>{item.icon}</div>
                  <span className="hidden font-semibold lg:block">
                    {item.label}
                  </span>
                </button>
              ) : (
                <Link
                  href={item.href}
                  key={item.label}
                  className={`flex items-center justify-center lg:justify-start gap-4 py-2 hover:text-blue-900 ${
                    isActive ? "text-blue-900" : "text-gray-500"
                  }`}
                >
                  <div>{item.icon}</div>
                  <span className="hidden font-semibold lg:block">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
    </div>
  );
};

export default Menu;
