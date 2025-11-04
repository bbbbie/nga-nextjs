"use client"; // <-- THÊM DÒNG NÀY VÀO ĐẦU FILE

import React from "react";
import { Box, Typography, Divider, Button } from "@mui/material";

// 1. Import ProductCard và dữ liệu ảnh
import ProductCard from "../products/ProductCard";
import { productImages } from "../../../app/images/product"; // Đảm bảo đường dẫn đúng

// === BẮT ĐẦU CẬP NHẬT CẤU TRÚC DỮ LIỆU ===
const baseProductsData = [
  {
    imageSrc: productImages[0],
    name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3",
    price: 299000,
    unit: "Hộp",
    originalPrice: 320000,
    stockStatus: "Hộp 60 viên",
    salePercent: 20,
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
    name: "Viên uống Anica Ocavill bổ sung Canxi",
    price: 299000,
    unit: "Hộp",
    originalPrice: 320000,
    stockStatus: "Hộp 60 viên",
    salePercent: 15,
  },
];
// === KẾT THÚC CẬP NHẬT CẤU TRÚC DỮ LIỆU ===

// Lặp lại 3 lần để có 15 sản phẩm
const productsData = [...Array.from({ length: 3 })].flatMap(
  () => baseProductsData
);

const BestsellingProducts: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState("de-xuat");

  const tabStyle = {
    cursor: "pointer",
    fontWeight: 500,
    fontSize: "18px",
    color: "#808080",
    padding: "6px 16px",
    lineHeight: "150%",
  };

  const activeTabStyle = {
    color: "#80CE16",
    backgroundColor: "#ECF8EE",
    borderRadius: "4px",
    borderBottom: "2px solid #20B526",
  };

  return (
    // "Khung lớn" - Container chính của section
    <Box
      sx={{
        width: "100%",
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        bgcolor: "#FFFFFF",
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* Container  */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Heading và Menu Tabs (Giữ nguyên) */}
        <Box>
          <Typography
            sx={{ fontWeight: 600, fontSize: "32px", color: "#1A1A1A" }}
          >
            Sản phẩm bán chạy
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <Typography
            onClick={() => setActiveTab("de-xuat")}
            sx={{ ...tabStyle, ...(activeTab === "de-xuat" && activeTabStyle) }}
          >
            Đề xuất
          </Typography>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: 20, borderColor: "#B4CCB4", opacity: 0.4, mt: 0.5 }}
          />
          <Typography
            onClick={() => setActiveTab("ban-chay")}
            sx={{
              ...tabStyle,
              ...(activeTab === "ban-chay" && activeTabStyle),
            }}
          >
            Bán chạy
          </Typography>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: 20, borderColor: "#B4CCB4", opacity: 0.4, mt: 0.5 }}
          />
          <Typography
            onClick={() => setActiveTab("da-mua")}
            sx={{ ...tabStyle, ...(activeTab === "da-mua" && activeTabStyle) }}
          >
            Khách đã mua
          </Typography>
        </Box>

        {/* Lưới sản phẩm */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Hàng 1 */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: "16px" }}>
            {productsData.slice(0, 5).map((product, index) => (
              // === THAY ĐỔI TẠI ĐÂY ===
              <ProductCard
                key={`row1-${index}`}
                imageSrc={product.imageSrc}
                name={product.name}
                price={product.price}
                unit={product.unit}
                stockStatus={product.stockStatus}
                originalPrice={product.originalPrice}
                // KHÔNG TRUYỀN isNew và salePercent
              />
            ))}
          </Box>
          {/* Hàng 2 */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: "16px" }}>
            {productsData.slice(5, 10).map((product, index) => (
              // === THAY ĐỔI TẠI ĐÂY ===
              <ProductCard
                key={`row2-${index}`}
                imageSrc={product.imageSrc}
                name={product.name}
                price={product.price}
                unit={product.unit}
                stockStatus={product.stockStatus}
                originalPrice={product.originalPrice}
                // KHÔNG TRUYỀN isNew và salePercent
              />
            ))}
          </Box>
          {/* Hàng 3 */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: "16px" }}>
            {productsData.slice(10, 15).map((product, index) => (
              // === THAY ĐỔI TẠI ĐÂY ===
              <ProductCard
                key={`row3-${index}`}
                imageSrc={product.imageSrc}
                name={product.name}
                price={product.price}
                unit={product.unit}
                stockStatus={product.stockStatus}
                originalPrice={product.originalPrice}
                // KHÔNG TRUYỀN isNew và salePercent
              />
            ))}
          </Box>
        </Box>
        <Button
          variant="contained"
          sx={{
            bgcolor: "#80CE16",
            color: "white",
            width: "165px",
            height: "56px",
            borderRadius: "43px",
            padding: "16px 40px",
            fontWeight: 600,
            fontSize: "16px",
            textTransform: "none",
            "&:hover": {
              bgcolor: "#70B414",
            },
            alignSelf: "center",
          }}
        >
          Xem thêm
        </Button>
      </Box>
    </Box>
  );
};

export default BestsellingProducts;
