"use client"; // BẮT BUỘC: Vì component này có IconButton với onClick

import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { StaticImageData } from "next/image"; // Import kiểu dữ liệu

// CẬP NHẬT ĐƯỜNG DẪN IMPORT (Sử dụng alias @/ nếu bạn đã setup)
// Giả sử file index.ts của bạn nằm ở @/assets/images/...
import { giam10 } from "../../../app/images/banner"; // CẬP NHẬT ĐƯỜNG DẪN IMPORT
import { Logo } from "../../../app/images/icon/middlebar"; // Giữ nguyên import của bạn

const BannerLeft: React.FC = () => {
  // --- BẮT ĐẦU SỬA Ở ĐÂY ---
  // Xử lý để lấy đường dẫn .src từ object ảnh
  // Chúng ta ép kiểu StaticImageData để TypeScript hiểu
  const giam10Src = (giam10 as StaticImageData).src;
  const logoSrc = (Logo as StaticImageData).src;
  // --- KẾT THÚC SỬA Ở ĐÂY ---

  return (
    <Box
      sx={{
        position: "relative",
        width: "872px",
        aspectRatio: "872 / 480",
        borderRadius: "10px",
        overflow: "hidden",
        p: "24px 0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundImage: `url(${giam10Src})`, // <-- SỬA LẠI: Dùng biến .src
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Logo */}
      <Box sx={{ position: "absolute", top: 12, left: 24, zIndex: 1 }}>
        <Box
          sx={{
            position: "absolute",
            width: "335px",
            height: "100px",
            background: "#1CA04C",
            left: "-25px",
            top: "12px",
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: "23px",
            top: "20px",
            left: "100px",
          }}
        >
          <Box
            component="img"
            src={logoSrc} // <-- SỬA LẠI: Dùng biến .src
            alt="Nga Pharma Logo"
            sx={{ height: "22px" }}
          />
          <Typography
            sx={{
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "24px",
              fontStyle: "italic",
              alignItems: "center",
              letterSpacing: "-0.02em",
            }}
          >
            NGA PHARMA
          </Typography>
        </Box>
      </Box>
      {/* Arrows */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          width: "100%",
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "space-between",
          px: "24px",
          zIndex: 2,
        }}
      >
        <IconButton
          sx={{
            bgcolor: "white",
            border: "1px solid #DAE6DA",
            width: 45,
            height: 45,
            "&:hover": { bgcolor: "#f0f0f0" },
          }}
        >
          <ArrowBackIosNewIcon sx={{ color: "#002603", fontSize: "16px" }} />
        </IconButton>
        <IconButton
          sx={{
            bgcolor: "white",
            border: "1px solid #DAE6DA",
            width: 45,
            height: 45,
            "&:hover": { bgcolor: "#f0f0f0" },
          }}
        >
          <ArrowForwardIosIcon sx={{ color: "#002603", fontSize: "16px" }} />
        </IconButton>
      </Box>
      {/* Tracker */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          zIndex: 2,
          top: "260px",
          position: "absolute",
        }}
      >
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#E6E6E6",
          }}
        />
        <Box
          sx={{
            width: 16,
            height: 8,
            borderRadius: "50px",
            background: "#95EA1F",
          }}
        />
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#E6E6E6",
          }}
        />
      </Box>
    </Box>
  );
};

export default BannerLeft;
