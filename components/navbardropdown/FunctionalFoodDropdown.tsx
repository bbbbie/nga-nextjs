"use client"; // <-- BẮT BUỘC: Vì dùng useState và các sự kiện

import React, { useState } from "react";
import { Box } from "@mui/material";
import { StaticImageData } from "next/image";

// CẬP NHẬT ĐƯỜNG DẪN DÙNG ALIAS @/
import CategoriesLV1 from "@/components/navbardropdown/CategoriesLV1";
import CategoriesLV2 from "@/components/navbardropdown/CategoriesLV2";
import type { NavBarProduct } from "@/components/navbardropdown/NavBarProductCard";

// --- BẮT ĐẦU SỬA LỖI ĐƯỜNG DẪN ---
// Sử dụng alias "@/app/..." vì file của bạn nằm trong 'app/images'
import productImages from "@/app/images/product/p1.png";
import { productImagesNavBar } from "@/app/images/product"; // Import từ file index.ts trong 'app/images/product'
// --- KẾT THÚC SỬA LỖI ĐƯỜNG DẪN ---

// Dữ liệu
const categoryLv1Items = [
  "Vitamin & Khoáng chất",
  "Sinh lý - Nội tiết tố",
  "Cải thiện tăng cường chức năng",
  "Hỗ trợ điều trị",
  "Hỗ trợ tiêu hóa",
  "Thần kinh não",
  "Hỗ trợ làm đẹp",
  "Sức khoẻ tim mạch",
  "Dinh dưỡng",
];

const categoryLv2Details: {
  [key: string]: { title: string; imgSrc: string | StaticImageData }[];
} = {
  "Vitamin & Khoáng chất": [
    { title: "Bổ sung Canxi & Vitamin D", imgSrc: productImages },
    { title: "Vitamin tổng hợp", imgSrc: productImages },
    { title: "Dầu cá, Omega 3, DHA", imgSrc: productImages },
    { title: "Vitamin C các loại", imgSrc: productImages },
    { title: "Bổ sung Sắt & Axit Folic", imgSrc: productImages },
    { title: "Xem thêm", imgSrc: "more" },
  ],
  "Sinh lý - Nội tiết tố": [
    { title: "Tăng cường sinh lý", imgSrc: productImages },
    { title: "Nội tiết tố nữ", imgSrc: productImages },
  ],
};

const featuredProducts: NavBarProduct[] = [
  {
    id: 1,
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
    image: productImagesNavBar[0],
    price: 299000,
    originalPrice: 320000,
    discount: 20,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
  },
  {
    id: 2,
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
    image: productImagesNavBar[1],
    price: 299000,
    originalPrice: 320000,
    discount: 20,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
  },
  {
    id: 3,
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
    image: productImagesNavBar[2],
    price: 299000,
    originalPrice: 320000,
    discount: 20,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
  },
  {
    id: 4,
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
    image: productImagesNavBar[1],
    price: 299000,
    originalPrice: 320000,
    discount: 20,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
  },
  {
    id: 5,
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
    image: productImagesNavBar[4],
    price: 299000,
    originalPrice: 320000,
    discount: 20,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
  },
];

const FunctionalFoodDropdown: React.FC = () => {
  const [isLv2Open, setLv2Open] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeSubCategoryIndex, setActiveSubCategoryIndex] = useState<
    number | null
  >(null);
  const activeCategoryKey =
    activeIndex !== null ? categoryLv1Items[activeIndex] : "";
  const currentLv2Items = categoryLv2Details[activeCategoryKey] || [];

  const handleLv1ItemHover = (index: number, label: string) => {
    setActiveSubCategoryIndex(null);
    setActiveIndex(index);
    if (categoryLv2Details[label] && categoryLv2Details[label].length > 0) {
      setLv2Open(true);
    } else {
      setLv2Open(false);
    }
  };

  const handleLv2ItemClick = (index: number) => {
    setActiveSubCategoryIndex((prevIndex) =>
      prevIndex === index ? null : index
    );
  };

  return (
    <Box
      onMouseLeave={() => setActiveSubCategoryIndex(null)}
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        display: "flex",
        flexDirection: "row",
        background: "#fff",
        boxShadow: "0px 4px 16px rgba(0,0,0,0.1)",
        border: "1px solid #EEEEEE",
        zIndex: 99,
        borderRight: isLv2Open ? "1px solid #EEEEEE" : "none",
      }}
    >
      <CategoriesLV1
        items={categoryLv1Items}
        activeIndex={activeIndex}
        onItemHover={handleLv1ItemHover}
      />
      {isLv2Open && (
        <CategoriesLV2
          currentLv2Items={currentLv2Items}
          featuredProducts={featuredProducts}
          onSubItemClick={handleLv2ItemClick}
          activeSubCategoryIndex={activeSubCategoryIndex}
        />
      )}
    </Box>
  );
};

export default FunctionalFoodDropdown;
