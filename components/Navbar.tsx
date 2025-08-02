import { RootState } from "@/store";
import Image from "next/image";
import React from "react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const admin = useSelector((state: RootState) => state.admin.currentAdmin);
  return (
    <div className="flex justify-end items-center p-4">
      <div className="flex items-center justify-end w-max px-4 py-1 shadow-lg rounded-md gap-3 bg-white">
        <div className="flex flex-col">
          <span className="text-xs leading-3 font-medium">{`${admin?.name} ${admin?.surname}`}</span>
          <span className="text-[10px] text-gray-500 text-right">
            {admin?.adminRole}
          </span>
        </div>
        {admin?.profilePic?.url && (
          <Image
            src={admin.profilePic.url}
            alt="profilPic"
            width={30}
            height={30}
            className="rounded-full object-cover"
          />
        )}
      </div>
    </div>
  );
};

export default Navbar;
