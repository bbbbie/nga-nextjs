// components/layout/Footer.tsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import Link from "next/link"; // <-- Dùng Link của Next.js
import { StaticImageData } from "next/image"; // <-- Import kiểu dữ liệu ảnh

// --- SỬA LẠI IMPORT ---
// Import ảnh bằng đường dẫn tương đối từ file `index.ts` trong `app/images`
import { logo, proxy } from "../../app/images/icon/footer";
// --- KẾT THÚC SỬA ---

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // --- THÊM XỬ LÝ ẢNH ---
  // Lấy đường dẫn .src từ object ảnh đã import
  const logoSrc = (logo as StaticImageData).src;
  const proxySrc = (proxy as StaticImageData).src;
  // --- KẾT THÚC XỬ LÝ ẢNH ---

  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        py: "50px",
        background: "#1A1A1A",
        width: "100%",
      }}
    >
      {/* Footer Content Container */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          margin: "0 auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: { xs: 4, md: 8 },
          boxSizing: "border-box",
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "50px" },
        }}
      >
        {/* Company Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "16px",
            width: { xs: "100%", md: "346px" },
            height: "auto",
          }}
        >
          {/* Logo Image */}
          <Box
            component="img"
            src={logoSrc} // <-- SỬA BIẾN
            alt="Nga Pharma Logo"
            sx={{
              width: "196px",
              height: "36px",
              objectFit: "contain",
              objectPosition: "left center",
            }}
          />

          {/* Address */}
          <Typography
            component="address"
            sx={{
              width: "100%",
              height: "auto",
              fontFamily: "SVN-Poppins, sans-serif",
              fontStyle: "normal",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              color: "#999999",
            }}
          >
            Địa chỉ: Tòa Nhà Vincom Center Đồng Khởi, 99 Lê Thánh Tôn, Phường
            Bến Nghé, Quận 1, Thành Phố Hồ Chí Minh, Việt Nam
          </Typography>

          {/* CTA Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "16px",
              width: "100%",
              flexWrap: "wrap",
            }}
          >
            {/* Hotline Button */}
            <Button
              sx={{
                padding: "6px 0px",
                background: "#1A1A1A",
                boxShadow: "0px 1.5px 0px #20B526",
                border: "none",
                borderRadius: 0,
                fontFamily: "SVN-Poppins, sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                color: "#FFFFFF",
                textTransform: "none",
                "&:hover": {
                  background: "#1A1A1A",
                  transform: "translateY(-1px)",
                  boxShadow: "0px 2.5px 0px #20B526",
                },
              }}
            >
              0935 878 440
            </Button>

            <Typography
              sx={{
                fontSize: "16px",
                color: "#808080",
              }}
              aria-hidden="true"
            >
              |
            </Typography>

            {/* Email Link (Sửa lại) */}
            <Link
              href="mailto:cskh@ngapharma.com"
              passHref
              style={{ textDecoration: "none" }}
            >
              <Typography
                component="span" // Dùng Typography để style
                sx={{
                  padding: "6px 0px",
                  background: "#1A1A1A",
                  boxShadow: "0px 1.5px 0px #20B526",
                  fontFamily: "SVN-Poppins, sans-serif",
                  fontWeight: 500,
                  fontSize: "16px",
                  color: "#FFFFFF",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    boxShadow: "0px 2.5px 0px #20B526",
                  },
                }}
              >
                cskh@ngapharma.com
              </Typography>
            </Link>
          </Box>
        </Box>

        {/* My Account Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
            width: { xs: "100%", md: "204px" },
            height: "auto",
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: "18px",
              color: "#FFFFFF",
            }}
          >
            Về Nga Pharma
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {/* Sửa lại cách dùng Link và style */}
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Giới thiệu về Nga Pharma
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Danh mục sản phẩm
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Cửa hàng
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Liên hệ
              </Typography>
            </Link>
          </Box>
        </Box>

        {/* Help Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
            width: { xs: "100%", md: "184px" },
            height: "auto",
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: "18px",
              color: "#FFFFFF",
            }}
          >
            Thông tin chung
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Câu hỏi thường gặp
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Điều khoản & điều kiện
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Chính sách bảo mật
              </Typography>
            </Link>
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: "16px",
                  color: "#999999",
                  "&:hover": { color: "#FFFFFF" },
                }}
              >
                Chính sách thanh toán
              </Typography>
            </Link>
          </Box>
        </Box>

        {/* Proxy Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
            width: { xs: "100%", md: "280px" },
            height: "auto",
          }}
        >
          <Box
            component="img"
            src={proxySrc} // <-- SỬA BIẾN
            alt="Certification"
            sx={{
              width: "280px",
              height: "153px",
              objectFit: "contain",
            }}
            loading="lazy"
          />
        </Box>
      </Box>

      {/* Copyright Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "24px 0px",
          width: "100%",
          maxWidth: "1320px",
          background: "#1A1A1A",
          boxShadow: "0px -1px 0px #333333",
          mt: "60px",
        }}
      >
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "14px",
            color: "#999999",
            textAlign: "center",
          }}
        >
          © {currentYear} NgaPharma. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
