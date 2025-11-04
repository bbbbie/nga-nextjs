"use client"; // <-- BẮT BUỘC: Vì dùng useState và useContext

import React, { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { StaticImageData } from "next/image";

// --- BẮT ĐẦU SỬA ---
// Cập nhật đường dẫn import (giả sử file index của bạn ở 'app/images/product')
import { tagnew, quickview, addtocart } from "../../../app/images/product";
// Cập nhật đường dẫn (giả sử 'lib' ở gốc)
import { formatCurrency } from "@/ultils/formatters";
// Cập nhật đường dẫn (giả sử 'components' ở gốc)
import { useQuickView } from "../../quickview/QuickViewContext";

// Xử lý ảnh
const tagnewSrc = (tagnew as StaticImageData).src;
const quickviewSrc = (quickview as StaticImageData).src;
const addtocartSrc = (addtocart as StaticImageData).src;
// --- KẾT THÚC SỬA ---

interface ProductCardProps {
  imageSrc: string | StaticImageData;
  name: string;
  price: number;
  unit: string;
  stockStatus: string;
  isNew?: boolean;
  salePercent?: number;
  originalPrice?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
  imageSrc,
  name,
  price,
  unit,
  stockStatus,
  isNew,
  salePercent,
  originalPrice,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { showQuickView } = useQuickView();

  const actualImageSrc =
    typeof imageSrc === "string" ? imageSrc : (imageSrc as StaticImageData).src;

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        width: "244px",
        height: "407px",
        background: "#FFFFFF",
        border: isHovered ? "1px solid #80CE16" : "1px solid #E6E6E6",
        boxShadow: isHovered ? "0px 0px 12px rgba(32, 181, 38, 0.32)" : "none",
        borderRadius: "8px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
      }}
    >
      {/* Tag Sale */}
      {salePercent && (
        <Box
          sx={{
            position: "absolute",
            top: "16px",
            left: "16px",
            bgcolor: "#EA4B48",
            borderRadius: "4px",
            px: "8px",
            py: "3px",
            zIndex: 1,
          }}
        >
          <Typography
            sx={{ color: "white", fontSize: "14px", fontWeight: 500 }}
          >
            -{salePercent}%
          </Typography>
        </Box>
      )}
      {/* Tag Mới */}
      {isNew && (
        <Box
          component="img"
          src={tagnewSrc} // <-- SỬA BIẾN
          alt="New"
          sx={{
            position: "absolute",
            top: "16px",
            right: "0px",
            width: "48px",
            height: "28px",
            zIndex: 1,
          }}
        />
      )}

      {/* Phần hình ảnh sản phẩm */}
      <Box
        sx={{
          width: "244px",
          height: "244px",
          p: "16px",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={actualImageSrc}
          alt={name}
          sx={{ width: "212px", height: "212px", objectFit: "contain" }}
        />

        {/* Nút bấm hover */}
        <Box
          sx={{
            position: "absolute",
            top: "140px",
            right: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            opacity: isHovered ? 1 : 0,
            visibility: isHovered ? "visible" : "hidden",
            transition: "all 0.3s ease",
          }}
        >
          <IconButton
            sx={{ p: 0, ":hover": { bgcolor: "black" } }}
            onClick={() =>
              showQuickView({
                imageSrc: imageSrc, // Truyền nguyên bản
                name,
                price,
                unit,
                stockStatus,
                isNew,
                salePercent,
                originalPrice,
                rating: 4,
                commentCount: 12,
                reviewCount: 4,
              })
            }
          >
            <Box // <-- SỬA TỪ <img>
              component="img"
              src={quickviewSrc} // <-- SỬA BIẾN
              alt="Quick View"
              sx={{ width: 40, height: 40 }}
            />
          </IconButton>
          <IconButton sx={{ p: 0, ":hover": { bgcolor: "black" } }}>
            <Box // <-- SỬA TỪ <img>
              component="img"
              src={addtocartSrc} // <-- SỬA BIẾN
              alt="Add to Cart"
              sx={{ width: 40, height: 40 }}
            />
          </IconButton>
        </Box>
      </Box>

      {/* Phần thông tin sản phẩm */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          p: "4px 16px 16px",
          gap: "6px",
          flexGrow: 1,
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "150%",
            color: isHovered ? "#2C742F" : "#4D4D4D",
            height: "48px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {name}
        </Typography>

        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {originalPrice && salePercent && (
            <Typography
              sx={{
                fontSize: "14px",
                color: "#666666",
                textDecoration: "line-through",
              }}
            >
              {formatCurrency(originalPrice)}
            </Typography>
          )}
          <Typography
            sx={{ fontWeight: 600, fontSize: "24px", color: "#2C742F" }}
          >
            {`${formatCurrency(price)} / ${unit}`}
          </Typography>
        </Box>

        <Box
          sx={{
            bgcolor: "#F2F2F2",
            borderRadius: "4px",
            px: "6px",
            py: "2px",
            width: "fit-content",
          }}
        >
          <Typography sx={{ fontSize: "14px", color: "#666666" }}>
            {stockStatus}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductCard;
