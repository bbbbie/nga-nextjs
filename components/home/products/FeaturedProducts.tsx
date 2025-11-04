"use client"; // <-- BẮT BUỘC: Vì có IconButton (onClick)

import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { StaticImageData } from "next/image";
import ProductCard from "../products/ProductCard"; // Đảm bảo đường dẫn này đúng
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// --- BẮT ĐẦU SỬA ---

// 1. Giữ nguyên import tương đối của bạn
// (Giả sử file 'assets' của bạn nằm ở 'app/images')
import { maskgroup1, group48 } from "../../../app/images/racroi";
import { productImages } from "../../../app/images/product";

// 2. Xử lý các ảnh đã import để lấy .src
const maskgroup1Src = (maskgroup1 as StaticImageData).src;
const group48Src = (group48 as StaticImageData).src;

// --- KẾT THÚC SỬA ---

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

// Dữ liệu mẫu (Giờ đây 'imageSrc' là object StaticImageData)
const productsData: ProductData[] = [
  {
    imageSrc: productImages[0],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    originalPrice: 320000,
    stockStatus: "Hộp 60 viên",
    salePercent: 20,
    isNew: false,
  },
  {
    imageSrc: productImages[1],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
    isNew: true,
  },
  {
    imageSrc: productImages[2],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
    isNew: false,
  },
  {
    imageSrc: productImages[3],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    stockStatus: "Hộp 60 viên",
    isNew: true,
  },
  {
    imageSrc: productImages[4],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    originalPrice: 320000,
    stockStatus: "Hộp 60 viên",
    salePercent: 15,
    isNew: false,
  },
];

const FeaturedProducts: React.FC = () => {
  return (
    // "Khung lớn" - Container chính
    <Box
      sx={{
        width: "100%",
        height: "584px",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        pb: "50px",
        bgcolor: "#008143",
        boxSizing: "border-box",
        backgroundImage: `url(${maskgroup1Src})`, // <-- SỬA: Dùng biến .src
        backgroundSize: "cover",
        backgroundPosition: "top center",
        my: 0,
      }}
    >
      {/* Group48 - Hình ảnh thanh tiêu đề */}
      <Box
        component="img"
        src={group48Src} // <-- SỬA: Dùng biến .src
        alt="Sản phẩm nổi bật"
        sx={{
          position: "absolute",
          width: "1320px",
          height: "105px",
          top: "-17px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 6,
        }}
      />
      {/* Phần Heading */}
      <Box
        sx={{
          position: "absolute",
          top: "10px",
          width: "100%",
          maxWidth: "1150px",
          height: "45px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 7,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography sx={{ color: "white", fontSize: "32px", fontWeight: 600 }}>
          Sản phẩm nổi bật
        </Typography>
        <Box sx={{ display: "flex", gap: "12px" }}>
          <IconButton
            sx={{
              width: 45,
              height: 45,
              border: "1px solid #E6E6E6",
              bgcolor: "#FFFFFF",
              ":hover": { bgcolor: "#80CE16" },
            }}
          >
            <ArrowBackIosNewIcon
              sx={{
                fontSize: "16px",
                color: "#1A1A1A",
                ":hover": { color: "#FFFFFF" },
              }}
            />
          </IconButton>
          <IconButton
            sx={{
              width: 45,
              height: 45,
              bgcolor: "#FFFFFF",
              ":hover": { bgcolor: "#80CE16" },
            }}
          >
            <ArrowForwardIosIcon
              sx={{
                fontSize: "16px",
                color: "#1A1A1A",
                ":hover": { color: "#FFFFFF" },
              }}
            />
          </IconButton>
        </Box>
      </Box>
      {/* Hàng chứa 5 sản phẩm */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          width: "100%",
          maxWidth: "1320px",
          height: "407px",
          zIndex: 4,
          flexWrap: "wrap",
        }}
      >
        {productsData.map((product, index) => (
          <ProductCard
            key={index}
            imageSrc={product.imageSrc} // Truyền object StaticImageData
            name={product.name}
            price={product.price}
            unit={product.unit}
            stockStatus={product.stockStatus}
            isNew={product.isNew}
            salePercent={product.salePercent}
            originalPrice={product.originalPrice}
          />
        ))}
      </Box>
    </Box>
  );
};

export default FeaturedProducts;
