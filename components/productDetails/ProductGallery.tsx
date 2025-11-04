"use client"; // <-- BẮT BUỘC: Vì dùng useState và onClick

import React, { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { StaticImageData } from "next/image";

// CẬP NHẬT IMPORT ẢNH
import { productImages } from "@/app/images/product";
import { cop, fb, is, x } from "@/app/images/icon";

// Xử lý ảnh social (đổi tên biến để tránh trùng lặp)
const socialLinks = [
  { img: (fb as StaticImageData).src, alt: "Facebook" },
  { img: (x as StaticImageData).src, alt: "Twitter" },
  { img: (is as StaticImageData).src, alt: "Instagram" },
  { img: (cop as StaticImageData).src, alt: "Link" },
];

// Xử lý mảng ảnh sản phẩm
const productImagesSrc = productImages.map((img) =>
  typeof img === "string" ? img : (img as StaticImageData).src
);

const ProductGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box
      sx={{
        width: "536px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
      }}
    >
      {/* Main Image */}
      <Box
        component="img"
        src={productImagesSrc[activeIndex]} // Dùng mảng đã xử lý
        sx={{
          width: "536px",
          height: "536px",
          objectFit: "contain",
          borderRadius: "8px",
        }}
      />

      {/* Horizontal Thumbnail Slider */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <IconButton size="small">
          <ArrowBackIosNewIcon />
        </IconButton>
        <Box sx={{ display: "flex", gap: "12px" }}>
          {productImagesSrc.map(
            (
              imgSrc,
              index // Dùng mảng đã xử lý
            ) => (
              <Box
                key={index}
                component="img"
                src={imgSrc}
                onClick={() => setActiveIndex(index)}
                sx={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "6px",
                  border:
                    index === activeIndex
                      ? "2px solid #80CE16"
                      : "1px solid #E6E6E6",
                  cursor: "pointer",
                  p: "8px",
                  boxSizing: "border-box",
                }}
              />
            )
          )}
        </Box>
        <IconButton size="small">
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>

      {/* Share Section */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Typography
          sx={{ fontWeight: 400, fontSize: "16px", color: "#1A1A1A" }}
        >
          Chia sẻ:
        </Typography>
        <Box sx={{ display: "flex", gap: "5px" }}>
          {socialLinks.map(
            (
              { img, alt } // Dùng mảng đã xử lý
            ) => (
              <IconButton
                key={alt}
                sx={{
                  width: "40px",
                  height: "40px",
                  p: 0,
                  "&:hover": {
                    bgcolor: "#20B5261A",
                  },
                  borderRadius: "50%",
                }}
              >
                <Box
                  component="img"
                  src={img}
                  alt={alt}
                  sx={{
                    width: "40px",
                    height: "40px",
                    objectFit: "contain",
                  }}
                />
              </IconButton>
            )
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ProductGallery;
