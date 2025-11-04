// components/navbardropdown/NavBarProductCard.tsx
"use client"; // <-- Thêm vào vì nó có logic hover phức tạp

import React from "react";
import { Box, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT
import Link from "next/link"; // <-- THÊM IMPORT

// Định nghĩa kiểu dữ liệu cho một sản phẩm
export interface NavBarProduct {
  id: number;
  name: string;
  image: string | StaticImageData; // <-- SỬA KIỂU DỮ LIỆU
  price: number;
  originalPrice?: number;
  discount?: number;
  unit: string;
  stockStatus: string;
}

interface NavBarProductCardProps {
  product: NavBarProduct;
}

const NavBarProductCard: React.FC<NavBarProductCardProps> = ({ product }) => {
  // Xử lý ảnh
  const actualImageSrc =
    typeof product.image === "string" ? product.image : product.image.src;

  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    });
  };

  return (
    <Link href="#" passHref style={{ textDecoration: "none" }}>
      <Box
        sx={{
          position: "relative",
          width: "172px",
          height: "318px",
          background: "#FFFFFF",
          border: "1px solid #E6E6E6",
          borderRadius: "8px",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          cursor: "pointer",
          transition:
            "box-shadow 0.3s ease-in-out, border-color 0.3s ease-in-out",
          "&:hover": {
            borderColor: "#80CE16",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
          },
        }}
      >
        {/* Thẻ giảm giá (Tag sale) */}
        {product.discount && (
          <Box
            sx={{
              position: "absolute",
              left: "16px",
              top: "16px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "3px 8px",
              background: "#EA4B48",
              borderRadius: "4px",
              zIndex: 1,
            }}
          >
            <Typography
              sx={{ fontWeight: 500, fontSize: "14px", color: "#FFFFFF" }}
            >
              -{product.discount}%
            </Typography>
          </Box>
        )}

        {/* Ảnh sản phẩm */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "16px",
            height: "172px",
          }}
        >
          <Box
            component="img"
            src={actualImageSrc} // <-- SỬA BIẾN
            alt={product.name}
            sx={{ width: "140px", height: "140px", objectFit: "contain" }}
          />
        </Box>

        {/* Thông tin sản phẩm */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            padding: "4px 16px 16px",
            gap: "6px",
            flexGrow: 1,
          }}
        >
          {/* Tên sản phẩm */}
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: "14px",
              lineHeight: "150%",
              color: "#4D4D4D",
              height: "42px", // Giới hạn 2 dòng
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {product.name}
          </Typography>

          {/* Khối giá */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              height: "47px",
            }}
          >
            {product.originalPrice && (
              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#999999",
                  textDecoration: "line-through",
                }}
              >
                {formatPrice(product.originalPrice)}
              </Typography>
            )}
            <Typography
              sx={{ fontWeight: 600, fontSize: "18px", color: "#2C742F" }}
            >
              {formatPrice(product.price)} / {product.unit}
            </Typography>
          </Box>

          {/* Trạng thái kho */}
          <Box
            sx={{
              padding: "2px 6px",
              background: "#F2F2F2",
              borderRadius: "4px",
            }}
          >
            <Typography
              sx={{ fontWeight: 400, fontSize: "14px", color: "#666666" }}
            >
              {product.stockStatus}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Link>
  );
};

export default NavBarProductCard;
