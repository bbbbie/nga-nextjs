"use client"; // <-- BẮT BUỘC

import React, { createContext, useContext, useState, ReactNode } from "react";
import type { QuickViewProduct } from "./types";
import { StaticImageData } from "next/image"; // Import phòng hờ

interface QuickViewContextType {
  open: boolean;
  data: QuickViewProduct | null;
  showQuickView: (product: QuickViewProduct) => void;
  closeQuickView: () => void;

  // --- THÊM STATE VÀO CONTEXT ---
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  selectedUnit: string;
  setSelectedUnit: React.Dispatch<React.SetStateAction<string>>;
  // --- KẾT THÚC THÊM ---
}

const QuickViewContext = createContext<QuickViewContextType | undefined>(
  undefined
);

export const useQuickView = () => {
  const ctx = useContext(QuickViewContext);
  if (!ctx)
    throw new Error("useQuickView must be used within QuickViewProvider");
  return ctx;
};

export const QuickViewProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<QuickViewProduct | null>(null);

  // --- MANG STATE TỪ QUICKVIEW.TSX VÀO ĐÂY ---
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState("Hộp"); // Giữ là "Hộp"

  const showQuickView = (product: QuickViewProduct) => {
    setData(product);
    setOpen(true);

    // --- RESET STATE NGAY KHI MỞ ---
    setActiveIndex(0);
    setQuantity(1);
    setSelectedUnit("Hộp");
  };

  const closeQuickView = () => setOpen(false);

  return (
    <QuickViewContext.Provider
      value={{
        open,
        data,
        showQuickView,
        closeQuickView,

        // --- TRUYỀN STATE QUA CONTEXT ---
        activeIndex,
        setActiveIndex,
        quantity,
        setQuantity,
        selectedUnit,
        setSelectedUnit,
      }}
    >
      {children}
    </QuickViewContext.Provider>
  );
};
