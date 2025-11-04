"use client"; // <-- BẮT BUỘC: Vì dùng useState và onClick

import React, { useState } from "react";
import {
  Box,
  Typography,
  Rating,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { StaticImageData } from "next/image";

// --- CẬP NHẬT ĐƯỜNG DẪN IMPORT ---
// Giả sử bạn đã import các ảnh này từ một file index trong @/assets/images/...
import { SalesIcon } from "@/app/images/icon/topbar";
import { salebg } from "@/app/images/icon";
import { Bag } from "@/app/images/icon/middlebar";
import { doitra, mienphi, tichdiem } from "@/app/images/product/details";

// --- XỬ LÝ ẢNH (Vì chúng là StaticImageData) ---
const salesIconPath = (SalesIcon as StaticImageData).src;
const salebgPath = (salebg as StaticImageData).src;
const bagPath = (Bag as StaticImageData).src;
const doitraPath = (doitra as StaticImageData).src;
const mienphiPath = (mienphi as StaticImageData).src;
const tichdiemPath = (tichdiem as StaticImageData).src;

// Dữ liệu mẫu (Giữ nguyên)
const productData = {
  name: "Viên uống Anica Ocavill bổ sung Canxi và Vitamin D3 (60 viên)",
  inStock: true,
  rating: 4,
  reviewCount: 4,
  commentCount: 12,
  price: 299000,
  unit: "Hộp",
  originalPrice: 320000,
  salePercent: 20,
};
const detailsData = [
  { label: "Mã SP:", value: "00032942" },
  { label: "Danh mục:", value: "Vitamin tổng hợp" },
  { label: "Dạng bào chế:", value: "Viên nang cứng" },
  { label: "Quy cách:", value: "Hộp 60 viên" },
  { label: "Xuất xứ:", value: "Việt Nam" },
  { label: "Thương hiệu:", value: "Royal Care" },
  { label: "Nhà sản xuất:", value: "CÔNG TY CỔ PHẦN PHÁT TRIỂN DƯỢC VESTA" },
  {
    label: "Thành phần:",
    value:
      "Vitamin B12, Vitamin B6, Vitamin B2, Vitamin B1, Vitamin PP, Vitamin C, Magie oxide",
  },
  {
    label: "Công dụng:",
    value:
      "B Complex Vitamin Royal Care hỗ trợ giảm các triệu chứng mệt mỏi, căng thẳng, suy nhược thần kinh do thiếu magie, vitamin B6.",
  },
];

const featuresData = [
  {
    icon: doitraPath,
    title: "Đổi trả trong 15 ngày",
    subtitle: "Kể từ ngày mua hàng",
  },
  {
    icon: mienphiPath,
    title: "Miễn phí vận chuyển",
    subtitle: "Theo chính sách giao hàng",
  },

  {
    icon: tichdiemPath,
    title: "Tích điểm thành viên",
    subtitle: "Ngập tràn ưu đãi",
  },
];

const FeatureItem: React.FC<{
  icon: string;
  title: string;
  subtitle: string;
}> = ({ icon, title, subtitle }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <Box
      component="img"
      src={icon}
      alt={title}
      sx={{ width: 48, height: 48 }}
    />
    <Box>
      <Typography sx={{ fontWeight: 600, fontSize: 14, color: "#1A1A1A" }}>
        {title}
      </Typography>
      <Typography sx={{ fontWeight: 400, fontSize: 12, color: "#999999" }}>
        {subtitle}
      </Typography>
    </Box>
  </Box>
);

const DetailRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <Box sx={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
    <Typography
      sx={{
        width: "136px",
        flexShrink: 0,
        fontWeight: 500,
        fontSize: "16px",
        color: "#1A1A1A",
      }}
    >
      {label}
    </Typography>
    <Typography sx={{ fontWeight: 400, fontSize: "16px", color: "#1A1A1A" }}>
      {value}
    </Typography>
  </Box>
);

const formatCurrency = (value: number) => {
  if (isNaN(value)) return "";
  const formattedNumber = new Intl.NumberFormat("vi-VN").format(value);
  return `${formattedNumber}đ`;
};

const TimeBox: React.FC<{ value: string }> = ({ value }) => (
  <Box
    sx={{
      width: 36,
      height: 30,
      bgcolor: "white",
      borderRadius: "4px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Typography
      sx={{
        color: "#FF8A00",
        fontWeight: 700,
        fontSize: 20,
        lineHeight: "150%",
      }}
    >
      {value}
    </Typography>
  </Box>
);

const ProductInfo: React.FC = () => {
  const [unit, setUnit] = useState("hop");
  const [quantity, setQuantity] = useState(1);

  const handleUnitChange = (
    event: React.MouseEvent<HTMLElement>,
    newUnit: string
  ) => {
    if (newUnit !== null) {
      setUnit(newUnit);
    }
  };
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      {/* === BẮT ĐẦU FRAME 219 === */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* 1. Khối Product Name */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "32px",
              color: "#1A1A1A",
              lineHeight: "150%",
            }}
          >
            {productData.name}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Stock Status */}
            <Box
              sx={{
                bgcolor: "rgba(32, 181, 38, 0.2)",
                borderRadius: "4px",
                px: "8px",
                py: "4px",
              }}
            >
              <Typography sx={{ fontSize: "14px", color: "#2C742F" }}>
                {productData.inStock ? "Còn hàng" : "Hết hàng"}
              </Typography>
            </Box>
            {/* Rating & Sku */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Rating
                name="read-only"
                value={productData.rating}
                readOnly
                sx={{ color: "#FF8A00" }}
              />
              <Typography
                sx={{ fontStyle: "italic", fontSize: "16px", color: "#666666" }}
              >
                {productData.reviewCount} Đánh giá
              </Typography>
              <Typography sx={{ color: "#B3B3B3" }}>•</Typography>
              <Typography
                sx={{ fontStyle: "italic", fontSize: "16px", color: "#666666" }}
              >
                {productData.commentCount} bình luận
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* 2. Khối Price */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "40px",
                color: "#2C742F",
                lineHeight: "120%",
              }}
            >
              {`${formatCurrency(productData.price)} / ${productData.unit}`}
            </Typography>
            {productData.salePercent && (
              <Box
                sx={{
                  bgcolor: "rgba(234, 75, 72, 0.1)",
                  borderRadius: "30px",
                  px: "10px",
                  py: "3px",
                }}
              >
                <Typography sx={{ fontSize: "16px", color: "#EA4B48" }}>
                  Giảm {productData.salePercent}%
                </Typography>
              </Box>
            )}
          </Box>
          {productData.originalPrice && (
            <Typography
              sx={{
                fontSize: "20px",
                color: "#B3B3B3",
                textDecoration: "line-through",
              }}
            >
              {formatCurrency(productData.originalPrice)}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Khối Banner Countdown */}
      <Box
        sx={{
          width: "100%", // Sửa lại: 100% để linh hoạt
          maxWidth: "688px", // Giữ nguyên max-width
          height: "128px",
          position: "relative",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 72,
            bgcolor: "rgba(128, 206, 22, 0.05)",
            display: "flex",
            alignItems: "center",
            p: "16px 24px",
            gap: "8px",
            boxSizing: "border-box",
          }}
        >
          <Box
            component="img"
            src={salesIconPath}
            alt="Sales Tag"
            sx={{ width: 40, height: 40 }}
          />
          <Typography
            sx={{ fontWeight: 600, fontSize: "18px", color: "#1A1A1A" }}
          >
            Giảm ngay {productData.salePercent}% áp dụng đến 28/06
          </Typography>
        </Box>

        <Box
          sx={{
            position: "absolute",
            top: 0,
            width: "100%",
            height: 56,
            backgroundImage: `url(${salebgPath})`,
            backgroundSize: "cover",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: "13px 24px",
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              color: "white",
              fontWeight: 700,
              fontSize: 20,
              textTransform: "uppercase",
            }}
          >
            Khuyến mãi
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Typography sx={{ color: "white", fontSize: 20, fontWeight: 500 }}>
              Kết thúc trong
            </Typography>
            <Box sx={{ display: "flex", gap: "2px" }}>
              <TimeBox value="24" />
              <Typography sx={{ color: "white", fontSize: 20, px: 1 }}>
                :
              </Typography>
              <TimeBox value="08" />
              <Typography sx={{ color: "white", fontSize: 20, px: 1 }}>
                :
              </Typography>
              <TimeBox value="12" />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* === PHẦN CATEGORY === */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <Typography
          sx={{ fontWeight: 500, fontSize: "16px", color: "#1A1A1A" }}
        >
          Chọn đơn vị tính:
        </Typography>
        <ToggleButtonGroup
          value={unit}
          exclusive
          onChange={handleUnitChange}
          sx={{ gap: "16px" }}
        >
          <ToggleButton
            value="hop"
            sx={{
              width: "81px",
              height: "40px",
              borderRadius: "100px !important",
              px: "24px",
              textTransform: "none",
              fontWeight: 500,
              fontSize: "16px",
              border: "1px solid #FF8A00 !important",
              "&.Mui-selected": {
                backgroundColor: "#FF8A00",
                color: "white",
              },
              "&.Mui-selected:hover": {
                backgroundColor: "#E67A00",
              },
            }}
          >
            Hộp
          </ToggleButton>
          <ToggleButton
            value="vi"
            sx={{
              width: "64px",
              height: "40px",
              borderRadius: "100px !important",
              px: "24px",
              textTransform: "none",
              fontWeight: 500,
              fontSize: "16px",
              border: "1px solid #FF8A00 !important",
              color: "#FF8A00",
              "&.Mui-selected": {
                backgroundColor: "#FF8A00",
                color: "white",
              },
              "&.Mui-selected:hover": {
                backgroundColor: "#E67A00",
              },
            }}
          >
            Vỉ
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* === PHẦN CTA === */}
      <Box
        sx={{
          py: "24px",
          borderTop: "1px solid #E6E6E6",
          borderBottom: "1px solid #E6E6E6",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {/* Quantity Selector */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1px solid #E6E6E6",
              borderRadius: "170px",
              width: "148px",
              height: "50px",
              p: "8px",
              boxSizing: "border-box",
            }}
          >
            <IconButton
              size="small"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              sx={{ bgcolor: "#F2F2F2" }}
            >
              <RemoveIcon />
            </IconButton>
            <Typography
              sx={{ fontWeight: 400, fontSize: "16px", color: "#1A1A1A" }}
            >
              {quantity}
            </Typography>
            <IconButton
              size="small"
              onClick={() => setQuantity((q) => q + 1)}
              sx={{ bgcolor: "#F2F2F2" }}
            >
              <AddIcon />
            </IconButton>
          </Box>
          {/* Buy Now Button */}
          <Button
            variant="outlined"
            sx={{
              flexGrow: 1,
              height: "56px",
              borderRadius: "43px",
              borderColor: "#80CE16",
              color: "#80CE16",
              fontWeight: 600,
              fontSize: "16px",
              textTransform: "none",
              bgcolor: "rgba(128, 206, 22, 0.1)",
              "&:hover": {
                bgcolor: "#80CE16",
                borderColor: "#80CE16",
                color: "#FFFFFF",
              },
            }}
          >
            Mua ngay
          </Button>
          {/* Add to Cart Button */}
          <Button
            variant="outlined"
            endIcon={
              <Box
                component="img"
                src={bagPath}
                alt="cart icon"
                sx={{ width: 15, height: 15 }}
              />
            }
            sx={{
              flexGrow: 1,
              height: "56px",
              borderRadius: "43px",
              borderColor: "#80CE16",
              color: "#80CE16",
              fontWeight: 600,
              fontSize: "16px",
              textTransform: "none",
              bgcolor: "rgba(128, 206, 22, 0.1)",
              "&:hover": {
                bgcolor: "#80CE16",
                borderColor: "#80CE16",
                color: "#FFFFFF",
              },
            }}
          >
            Thêm vào giỏ hàng
          </Button>
        </Box>
      </Box>

      {/* === PHẦN SMALL DETAILS === */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {detailsData.map((detail) => (
          <DetailRow
            key={detail.label}
            label={detail.label}
            value={detail.value}
          />
        ))}
      </Box>

      {/* === PHẦN CẢNH BÁO === */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          p: "16px",
          gap: "16px",
          background: "rgba(255, 138, 0, 0.1)",
          borderLeft: "6px solid #FF8A00",
          borderRadius: "8px",
        }}
      >
        <Typography sx={{ fontSize: "16px", color: "#1A1A1A" }}>
          Sản phẩm này không phải là thuốc, không có tác dụng thay thế thuốc
          chữa bệnh.
        </Typography>
      </Box>

      <Divider />

      {/* === PHẦN FEATURE CUỐI CÙNG === */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          height: "48px",
        }}
      >
        {featuresData.map((feature) => (
          <FeatureItem
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            subtitle={feature.subtitle}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ProductInfo;
