// components/home/banner/BannerSale.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT ĐƯỜNG DẪN IMPORT
import {
  chinhhang,
  hasot,
  giatot,
  giam30,
} from "../../../app/images/banner/feature";

// Sửa lại interface
const SaleBannerCard: React.FC<{
  width: string;
  height: string;
  imageSrc: string | StaticImageData; // <-- SỬA LẠI KIỂU DỮ LIỆU
}> = ({ width, height, imageSrc }) => {
  // Xử lý ảnh
  const actualImageSrc = typeof imageSrc === "string" ? imageSrc : imageSrc.src;

  return (
    <Box
      sx={{
        width: width,
        height: height,
        borderRadius: "8px",
        backgroundImage: `url(${actualImageSrc})`, // <-- SỬA LẠI CÁCH DÙNG
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

const BannerSale: React.FC = () => {
  return (
    <Box
      sx={{
        py: "50px",
        pb: "80px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <Box sx={{ height: "48px" }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "32px",
              lineHeight: "150%",
              color: "#1A1A1A",
            }}
          >
            Ưu đãi hàng hãng
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "24px",
            }}
          >
            <SaleBannerCard width="760px" height="380px" imageSrc={hasot} />
            <SaleBannerCard width="536px" height="380px" imageSrc={giam30} />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "24px",
            }}
          >
            <SaleBannerCard width="536px" height="380px" imageSrc={giatot} />
            <SaleBannerCard width="760px" height="380px" imageSrc={chinhhang} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default BannerSale;
