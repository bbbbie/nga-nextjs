"use client"; // <-- BẮT BUỘC: Vì có onMouseEnter

import React from "react";
import { Box, Typography } from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT IMPORT ẢNH
import { CategoryIcon } from "@/app/images/category";

interface CategoriesLV1Props {
  items: string[];
  activeIndex: number | null;
  onItemHover: (index: number, label: string) => void;
}

const CategoriesLV1: React.FC<CategoriesLV1Props> = ({
  items,
  activeIndex,
  onItemHover,
}) => {
  // Xử lý ảnh
  const actualIconSrc =
    typeof CategoryIcon === "string" ? CategoryIcon : CategoryIcon.src;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "16px 0px 16px 24px",
        width: "312px",
        height: "682px",
        // borderRight: "1px solid #EEEEEE",
      }}
    >
      {items.map((label, i) => {
        const isActiveItem = activeIndex === i;
        return (
          <Box
            key={i}
            onMouseEnter={() => onItemHover(i, label)}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              padding: "12px",
              gap: "8px",
              width: "288px",
              height: "64px",
              cursor: "pointer",
              backgroundColor: isActiveItem ? "#F6F7F7" : "transparent",
              borderRadius: isActiveItem ? "8px 0px 0px 8px" : "0",
            }}
          >
            <Box
              component="img"
              src={actualIconSrc} // <-- SỬA BIẾN
              alt={label}
              sx={{ width: 32, height: 32 }}
            />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "24px",
                color: isActiveItem ? "#2C742F" : "#002603",
              }}
            >
              {label}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default CategoriesLV1;
