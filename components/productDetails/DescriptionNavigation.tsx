"use client"; // <-- BẮT BUỘC: Vì có onClick

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { StaticImageData } from "next/image";

// CẬP NHẬT IMPORT ẢNH
import { CategoryIcon } from "@/app/images/category";

interface DescriptionNavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const navLinks = [
  "Mô tả sản phẩm",
  "Thành phần",
  "Công dụng",
  "Cách dùng",
  "Tác dụng phụ",
  "Lưu ý",
  "Bảo quản",
];

const DescriptionNavigation: React.FC<DescriptionNavigationProps> = ({
  activeSection,
  setActiveSection,
}) => {
  // Xử lý ảnh
  const actualIconSrc =
    typeof CategoryIcon === "string"
      ? CategoryIcon
      : (CategoryIcon as StaticImageData).src;

  return (
    <Box
      sx={{
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "288px",
        background: "#FFFFFF",
        border: "1px solid #E6E6E6",
        borderRadius: "8px",
        flexShrink: 0,
        height: "fit-content", // Thêm để chiều cao vừa vặn
      }}
    >
      {/* Heading */}
      <Box
        sx={{
          padding: "24px 0px 16px 20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Typography
          sx={{ fontWeight: 600, fontSize: "18px", color: "#1A1A1A" }}
        >
          Thông tin chi tiết
        </Typography>
      </Box>

      {/* Navigation Links */}
      {navLinks.map((link) => {
        const isActive = activeSection === link;
        return (
          <Button
            key={link}
            onClick={() => setActiveSection(link)}
            fullWidth
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              padding: "16px",
              background: isActive ? "#EDF2EE" : "#FFFFFF",
              boxShadow: isActive ? "inset 3px 0px 0px #20B526" : "none",
              borderRadius: 0,
              color: "#1A1A1A",
              fontSize: "16px",
              fontWeight: 400,
              textTransform: "none",
              "&:hover": {
                background: isActive ? "#E0E8E2" : "#F5F5F5",
              },
            }}
          >
            {/* Ảnh Icon đã được comment ra trong code gốc, 
                nhưng nếu dùng, nó sẽ cần <Box component="img">
            <Box
              component="img"
              src={actualIconSrc}
              alt={link}
              sx={{ width: 32, height: 32, mr: 1 }} // Thêm margin
            />
            */}
            {link}
          </Button>
        );
      })}
    </Box>
  );
};

export default DescriptionNavigation;
