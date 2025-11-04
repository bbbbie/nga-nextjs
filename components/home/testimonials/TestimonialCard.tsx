// components/home/testimonials/TestimonialCard.tsx
import React from "react";
import { Avatar, Box, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT IMPORT ẢNH
import { vector } from "@/app/images/testimonials";

interface TestimonialCardProps {
  quote: string;
  avatarSrc: string | StaticImageData; // <-- SỬA KIỂU DỮ LIỆU
  customerName: string;
  customerRole: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  avatarSrc,
  customerName,
  customerRole,
}) => {
  // Xử lý ảnh
  const actualAvatarSrc =
    typeof avatarSrc === "string" ? avatarSrc : avatarSrc.src;
  const actualVectorSrc = typeof vector === "string" ? vector : vector.src;

  return (
    <Box
      sx={{
        width: "415px",
        height: "391px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "15px",
      }}
    >
      {/* Phần Hộp thoại (Quote Box) */}
      <Box
        sx={{
          width: "424px",
          height: "252px",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "0px",
            left: "50%",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderTop: "12px solid #FFFFFF",
          },
        }}
      >
        {/* Box nội dung bên trong có viền */}
        <Box
          sx={{
            width: "424px",
            height: "240px",
            bgcolor: "#FFFFFF",
            border: "1px solid #E6E6E6",
            borderRadius: "8px",
            p: "32px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <Box
            component="img"
            src={actualVectorSrc} // <-- SỬA BIẾN
            alt="Quote Icon"
            sx={{
              position: "absolute",
              top: "32px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "40px",
              height: "32px",
            }}
          />
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#406B42",
              paddingTop: "56px",
            }}
          >
            {quote}
          </Typography>
        </Box>
      </Box>

      {/* Thông tin người dùng */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "104px",
          height: "123px",
          gap: "14px",
        }}
      >
        <Avatar
          src={actualAvatarSrc} // <-- SỬA BIẾN
          alt={customerName}
          sx={{ width: 64, height: 64 }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#618062",
              lineHeight: "150%",
            }}
          >
            {customerRole}
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 500,
              color: "#002603",
              lineHeight: "150%",
              whiteSpace: "nowrap",
            }}
          >
            {customerName}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default TestimonialCard;
