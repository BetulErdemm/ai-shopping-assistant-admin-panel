import React from "react";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
}

export default function InputField({
  type = "text",
  ...props
}: InputFieldProps) {
  return (
    <input
      type={type}
      {...props}
      className="border border-gray-300 rounded-md mt-1 p-2 w-full text-sm outline-none bg-[#F5F5F5]"
    />
  );
}
