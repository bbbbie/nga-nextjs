// components/home/blog/LatestNews.tsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import BlogCard from "./BlogCard"; // Sử dụng BlogCard đã sửa
import Link from "next/link"; // <-- THÊM IMPORT

// GIỮ NGUYÊN IMPORT GỐC CỦA BẠN (Đảm bảo đường dẫn đúng)
import { blog1, blog2, blog3 } from "../../../app/images/blog";

const blogData = [
  {
    imageSrc: blog1, // Giờ đã hợp lệ vì BlogCard chấp nhận StaticImageData
    day: "19",
    month: "Jan",
    title:
      "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
  },
  {
    imageSrc: blog2,
    day: "21",
    month: "Jan",
    title:
      "Donec et libero quis erat commodo vulputate. Praesent ac eleifend purus.",
  },
  {
    imageSrc: blog3,
    day: "25",
    month: "Jan",
    title: "Maecenas non sem eu arcu ultricies aliquam. Vivamus non magna at.",
  },
];

const LatestNews: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        bgcolor: "#FFFFFF",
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
        {/* Phần Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            height: "38px",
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
            Góc sức khoẻ
          </Typography>
          <Link href="/blog" passHref style={{ textDecoration: "none" }}>
            <Button
              component="span"
              variant="text"
              endIcon={
                <ArrowForwardIosIcon sx={{ fontSize: "16px !important" }} />
              }
              sx={{
                color: "#80CE16",
                fontWeight: 400,
                fontSize: "20px",
                textTransform: "none",
                p: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            >
              Xem tất cả
            </Button>
          </Link>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {blogData.map((blog, index) => (
            <BlogCard
              key={index}
              imageSrc={blog.imageSrc}
              day={blog.day}
              month={blog.month}
              title={blog.title}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default LatestNews;
