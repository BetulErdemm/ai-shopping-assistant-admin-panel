"use client";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { RxCross2 } from "react-icons/rx";

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const BaseModal: React.FC<BaseModalProps> = ({ open, onClose, children }) => {
  return (
    <AnimatePresence>
      {open && (
        <div className="w-screen h-screen fixed left-0 top-0 z-50 flex items-center justify-center">
          <motion.div
            className="bg-white p-6 rounded-lg fixed z-20 w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%]"
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 cursor-pointer"
            >
              <RxCross2 size={20} />
            </button>
          </motion.div>
          <motion.div
            onClick={onClose}
            className="fixed top-0 left-0 h-full w-full bg-black opacity-50 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}
    </AnimatePresence>
  );
};

export default BaseModal;
