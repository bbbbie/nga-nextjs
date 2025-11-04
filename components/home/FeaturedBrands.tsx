import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { StaticImageData } from "next/image";
// Import logo của bạn (đảm bảo đường dẫn chính xác)
import { Ku, Re, Ro, Ste } from "@/app/images/brand";

// Dữ liệu cho 5 thương hiệu, kết hợp tên và ảnh đã import
const brandsData = [
  { name: "Rohto-Mentholatum", imageSrc: Ro },
  { name: "Remos", imageSrc: Re },
  { name: "Stella", imageSrc: Ste },
  { name: "Kudos", imageSrc: Ku },
  { name: "Stella", imageSrc: Ste }, // Dùng lại ảnh Stella
];

// Component cho từng card thương hiệu
const BrandCard: React.FC<{
  name: string;
  imageSrc: string | StaticImageData;
}> = ({
  // <-- SỬA KIỂU DỮ LIỆU
  name,
  imageSrc,
}) => {
  const actualImageSrc = typeof imageSrc === "string" ? imageSrc : imageSrc.src;
  return (
    <Box
      sx={{
        // --- CSS cho một Brand Card ---
        boxSizing: "border-box",
        width: "244.8px",
        height: "167px",
        background: "#FFFFFF",
        border: "1px solid transparent", // Viền mặc định trong suốt
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        gap: "12px",
        flexGrow: 1, // Để các card co giãn đều
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          borderColor: "#80CE16",
          boxShadow: "0px 0px 12px rgba(32, 181, 38, 0.32)",
        },
      }}
    >
      {/* Vùng chứa logo */}
      <Box
        sx={{
          width: "100%",
          height: "80px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          component="img"
          src={actualImageSrc}
          alt={name}
          sx={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
          }}
        />
      </Box>

      {/* Tên thương hiệu */}
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: "18px",
          lineHeight: "150%",
          textAlign: "center",
          color: "#1A1A1A",
        }}
      >
        {name}
      </Typography>
    </Box>
  );
};

const FeaturedBrands: React.FC = () => {
  return (
    // "Khung lớn" của cả section
    <Box
      sx={{
        background: "#2B572E",
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* Container nội dung 1320px */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Phần Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "48px",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "32px",
              lineHeight: "150%",
              color: "#FFFFFF",
            }}
          >
            Thương hiệu nổi bật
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

        {/* Phần Logo Brand */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {brandsData.map((brand, index) => (
            <BrandCard
              key={index}
              name={brand.name}
              imageSrc={brand.imageSrc}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default FeaturedBrands;
