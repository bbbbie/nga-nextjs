"use client"; // <-- BẮT BUỘC: Vì dùng useState và onClick

import React, { useState } from "react";
import { Box, Button, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// Helper component cho một nút trang
const PageButton: React.FC<{
  page: number;
  isActive: boolean;
  onClick: () => void;
}> = ({ page, isActive, onClick }) => (
  <Button
    onClick={onClick}
    sx={{
      width: 44,
      height: 44,
      minWidth: 44,
      background: isActive ? "#80CE16" : "#FFFFFF",
      color: isActive ? "#FFFFFF" : "#666666",
      border: "1px solid #E6E6E6",
      borderRadius: "4px",
      fontSize: "20px",
      fontWeight: 400,
      "&:hover": {
        background: isActive ? "#70B414" : "#F5F5F5",
      },
    }}
  >
    {page}
  </Button>
);

const ReviewsPagination: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    // "next page" container
    <Box sx={{ display: "flex", alignItems: "center", gap: "24px" }}>
      {/* Frame 1000002832 - Nút lùi và 5 trang đầu */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <IconButton
          sx={{
            width: 44,
            height: 44,
            border: "1px solid #E6E6E6",
            borderRadius: "4px",
          }}
        >
          <ArrowBackIosNewIcon sx={{ fontSize: "18px" }} />
        </IconButton>

        <Box sx={{ display: "flex", gap: "10px" }}>
          {[1, 2, 3, 4, 5].map((page) => (
            <PageButton
              key={page}
              page={page}
              isActive={currentPage === page}
              onClick={() => setCurrentPage(page)}
            />
          ))}
        </Box>
      </Box>

      {/* Frame 1000002830 - Dấu ... */}
      <Box
        sx={{
          display: "flex",
          gap: "4px",
          alignItems: "center",
          alignSelf: "flex-end",
          pb: "10px",
        }}
      >
        {[...Array(3)].map((_, i) => (
          <Box
            key={i}
            sx={{
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#666666",
            }}
          />
        ))}
      </Box>

      {/* Frame 1000002831 - Trang cuối và nút tiến */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <PageButton
          page={10}
          isActive={currentPage === 10}
          onClick={() => setCurrentPage(10)}
        />
        <IconButton
          sx={{
            width: 44,
            height: 44,
            border: "1px solid #E6E6E6",
            borderRadius: "4px",
          }}
        >
          <ArrowForwardIosIcon sx={{ fontSize: "18px" }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default ReviewsPagination;
