// components/home/categories/CategoryCard.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import Link from "next/link"; // <-- THAY ĐỔI: Dùng Link của Next.js để điều hướng nội bộ
import { StaticImageData } from "next/image"; // <-- THÊM: Import kiểu dữ liệu ảnh

interface CategoryCardProps {
  imageSrc: string | StaticImageData; // <-- THAY ĐỔI: Chấp nhận cả hai kiểu
  name: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ imageSrc, name }) => {
  // Xử lý vì imageSrc có thể là string (URL) hoặc object (StaticImageData)
  const actualImageSrc = typeof imageSrc === "string" ? imageSrc : imageSrc.src;

  return (
    <Link
      href="#" // Sau này sẽ đổi thành /categories/ten-danh-muc
      passHref
      style={{ textDecoration: "none" }} // Xóa gạch chân của Next Link
    >
      <Box
        sx={{
          boxSizing: "border-box",
          width: "133px",
          height: "182px",
          background: "#FFFFFF",
          border: "1px solid #EDEDED",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 16px",
          gap: "20px",
          color: "text.primary",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            borderColor: "#80CE16",
            boxShadow: "0px 0px 12px rgba(32, 181, 38, 0.32)",
            position: "relative",
            zIndex: 1,
          },
        }}
      >
        {/* Nội dung Icon */}
        <Box
          component="img"
          src={actualImageSrc} // <-- THAY ĐỔI: Sử dụng biến đã xử lý
          alt={name}
          sx={{ width: "64px", height: "64px", objectFit: "contain" }}
        />
        {/* Khung chứa chữ */}
        <Box
          sx={{
            width: "101px",
            height: "34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "14px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#1A1A1A",
            }}
          >
            {name}
          </Typography>
        </Box>
      </Box>
    </Link>
  );
};

export default CategoryCard;
