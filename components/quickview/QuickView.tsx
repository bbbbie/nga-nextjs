"use client";

// Xóa useState khỏi import
import React, { useRef, useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  IconButton,
  Rating,
  Divider,
  ToggleButtonGroup,
  ToggleButton,
  Button,
} from "@mui/material";
import Link from "next/link";
import { StaticImageData } from "next/image";
import StarIcon from "@mui/icons-material/Star";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { useQuickView } from "./QuickViewContext";
import ThumbSlider from "./ThumbSlider";
import { Bag } from "@/app/images/icon/middlebar";

const bagPath = typeof Bag === "string" ? Bag : (Bag as StaticImageData).src;

// Hàm format tiền tệ
const formatCurrency = (value: number) => {
  if (isNaN(value)) return "";
  const formattedNumber = new Intl.NumberFormat("vi-VN").format(value);
  return `${formattedNumber}đ`;
};

const QuickView: React.FC = () => {
  // --- LẤY TẤT CẢ STATE TỪ CONTEXT ---
  const {
    open,
    data,
    closeQuickView,
    activeIndex,
    setActiveIndex,
    quantity,
    setQuantity,
    selectedUnit,
    setSelectedUnit,
  } = useQuickView();

  const modalContainerRef = useRef<HTMLDivElement>(null);

  // --- XÓA CÁC DÒNG useState CỤC BỘ ---
  // const [activeIndex, setActiveIndex] = useState(0);
  // const [selectedUnit, setSelectedUnit] = useState<"Hộp" | "Vỉ">("Hộp");
  // const [quantity, setQuantity] = useState(1);

  const productImages = useMemo(() => {
    if (!data?.imageSrc) return [];
    const getSrc = (img: string | StaticImageData) =>
      typeof img === "string" ? img : img.src;
    if (Array.isArray(data.imageSrc)) {
      return data.imageSrc.map(getSrc);
    }
    if (
      typeof data.imageSrc === "string" ||
      typeof data.imageSrc === "object"
    ) {
      return Array(5).fill(getSrc(data.imageSrc));
    }
    return [];
  }, [data]);

  // --- XÓA BỎ useEffect([data]) GÂY LỖI ---
  /*
  useEffect(() => {
    if (data) {
      setActiveIndex(0);
      setSelectedUnit("Hộp");
      setQuantity(1);
    }
  }, [data]);
  */

  // --- GIỮ LẠI useEffect([open]) ĐỂ XỬ LÝ CLICK RA NGOÀI ---
  useEffect(() => {
    if (!open) {
      return;
    }
    const handler = (e: MouseEvent) => {
      if (
        modalContainerRef.current &&
        !modalContainerRef.current.contains(e.target as Node)
      ) {
        closeQuickView();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, [open, closeQuickView]);

  const handleUnitChange = (
    _event: React.MouseEvent<HTMLElement>,
    newUnit: string | null // Sửa lại kiểu cho phép string
  ) => {
    if (newUnit !== null) setSelectedUnit(newUnit); // Dùng setSelectedUnit từ context
  };

  const handleDecreaseQuantity = () =>
    setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncreaseQuantity = () => setQuantity((prev) => prev + 1);

  if (!open || !data) return null;

  const toggleButtonStyle = {
    textTransform: "none",
    fontFamily: "SVN-Poppins, sans-serif",
    fontSize: "16px",
    fontWeight: 500,
    px: "24px",
    height: "40px",
    borderRadius: "100px !important",
    border: "1px solid #FF8A00 !important",
    color: "#FF8A00",
    backgroundColor: "#FFFFFF",
    "&.Mui-selected": { color: "#FFFFFF", backgroundColor: "#FF8A00" },
    "&:hover": { backgroundColor: "rgba(255, 138, 0, 0.08)" },
    "&.Mui-selected:hover": { backgroundColor: "#e67a00" },
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1400,
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "rgba(0,0,0,0.4)",
        p: 4,
      }}
      role="dialog"
      aria-modal="true"
    >
      <Box ref={modalContainerRef} sx={{ position: "relative" }}>
        <IconButton
          aria-label="Đóng Quick View"
          onClick={closeQuickView}
          sx={{
            position: "absolute",
            top: { xs: 0, md: -50 },
            right: { xs: 0, md: -5 },
            zIndex: 1401,
            transition: "transform 0.2s ease-in-out",
            "&:hover": { transform: "scale(1.2)" },
          }}
        >
          <CloseIcon sx={{ fontSize: 30, color: "#FFFFFF" }} />
        </IconButton>

        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: "12px",
            maxWidth: "1320px",
            width: { xs: "100%", lg: "1320px" },
            minHeight: "664px",
            p: "24px",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "flex-start" },
            gap: "48px",
            boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.08)",
            overflowY: "auto",
            maxHeight: "90vh",
          }}
        >
          {/* CỘT BÊN TRÁI (HÌNH ẢNH) */}
          <Box
            sx={{
              width: { xs: "100%", md: 536 },
              height: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: { xs: "100%", md: 536 },
                height: { xs: 300, md: 536 },
                p: "32px",
                boxSizing: "border-box",
              }}
            >
              <Box
                component="img"
                src={productImages[activeIndex]}
                alt={data.name}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  width: 472,
                  height: 472,
                  borderRadius: "8px",
                  objectFit: "contain",
                }}
                loading="lazy"
              />
            </Box>
            {productImages.length > 1 && (
              <ThumbSlider
                images={productImages}
                activeIndex={activeIndex}
                onChange={setActiveIndex}
              />
            )}
          </Box>

          {/* CỘT BÊN PHẢI (THÔNG TIN SẢN PHẨM) */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Tên, trạng thái, đánh giá */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 600,
                  fontSize: "32px",
                  lineHeight: "150%",
                  color: "#1A1A1A",
                  fontFamily: "SVN-Poppins, sans-serif",
                }}
              >
                {data.name}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  flexWrap: "wrap",
                }}
              >
                <Box
                  sx={{
                    px: "8px",
                    py: "4px",
                    bgcolor: "rgba(32, 181, 38, 0.2)",
                    borderRadius: "4px",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: 400,
                      color: "#2C742F",
                      lineHeight: "150%",
                      fontFamily: "SVN-Poppins, sans-serif",
                    }}
                  >
                    {data.stockStatus}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Rating
                    value={data.rating ?? 0}
                    readOnly
                    precision={0.5}
                    emptyIcon={
                      <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
                    }
                    sx={{ color: "#FF8A00", fontSize: "18px" }}
                  />
                  <Typography
                    sx={{
                      color: "#666666",
                      fontSize: "16px",
                      fontStyle: "italic",
                      fontFamily: "SVN-Poppins, sans-serif",
                    }}
                  >
                    {`${data.reviewCount} đánh giá`}
                  </Typography>
                  <Typography sx={{ color: "#B3B3B3", mx: 0.5 }}>•</Typography>
                  <Typography
                    sx={{
                      color: "#666666",
                      fontSize: "16px",
                      fontStyle: "italic",
                      fontFamily: "SVN-Poppins, sans-serif",
                    }}
                  >
                    {`${data.commentCount} bình luận`}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Giá */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "40px",
                    lineHeight: "120%",
                    color: "#2C742F",
                  }}
                >
                  {`${formatCurrency(data.price)} / ${data.unit}`}
                </Typography>
                {data.salePercent && data.salePercent > 0 && (
                  <Box
                    sx={{
                      px: "10px",
                      py: "3px",
                      bgcolor: "rgba(234, 75, 72, 0.1)",
                      borderRadius: "30px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 400,
                        color: "#EA4B48",
                        lineHeight: "150%",
                        fontFamily: "SVN-Poppins, sans-serif",
                      }}
                    >
                      {`Giảm ${data.salePercent}%`}
                    </Typography>
                  </Box>
                )}
              </Box>
              {data.originalPrice && (
                <Typography
                  sx={{
                    fontSize: "20px",
                    color: "#B3B3B3",
                    textDecoration: "line-through",
                    lineHeight: "150%",
                    fontFamily: "Poppins, sans-serif",
                  }}
                >
                  {`${formatCurrency(data.originalPrice)}`}
                </Typography>
              )}
            </Box>

            <Divider sx={{ borderColor: "#E6E6E6" }} />

            {/* Chọn đơn vị tính */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "150%",
                  color: "#1A1A1A",
                  fontFamily: "SVN-Poppins, sans-serif",
                }}
              >
                Chọn đơn vị tính:
              </Typography>
              <ToggleButtonGroup
                value={selectedUnit}
                exclusive
                onChange={handleUnitChange}
                aria-label="Chọn đơn vị tính"
                sx={{ gap: "16px" }}
              >
                <ToggleButton
                  value="Hộp"
                  aria-label="Chọn Hộp"
                  sx={toggleButtonStyle}
                >
                  Hộp
                </ToggleButton>
                <ToggleButton
                  value="Vỉ"
                  aria-label="Chọn Vỉ"
                  sx={toggleButtonStyle}
                >
                  Vỉ
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* CTA SECTION */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                py: "24px",
                gap: "24px",
                width: "100%",
                borderTop: "1px solid #E6E6E6",
              }}
            >
              {/* Quantity Selector */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: "8px",
                  width: "148px",
                  height: "56px",
                  border: "1px solid #E6E6E6",
                  borderRadius: "170px",
                  boxSizing: "border-box",
                  flexShrink: 0,
                }}
              >
                <IconButton
                  onClick={handleDecreaseQuantity}
                  aria-label="Giảm số lượng"
                  sx={{ width: 40, height: 40, bgcolor: "#F2F2F2" }}
                >
                  <RemoveIcon sx={{ fontSize: 20, color: "#666666" }} />
                </IconButton>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                    minWidth: "20px",
                    textAlign: "center",
                  }}
                >
                  {quantity}
                </Typography>
                <IconButton
                  onClick={handleIncreaseQuantity}
                  aria-label="Tăng số lượng"
                  sx={{ width: 40, height: 40, bgcolor: "#F2F2F2" }}
                >
                  <AddIcon sx={{ fontSize: 20, color: "#1A1A1A" }} />
                </IconButton>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: "flex", flexGrow: 1, gap: "24px" }}>
                <Button
                  variant="outlined"
                  sx={{
                    flexBasis: "50%",
                    height: "56px",
                    padding: "16px 40px",
                    bgcolor: "rgba(32, 181, 38, 0.1)",
                    borderRadius: "43px",
                    borderColor: "#80CE16",
                    color: "#80CE16",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    boxShadow: "none",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#80CE16",
                      borderColor: "#80CE16",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  Mua ngay
                </Button>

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
                    flexBasis: "50%",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "16px 40px",
                    gap: "16px",
                    height: "56px",
                    borderColor: "#80CE16",
                    bgcolor: "rgba(32, 181, 38, 0.1)",
                    borderRadius: "43px",
                    color: "#80CE16",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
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
            {/* --- PHẦN CHI TIẾT SẢN PHẨM - ĐÃ THÊM --- */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                    width: "136px",
                    flexShrink: 0,
                  }}
                >
                  Mã SP:
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                  }}
                >
                  00032942
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                    width: "136px",
                    flexShrink: 0,
                  }}
                >
                  Dạng bào chế:
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                  }}
                >
                  Viên nang cứng
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                    width: "136px",
                    flexShrink: 0,
                  }}
                >
                  Quy cách:
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "16px",
                    color: "#1A1A1A",
                    fontFamily: "SVN-Poppins, sans-serif",
                  }}
                >
                  Hộp 60 viên
                </Typography>
              </Box>
            </Box>
            {/* Nút Xem chi tiết */}
            <Link href="#" passHref style={{ textDecoration: "none" }}>
              <Box
                component="span"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textDecoration: "none",
                  width: "fit-content",
                  cursor: "pointer",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "16px",
                    color: "#80CE16",
                    fontFamily: "SVN-Poppins, sans-serif",
                  }}
                >
                  Xem chi tiết
                </Typography>
                <ArrowForwardIosIcon
                  sx={{ color: "#80CE16", fontSize: "14px" }}
                />
              </Box>
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default QuickView;
