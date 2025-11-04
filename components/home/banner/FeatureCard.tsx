// components/home/banner/FeatureCard.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT NÀY

interface FeatureCardProps {
  iconSrc: string | StaticImageData; // <-- SỬA LẠI: Chấp nhận cả string và object
  title: string;
  subtitle: string;
  highlighted?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  iconSrc,
  title,
  subtitle,
  highlighted = false,
}) => {
  // Lấy đường dẫn chính xác từ object ảnh
  const actualIconSrc = typeof iconSrc === "string" ? iconSrc : iconSrc.src;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        width: "312px",
        py: "30px",
        boxShadow: highlighted ? "inset 0px -3px 0px #00B307" : "none",
        position: "relative",
        zIndex: highlighted ? 1 : 0,
        my: "6px",
      }}
    >
      {/* Icon Container */}
      <Box
        sx={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#F0F2F2",
          flexShrink: 0,
        }}
      >
        <Box // <-- ĐỔI TỪ <img> SANG <Box>
          component="img"
          src={actualIconSrc} // <-- SỬA LẠI BIẾN
          alt={title}
          sx={{ width: "40px", height: "40px" }}
        />
      </Box>

      {/* Info */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Typography
          sx={{ fontWeight: 600, fontSize: "16px", color: "#1A1A1A" }}
        >
          {title}
        </Typography>
        <Typography
          sx={{ fontWeight: 400, fontSize: "14px", color: "#999999" }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );
};

export default FeatureCard;
