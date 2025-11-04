// components/home/blog/BlogCard.tsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT NÀY
import Link from "next/link"; // <-- THÊM IMPORT NÀY

interface BlogCardProps {
  imageSrc: string | StaticImageData; // <-- SỬA KIỂU DỮ LIỆU
  day: string;
  month: string;
  title: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imageSrc, day, month, title }) => {
  // Xử lý để lấy đúng đường dẫn ảnh
  const actualImageSrc = typeof imageSrc === "string" ? imageSrc : imageSrc.src;

  return (
    <Box
      sx={{
        width: "424px",
        height: "470px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0px 20px 50px rgba(0, 0, 0, 0.08)",
        borderRadius: "8px",
      }}
    >
      {/* Phần hình ảnh */}
      <Box
        sx={{
          width: "424px",
          height: "324px",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={actualImageSrc} // <-- SỬA BIẾN
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "8px 8px 0px 0px",
          }}
        />
        {/* Hộp ngày tháng */}
        <Box
          sx={{
            position: "absolute",
            left: "24px",
            bottom: "24px",
            width: "58px",
            height: "58px",
            bgcolor: "white",
            borderRadius: "4px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#1A1A1A",
              lineHeight: "1",
            }}
          >
            {day}
          </Typography>
          <Typography
            sx={{ fontSize: "14px", color: "#808080", lineHeight: "1.2" }}
          >
            {month}
          </Typography>
        </Box>
      </Box>

      {/* Phần thông tin */}
      <Box
        sx={{
          flexGrow: 1,
          background: "#FFFFFF",
          borderRadius: "0px 0px 8px 8px",
          p: "24px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Tiêu đề bài viết */}
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: "18px",
            lineHeight: "150%",
            color: "#2C742F",
            height: "54px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {title}
        </Typography>

        {/* Nút Read More - Dùng Link của Next.js */}
        <Link
          href="#"
          passHref
          style={{ textDecoration: "none", width: "fit-content" }}
        >
          <Button
            component="span" // Để Button hoạt động như một thẻ <a>
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{
              p: 0,
              width: "fit-content",
              color: "#80CE16",
              fontWeight: 600,
              fontSize: "16px",
              textTransform: "none",
              "& .MuiButton-endIcon": {
                marginLeft: "12px",
              },
            }}
          >
            Read More
          </Button>
        </Link>
      </Box>
    </Box>
  );
};

export default BlogCard;
