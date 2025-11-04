// components/home/banner/BannerRight.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import Link from "next/link"; // <-- THÊM: Dùng Link của Next.js
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// CẬP NHẬT ĐƯỜNG DẪN IMPORT (giả sử bạn copy folder 'assets' vào gốc dự án)
import { thuocQcao, Anhnen } from "../../../app/images/banner/";

const BottomPromoBanner: React.FC = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "423px",
        height: "228px",
        borderRadius: "10px",
        overflow: "hidden",
        // SỬA LẠI CÁCH DÙNG ẢNH NỀN
        backgroundImage: `linear-gradient(0deg, rgba(44, 116, 47, 0.9), rgba(44, 116, 47, 0.9)), url(${Anhnen.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Info box */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "32px",
          textAlign: "center",
          color: "#FFFFFF",
          px: "40px",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 500,
            lineHeight: "100%",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
          }}
        >
          best seller
        </Typography>

        <Typography
          sx={{
            fontSize: "32px",
            fontWeight: 600,
            lineHeight: "150%",
          }}
        >
          Ưu đãi đặc biệt của tháng
        </Typography>

        {/* Button */}
        <Link href="#" passHref style={{ textDecoration: "none" }}>
          <Box // Dùng Box thay cho MUI Link để style
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              borderRadius: "43px",
              color: "#80CE16",
            }}
          >
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 600,
                lineHeight: "150%",
              }}
            >
              Mua ngay
            </Typography>
            <ArrowForwardIcon sx={{ fontSize: "18px" }} />
          </Box>
        </Link>
      </Box>
    </Box>
  );
};

const BannerRight: React.FC = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        width: "423px",
      }}
    >
      <Box
        component="img"
        src={thuocQcao.src} // <-- SỬA LẠI CÁCH DÙNG ẢNH
        alt="Quảng cáo thuốc"
        sx={{
          borderRadius: "10px",
          objectFit: "cover",
          width: "100%",
        }}
      />
      <BottomPromoBanner />
    </Box>
  );
};

export default BannerRight;
