"use client"; // <-- BẮT BUỘC: Vì có Button

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT IMPORT ẢNH
import { Why, Check } from "@/app/images/whychoose";

const featuresData = [
  {
    title: "Tầm nhìn",
    description:
      "Tầm nhìn của chúng tôi: Trở thành nền tảng công nghệ y tế lớn nhất Đông Nam Á, tiên phong trong ứng dụng và phát triển công nghệ vào hệ thống y tế vì sức khỏe cộng đồng.",
  },
  {
    title: "Sứ mệnh",
    description:
      "Sứ mệnh của chúng tôi: Ứng dụng mô hình hiện đại nhất để giải quyết vấn đề y tế một cách nhanh chóng và chất lượng.",
  },
];

const WhyChoose: React.FC = () => {
  // Xử lý ảnh
  const whySrc = typeof Why === "string" ? Why : Why.src;
  const checkSrc = typeof Check === "string" ? Check : Check.src;

  return (
    <Box
      sx={{
        width: "100%", // Sửa lại: để linh hoạt
        maxWidth: "1310px", // Giới hạn chiều rộng
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        gap: "26px",
      }}
    >
      {/* 1. Cột bên trái: Hình ảnh */}
      <Box sx={{ flex: "1", maxWidth: "744px" }}>
        <Box
          component="img"
          src={whySrc} // <-- SỬA BIẾN
          alt="Giới thiệu về NGAPHARMA"
          sx={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </Box>

      {/* 2. Cột bên phải: Khối Info */}
      <Box
        sx={{
          flex: "1",
          maxWidth: "540px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "26px",
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "32px",
            lineHeight: "150%",
            color: "#1A1A1A",
          }}
        >
          Giới thiệu về NGAPHARMA
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {featuresData.map((feature, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "10px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  height: "30px",
                }}
              >
                <Box
                  component="img"
                  src={checkSrc} // <-- SỬA BIẾN
                  alt="Check icon"
                  sx={{
                    width: "24px",
                    height: "24px",
                  }}
                />
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "20px",
                    lineHeight: "150%",
                    color: "#1A1A1A",
                  }}
                >
                  {feature.title}
                </Typography>
              </Box>
              <Box sx={{ pl: "36px" }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "150%",
                    color: "#808080",
                  }}
                >
                  {feature.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box>
          <Button
            variant="contained"
            sx={{
              color: "#FFFFFF",
              width: "184px",
              height: "56px",
              padding: "16px 40px",
              borderRadius: "43px",
              bgcolor: "#80CE16",
              textTransform: "none",
              "&:hover": { bgcolor: "#70b414" },
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
              Xem thêm
            </Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default WhyChoose;
