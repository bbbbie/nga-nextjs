// components/layout/TopBar.tsx
import React from "react";
import { Box, Typography, Link, Divider } from "@mui/material";
import { StaticImageData } from "next/image"; // Import kiểu dữ liệu

// --- BẮT ĐẦU SỬA ---
// Dùng đường dẫn TƯƠNG ĐỐI để trỏ đến file index.ts của bạn
// ../ (đi ra khỏi thư mục layout)
// ../ (đi ra khỏi thư mục components)
// app/images/icon/topbar (đi vào thư mục ảnh của bạn)
import { SalesIcon1, VnIcon, PhoneIcon } from "../../app/images/icon/topbar";
// --- KẾT THÚC SỬA ---

const TopBar: React.FC = () => {
  // Xử lý để lấy đường dẫn .src từ object ảnh
  const salesIcon1Src = (SalesIcon1 as StaticImageData).src;
  const vnIconSrc = (VnIcon as StaticImageData).src;
  const phoneIconSrc = (PhoneIcon as StaticImageData).src;

  return (
    <Box
      sx={{
        width: "100%",
        height: "50px",
        bgcolor: "#F6F7F7",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1920px",
          gap: "40px",
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
          py: "12px",
          mx: "auto",
        }}
      >
        {/* === PHẦN BÊN TRÁI === */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: "14px",
              lineHeight: "150%",
              color: "#666666",
              whiteSpace: "nowrap",
            }}
          >
            Chào mừng bạn đến với Nga Pharma!
          </Typography>
        </Box>

        {/* === PHẦN Ở GIỮA (KHUYẾN MÃI) === */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={salesIcon1Src} // <-- Dùng biến .src
            alt="sale icon"
            sx={{ width: "18px", height: "18px" }}
          />
          <Typography
            sx={{
              fontSize: "16px",
              lineHeight: "150%",
              color: "#2C742F",
            }}
          >
            <Box component="span" sx={{ fontWeight: 400 }}>
              Giảm 50%
            </Box>
            {" các mặt hàng | "}
            <Link
              href="#"
              underline="always"
              sx={{
                color: "inherit",
                fontWeight: 700,
              }}
            >
              Mua ngay
            </Link>
          </Typography>
        </Box>

        {/* === PHẦN BÊN PHẢI === */}
        <Box
          sx={{
            flex: 1,
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "20px",
          }}
        >
          {/* Ngôn ngữ */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Box
              component="img"
              src={vnIconSrc} // <-- Dùng biến .src
              alt="Vietnam Flag"
              sx={{ width: "28px", height: "20px", borderRadius: "2px" }}
            />
            <Typography
              sx={{
                color: "#666666",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "150%",
              }}
            >
              VIE
            </Typography>
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "20px", borderColor: "#CCCCCC" }}
          />
          {/* Điện thoại */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Box
              component="img"
              src={phoneIconSrc} // <-- Dùng biến .src
              alt="phone"
              sx={{ width: "20px", height: "20px" }}
            />
            <Typography
              sx={{
                color: "#666666",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "150%",
                whiteSpace: "nowrap",
              }}
            >
              0935 878 440
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default TopBar;
