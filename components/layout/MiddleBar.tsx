"use client"; // <-- Thêm vào vì có TextField và Button

import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Divider,
  Badge,
} from "@mui/material";
import { StaticImageData } from "next/image"; // <-- Thêm Import

// --- BẮT ĐẦU SỬA ---
// Sửa lại import cho đúng với cấu trúc thư mục
// Giả sử file index.ts của bạn ở 'app/images/icon/middlebar'
import { Bag, User, Logo, Search } from "../../app/images/icon/middlebar";
// --- KẾT THÚC SỬA ---

const MiddleBar: React.FC = () => {
  // --- THÊM XỬ LÝ ẢNH ---
  const logoSrc = (Logo as StaticImageData).src;
  const searchSrc = (Search as StaticImageData).src;
  const userSrc = (User as StaticImageData).src;
  const bagSrc = (Bag as StaticImageData).src;
  // --- KẾT THÚC XỬ LÝ ẢNH ---

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "96px",
          gap: "40px",
          width: "100%",
          maxWidth: "1920px",
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={logoSrc} // <-- SỬA BIẾN
            alt="Nga Pharma Logo"
            sx={{ width: "196px", height: "36px" }}
          />
        </Box>

        {/* Search Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "500px",
            height: "48px",
            border: "1px solid #F2F2F2",
            borderRadius: "6px",
            flexGrow: 1,
            pr: "3px",
          }}
        >
          <TextField
            fullWidth
            variant="standard"
            placeholder="Tìm tên thuốc, thực phẩm chức năng,..."
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Box
                    component="img"
                    src={searchSrc} // <-- SỬA BIẾN
                    alt="Search Icon"
                    sx={{ width: "20px", height: "20px" }}
                  />
                </InputAdornment>
              ),
              sx: {
                height: "48px",
                px: "16px",
                gap: "8px",
                "& input::placeholder": {
                  fontFamily: "SVN-Poppins",
                  fontWeight: 400,
                  fontSize: "16px",
                  color: "#808080",
                  opacity: 1,
                },
              },
            }}
          />
          <Button
            variant="contained"
            sx={{
              height: "41px",
              width: "98px",
              bgcolor: "#80CE16",
              borderRadius: "4px",
              boxShadow: "none",
              color: "#FFFFFF",
              fontFamily: "SVN-Poppins",
              fontWeight: 600,
              fontSize: "14px",
              textTransform: "none",
              "&:hover": { bgcolor: "#70b414", boxShadow: "none" },
            }}
          >
            Search
          </Button>
        </Box>

        {/* Icons Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "16px",
            flexShrink: 0,
          }}
        >
          {/* Account */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Box
              component="img"
              src={userSrc} // <-- SỬA BIẾN
              alt="Account"
              sx={{ width: "34px", height: "34px" }}
            />
            <Box sx={{ display: { xs: "none", lg: "block" } }}>
              <Typography
                sx={{
                  fontFamily: "SVN-Poppins",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "150%",
                  color: "#1A1A1A",
                  whiteSpace: "nowrap",
                }}
              >
                Đăng ký/Đăng nhập
              </Typography>
            </Box>
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ borderColor: "#CCCCCC", height: "24px", alignSelf: "center" }}
          />

          {/* Shopping Cart */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Badge
              badgeContent={2}
              color="primary"
              anchorOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              sx={{
                "& .MuiBadge-badge": {
                  background: "#2C742F",
                  border: "1px solid #FFFFFF",
                  borderRadius: "16px",
                  width: "15px",
                  height: "15px",
                  minWidth: "15px",
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  fontSize: "10px",
                  lineHeight: "10px",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  top: "10px",
                  left: "22px",
                },
              }}
            >
              <Box
                component="img"
                src={bagSrc} // <-- SỬA BIẾN
                alt="Shopping Bag"
                sx={{ width: "34px", height: "34px" }}
              />
            </Badge>

            <Box sx={{ display: { xs: "none", lg: "block" } }}>
              <Typography
                sx={{
                  fontFamily: "SVN-Poppins",
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "130%",
                  color: "#4D4D4D",
                }}
              >
                Giỏ hàng:
              </Typography>
              <Typography
                sx={{
                  fontFamily: "SVN-Poppins",
                  fontWeight: 700,
                  fontSize: "16px",
                  lineHeight: "150%",
                  color: "#1A1A1A",
                }}
              >
                57.000 VNĐ
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default MiddleBar;
