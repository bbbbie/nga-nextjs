"use client"; // BẮT BUỘC: Vì có onClick và logic hover

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { StaticImageData } from "next/image";
import Link from "next/link";

// Cập nhật đường dẫn
import type { NavBarProduct } from "./NavBarProductCard";
import NavBarProductCard from "./NavBarProductCard";

// --- BẮT ĐẦU SỬA LỖI Ở ĐÂY ---
interface CategoriesLV2Props {
  currentLv2Items: { title: string; imgSrc: string | StaticImageData }[]; // <-- ĐÃ THÊM DẤU []
  featuredProducts: NavBarProduct[];
  onSubItemClick: (index: number) => void;
  activeSubCategoryIndex: number | null;
}
// --- KẾT THÚC SỬA LỖI Ở ĐÂY ---

const CategoriesLV2: React.FC<CategoriesLV2Props> = ({
  currentLv2Items,
  featuredProducts,
  onSubItemClick,
  activeSubCategoryIndex,
}) => {
  const shouldShowFeatured = activeSubCategoryIndex === 0;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: "24px",
        gap: "24px",
        width: "1008px",
        height: "682px",
        backgroundColor: "#F6F7F7",
      }}
    >
      {/* Layout lưới cho các mục con */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "24px",
          width: "960px",
        }}
      >
        {currentLv2Items.map((item, index) => {
          // Dòng 50 giờ đã hợp lệ
          const isActive = activeSubCategoryIndex === index;
          // Xử lý ảnh
          const actualItemImgSrc =
            typeof item.imgSrc === "string" ? item.imgSrc : item.imgSrc.src;

          return (
            <Box
              key={index}
              onClick={() => onSubItemClick(index)}
              sx={{
                display: "flex",
                alignItems: "center",
                padding: "24px",
                gap: "16px",
                width: "304px",
                height: "96px",
                borderRadius: "8px",
                cursor: "pointer",
                border: isActive
                  ? "1px solid #80CE16"
                  : "1px solid transparent",
                backgroundColor: "#FFFFFF",
                "&:hover": {
                  borderColor: "#80CE16",
                  "& .category-item-title": {
                    fontWeight: 500,
                    color: "#2C742F",
                  },
                },
              }}
            >
              {item.imgSrc === "more" ? (
                <Box
                  sx={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#EDF2EE",
                    borderRadius: "50%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Box
                    sx={{
                      width: "6px",
                      height: "6px",
                      background: "#2C742F",
                      borderRadius: "50%",
                    }}
                  />
                  <Box
                    sx={{
                      width: "6px",
                      height: "6px",
                      background: "#2C742F",
                      borderRadius: "50%",
                    }}
                  />
                  <Box
                    sx={{
                      width: "6px",
                      height: "6px",
                      background: "#2C742F",
                      borderRadius: "50%",
                    }}
                  />
                </Box>
              ) : (
                <Box
                  component="img"
                  src={actualItemImgSrc}
                  alt={item.title}
                  sx={{ width: 48, height: 48 }}
                />
              )}
              <Typography
                className="category-item-title"
                sx={{
                  fontWeight: isActive ? 500 : 400,
                  fontSize: "16px",
                  lineHeight: "150%",
                  color: isActive ? "#2C742F" : "#1A1A1A",
                }}
              >
                {item.title}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Chỉ hiển thị khi điều kiện đúng */}
      {shouldShowFeatured && (
        <>
          <Box sx={{ width: "960px", borderBottom: "1px solid #E6E6E6" }} />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              width: "960px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                height: "36px",
              }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "24px" }}>
                Bán chạy nhất
              </Typography>
              <Box
                sx={{
                  width: "1px",
                  height: "24px",
                  backgroundColor: "#999999",
                  opacity: 0.4,
                }}
              />
              <Link href="#" passHref style={{ textDecoration: "none" }}>
                <Button
                  component="span"
                  variant="text"
                  endIcon={<KeyboardArrowRightIcon />}
                  sx={{ p: 0, textTransform: "none" }}
                >
                  <Typography
                    sx={{ fontWeight: 400, fontSize: "20px", color: "#80CE16" }}
                  >
                    Xem tất cả
                  </Typography>
                </Button>
              </Link>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              {featuredProducts.map((product) => (
                <NavBarProductCard key={product.id} product={product} />
              ))}
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default CategoriesLV2;
