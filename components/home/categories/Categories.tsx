"use client"; // <-- THÊM: Vì có IconButton (onClick)

import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CategoryCard from "./CategoryCard"; // Giữ nguyên
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// --- BẮT ĐẦU SỬA ---
// Sửa lại import cho đúng (đường dẫn tương đối)
import { CategoryIcon } from "../../../app/images/category";
// --- KẾT THÚC SỬA ---

// Xử lý ảnh
const categoryIconSrc = (CategoryIcon as StaticImageData).src;

// Dữ liệu mẫu - sử dụng đường dẫn chuỗi đã xử lý
const categoriesRow1 = [
  { imageSrc: categoryIconSrc, name: "Thiết bị y tế" },
  { imageSrc: categoryIconSrc, name: "Hàng tiêu dùng" },
  { imageSrc: categoryIconSrc, name: "Dược phẩm" },
  { imageSrc: categoryIconSrc, name: "Thực phẩm chức năng" },
  { imageSrc: categoryIconSrc, name: "Hoá chất diệt côn trùng" },
  { imageSrc: categoryIconSrc, name: "Thiết bị y tế" },
  { imageSrc: categoryIconSrc, name: "Hàng tiêu dùng" },
  { imageSrc: categoryIconSrc, name: "Dược phẩm" },
  { imageSrc: categoryIconSrc, name: "Thực phẩm chức năng" },
  { imageSrc: categoryIconSrc, name: "Hoá chất diệt côn trùng" },
];
const categoriesRow2 = [
  { imageSrc: categoryIconSrc, name: "Thiết bị y tế" },
  { imageSrc: categoryIconSrc, name: "Hàng tiêu dùng" },
  { imageSrc: categoryIconSrc, name: "Dược phẩm" },
  { imageSrc: categoryIconSrc, name: "Thực phẩm chức năng" },
  { imageSrc: categoryIconSrc, name: "Hoá chất diệt côn trùng" },
  { imageSrc: categoryIconSrc, name: "Thiết bị y tế" },
  { imageSrc: categoryIconSrc, name: "Hàng tiêu dùng" },
  { imageSrc: categoryIconSrc, name: "Dược phẩm" },
  { imageSrc: categoryIconSrc, name: "Thực phẩm chức năng" },
  { imageSrc: categoryIconSrc, name: "Hoá chất diệt côn trùng" },
];

const Categories: React.FC = () => {
  return (
    <Box
      sx={{
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        background: "linear-gradient(180deg, #F2F5F3 20.01%, #FFFFFF 100%)",
        borderTop: "1px solid #E6E6E6",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "32px",
          maxWidth: "1320px",
        }}
      >
        {/* 1. Phần tử con 1: Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            height: "45px",
          }}
        >
          <Typography
            sx={{ fontWeight: 600, fontSize: "32px", color: "#1A1A1A" }}
          >
            Danh mục phổ biến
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
                border: "1px solid #E6E6E6",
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

        {/* 2. Phần tử con 2: Khối Lưới Danh Mục */}
        <Box
          sx={{
            width: "1321px",
            height: "363px",
            pt: "1px",
          }}
        >
          {/* Hàng 1 */}
          <Box
            sx={{
              width: "1321px",
              height: "182px",
              display: "flex",
              ml: "-1px",
              mt: "-1px",
            }}
          >
            {categoriesRow1.map((category, index) => (
              <CategoryCard
                key={`row1-${index}`}
                imageSrc={category.imageSrc} // Truyền đường dẫn string
                name={category.name}
              />
            ))}
          </Box>
          {/* Hàng 2 */}
          <Box
            sx={{
              width: "1321px",
              height: "182px",
              display: "flex",
              ml: "-1px",
              mt: "-1px",
            }}
          >
            {categoriesRow2.map((category, index) => (
              <CategoryCard
                key={`row2-${index}`}
                imageSrc={category.imageSrc} // Truyền đường dẫn string
                name={category.name}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Categories;
