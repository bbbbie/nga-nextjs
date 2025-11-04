"use client"; // <-- BẮT BUỘC: Vì import các Client Component

import React from "react";
import { Box } from "@mui/material";
// Cập nhật đường dẫn
import ProductGallery from "@/components/productDetails/ProductGallery";
import ProductInfo from "@/components/productDetails/ProductInfo";

const ProductDetailsMain: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%", // Sửa lại: 100%
        maxWidth: "1320px", // Thêm maxWidth
        background: "#FFFFFF",
        borderRadius: "12px",
        p: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: { xs: "column", md: "row" }, // Thêm responsive
        gap: "48px",
      }}
    >
      <ProductGallery />
      <ProductInfo />
    </Box>
  );
};

export default ProductDetailsMain;
