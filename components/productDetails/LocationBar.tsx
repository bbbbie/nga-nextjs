// components/productDetails/LocationBar.tsx
import React from "react";
import { Box, Breadcrumbs, Typography } from "@mui/material";
import Link from "next/link"; // <-- THÊM IMPORT
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

const LocationBar: React.FC = () => {
  const linkStyle = {
    fontWeight: 400,
    fontSize: "16px",
    color: "#999999",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    "&:hover": {
      textDecoration: "underline",
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "72px",
        py: "24px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      <Breadcrumbs
        separator={
          <NavigateNextIcon sx={{ color: "#999999" }} fontSize="small" />
        }
        aria-label="breadcrumb"
      >
        <Link href="/" passHref style={{ textDecoration: "none" }}>
          <Box component="span" sx={linkStyle}>
            <HomeOutlinedIcon sx={{ fontSize: "24px" }} />
          </Box>
        </Link>
        <Link
          href="/thuc-pham-chuc-nang"
          passHref
          style={{ textDecoration: "none" }}
        >
          <Box component="span" sx={linkStyle}>
            Thực phẩm chức năng
          </Box>
        </Link>
        <Link
          href="/vitamin-khoang-chat"
          passHref
          style={{ textDecoration: "none" }}
        >
          <Box component="span" sx={linkStyle}>
            Vitamin & Khoáng chất
          </Box>
        </Link>

        <Typography
          sx={{ fontWeight: 400, fontSize: "16px", color: "#80CE16" }}
        >
          Vitamin tổng hợp
        </Typography>
      </Breadcrumbs>
    </Box>
  );
};

export default LocationBar;
