"use client"; // <-- BẮT BUỘC THÊM DÒNG NÀY

import React, { useState } from "react";
import { Box, Typography, Link } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// Cập nhật đường dẫn import (dùng @/)
import FunctionalFoodDropdown from "@/components/navbardropdown/FunctionalFoodDropdown";

const navLinks = [
  { title: "Thực phẩm chức năng", hasDropdown: true },
  { title: "Dược phẩm", hasDropdown: true },
  { title: "Hàng tiêu dùng", hasDropdown: true },
  { title: "Thiết bị y tế", hasDropdown: true },
  { title: "Hoá chất diệt côn trùng", hasDropdown: true },
  { title: "Về Nga Pharma", hasDropdown: false },
  { title: "Góc sức khoẻ", hasDropdown: false },
  { title: "Liên hệ", hasDropdown: false },
  { title: "Hỗ trợ", hasDropdown: true },
];

const NavBar: React.FC = () => {
  const [isCategoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const handleCloseMenu = () => {
    setCategoryDropdownOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "53px",
        background: "#002603",
        width: "100%",
        position: "relative",
        zIndex: 100,
      }}
      onMouseLeave={handleCloseMenu}
    >
      {isCategoryDropdownOpen && (
        <Box
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            bottom: 0,
            height: "calc(745vh - 53px)", // Vẫn giữ logic cũ của bạn
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 98,
          }}
        />
      )}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1920px",
          height: "21px",
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        }}
      >
        {navLinks.map((link, index) => {
          const isFunctionalFoodCategory = link.title === "Thực phẩm chức năng";
          const isActive = isFunctionalFoodCategory && isCategoryDropdownOpen;

          return (
            <Box
              key={index}
              onMouseEnter={
                isFunctionalFoodCategory
                  ? () => setCategoryDropdownOpen(true)
                  : undefined
              }
              sx={{
                position: "relative",
                height: "100%",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Link
                href="#"
                underline="none"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  color: isActive ? "#80CE16" : "#FFFFFF",
                  "&:hover": {
                    color: "#80CE16",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "150%",
                    whiteSpace: "nowrap",
                  }}
                >
                  {link.title}
                </Typography>
                {link.hasDropdown &&
                  (isActive ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  ))}
              </Link>

              {isActive && <FunctionalFoodDropdown />}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default NavBar;
