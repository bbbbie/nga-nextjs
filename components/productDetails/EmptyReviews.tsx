import React from "react";
import { Box, Typography, Divider, Button } from "@mui/material";

// Giả sử bạn import ảnh ngôi sao
import { star } from "../../assets/images/product"; // Đảm bảo đường dẫn đúng

const ProductReviews: React.FC = () => {
  return (
    // "Reviews" - Container chính
    <Box
      sx={{
        width: "1320px",
        background: "#FFFFFF",
        borderRadius: "12px",
        p: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "48px",
      }}
    >
      {/* Phần Heading */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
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
          Đánh giá sản phẩm
        </Typography>
        <Divider />
      </Box>

      {/* Phần Frame - Đánh giá sao */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <Box
          component="img"
          src={star}
          alt="Rating stars"
          sx={{ width: "190px", height: "132px" }}
        />
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "150%",
            textAlign: "center",
            color: "#1A1A1A",
          }}
        >
          Đánh giá trải nghiệm sản phẩm
        </Typography>
      </Box>

      {/* Nút "Viết đánh giá" */}
      <Button
        variant="contained"
        sx={{
          width: "189px",
          height: "56px",
          bgcolor: "#80CE16",
          borderRadius: "43px",
          color: "white",
          fontWeight: 600,
          fontSize: "16px",
          textTransform: "none",
          "&:hover": {
            bgcolor: "#70B414",
          },
        }}
      >
        Viết đánh giá
      </Button>
    </Box>
  );
};

export default ProductReviews;
