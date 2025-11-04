"use client"; // <-- BẮT BUỘC: Vì component này có IconButton (onClick)

import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT
import ProductCard from "../products/ProductCard"; // Cập nhật đường dẫn @/
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// --- BẮT ĐẦU SỬA LỖI ---
// Sửa lại import ảnh, dùng ĐƯỜNG DẪN TƯƠNG ĐỐI
// Giả sử thư mục 'assets' của bạn nằm ở gốc dự án (../.. để đi ra khỏi components/home/products)
import { productImages } from "../../../app/images/product";
// --- KẾT THÚC SỬA LỖI ---

interface ProductData {
  imageSrc: StaticImageData | string;
  name: string;
  price: number;
  unit: string;
  originalPrice?: number;
  stockStatus: string;
  salePercent?: number;
  isNew?: boolean;
}

const recentlyViewedData: ProductData[] = [
  {
    imageSrc: productImages[4], // Giờ đã hợp lệ
    name: "Sản phẩm đã xem 1",
    price: 299000,
    unit: "Hộp",
    stockStatus: "Còn hàng",
    isNew: false,
  },
  {
    imageSrc: productImages[3],
    name: "Sản phẩm đã xem 2",
    price: 495000,
    unit: "Hộp",
    stockStatus: "Còn hàng",
    isNew: false,
  },
  {
    imageSrc: productImages[2],
    name: "Sản phẩm đã xem 3",
    price: 22000,
    unit: "Hộp",
    stockStatus: "Còn hàng",
    isNew: false,
  },
  {
    imageSrc: productImages[1],
    name: "Sản phẩm đã xem 4",
    price: 389000,
    unit: "Hộp",
    stockStatus: "Còn hàng",
    isNew: false,
  },
  {
    imageSrc: productImages[0],
    name: "Sản phẩm đã xem 5",
    price: 185000,
    unit: "Hộp",
    stockStatus: "Còn hàng",
    isNew: false,
  },
];

const RecentlyViewedProducts: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        bgcolor: "#F9F9F9",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Phần Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ color: "#1A1A1A", fontSize: "32px", fontWeight: 600 }}
          >
            Sản phẩm đã xem
          </Typography>
          <Box sx={{ display: "flex", gap: "12px" }}>
            <IconButton
              sx={{
                width: 45,
                height: 45,
                bgcolor: "white",
                border: "1px solid #E6E6E6",
                "&:hover": {
                  bgcolor: "#80CE16",
                  "& svg": {
                    color: "white",
                  },
                },
              }}
            >
              <ArrowBackIosNewIcon
                sx={{ fontSize: "20px", color: "#1A1A1A" }}
              />
            </IconButton>
            <IconButton
              sx={{
                width: 45,
                height: 45,
                bgcolor: "white",
                border: "1px solid #E6E6E6",
                "&:hover": {
                  bgcolor: "#80CE16",
                  "& svg": {
                    color: "white",
                  },
                },
              }}
            >
              <ArrowForwardIosIcon
                sx={{ fontSize: "20px", color: "#1A1A1A" }}
              />
            </IconButton>
          </Box>
        </Box>

        {/* Hàng chứa các sản phẩm */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {recentlyViewedData.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default RecentlyViewedProducts;
