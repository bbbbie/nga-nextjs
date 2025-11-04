"use client"; // <-- BẮT BUỘC: Vì có Button và Input

import React from "react";
import { Box, Typography, InputBase, Button } from "@mui/material";

const Newsletter: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "128px",
        bgcolor: "#2B572E",
        py: "32px",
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
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Phần Heading bên trái */}
        <Box>
          <Typography
            sx={{
              fontSize: "24px",
              fontWeight: 500,
              color: "white",
              lineHeight: "150%",
            }}
          >
            Đăng ký nhận ưu đãi mới nhất
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "#B3B3B3",
              lineHeight: "150%",
            }}
          >
            Nhập Email để nhận khuyến mãi từ Nga Pharma
          </Typography>
        </Box>

        {/* Phần Subscribe bên phải */}
        <Box
          sx={{
            position: "relative",
            width: "536px",
            height: "52px",
          }}
        >
          <InputBase
            placeholder="Nhập địa chỉ email"
            sx={{
              width: "100%",
              height: "100%",
              bgcolor: "white",
              borderRadius: "46px",
              border: "1px solid #E6E6E6",
              boxSizing: "border-box",
              padding: "14px 170px 14px 24px",
              fontSize: "16px",
              "& .MuiInputBase-input::placeholder": {
                color: "#808080",
                opacity: 1,
              },
            }}
          />
          <Button
            variant="contained"
            sx={{
              position: "absolute",
              right: "3px",
              top: "3px",
              width: "147px",
              height: "46px",
              bgcolor: "#80CE16",
              borderRadius: "43px",
              color: "white",
              fontWeight: 600,
              fontSize: "16px",
              textTransform: "none",
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#70B414",
                boxShadow: "none",
              },
            }}
          >
            Đăng ký
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Newsletter;
