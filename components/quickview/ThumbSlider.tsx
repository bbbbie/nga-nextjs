"use client"; // <-- BẮT BUỘC: Vì có onClick

import React from "react";
import { Box, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface ThumbSliderProps {
  images: string[]; // Mảng này đã được xử lý ở component cha (QuickView)
  activeIndex: number;
  onChange: (index: number) => void;
}

const ThumbSlider: React.FC<ThumbSliderProps> = ({
  images,
  activeIndex,
  onChange,
}) => {
  const handlePrev = () =>
    onChange((activeIndex - 1 + images.length) % images.length);
  const handleNext = () => onChange((activeIndex + 1) % images.length);

  return (
    <Box
      sx={{
        height: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        mx: "auto",
      }}
    >
      {/* Mũi tên trái */}
      <IconButton
        aria-label="Ảnh trước"
        onClick={handlePrev}
        sx={{
          width: 24,
          height: 24,
          border: "1.5px solid #999999",
          borderRadius: "4px",
          p: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ChevronLeftIcon sx={{ fontSize: 18, color: "#999" }} />
      </IconButton>

      {/* Dải thumbnail */}
      <Box
        sx={{ display: "flex", alignItems: "center", gap: "12px", height: 80 }}
      >
        {images.slice(0, 5).map((src, i) => {
          const isActive = i === activeIndex;
          return (
            <Box
              key={src + i}
              onClick={() => onChange(i)}
              sx={{
                width: 80,
                height: 80,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: "12px",
                gap: "10px",
                boxSizing: "border-box",
                background: "#FFFFFF",
                border: isActive ? "1px solid #80CE16" : "1px solid #E6E6E6",
                borderRadius: "6px",
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              <Box
                component="img"
                src={src}
                alt={`thumb-${i}`}
                sx={{
                  width: 64,
                  height: 64,
                  objectFit: "contain",
                  borderRadius: "3px",
                }}
                loading="lazy"
              />
            </Box>
          );
        })}
      </Box>

      {/* Mũi tên phải */}
      <IconButton
        aria-label="Ảnh sau"
        onClick={handleNext}
        sx={{
          width: 24,
          height: 24,
          border: "1.5px solid #999999",
          borderRadius: "4px",
          p: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ChevronRightIcon sx={{ fontSize: 18, color: "#999" }} />
      </IconButton>
    </Box>
  );
};

export default ThumbSlider;
