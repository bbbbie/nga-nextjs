"use client"; // <-- BẮT BUỘC: Vì dùng useState và quản lý modal

import React, { useState, useEffect } from "react";
import { Box, Typography, Divider, Button, Rating } from "@mui/material";
import { StaticImageData } from "next/image";

// Cập nhật imports
import ReviewCard from "@/components/productDetails/ReviewCard";
import ReviewsPagination from "@/components/productDetails/ReviewsPagination";
import ReviewFormModal from "@/components/productDetails/ReviewFormModal";
import { star } from "@/app/images/product";

// --- DỮ LIỆU GIẢ (MOCK DATA) ---
// Dữ liệu giả định cho trạng thái CÓ review
const mockReviewsData = {
  average: 4.5,
  total: 35,
  byStar: { 5: 12, 4: 12, 3: 8, 2: 2, 1: 1 },
  reviews: [
    { id: 1 /* ...dữ liệu review card... */ },
    { id: 2 /* ...dữ liệu review card... */ },
    { id: 3 /* ...dữ liệu review card... */ },
  ],
};
// Dữ liệu giả định cho trạng thái KHÔNG CÓ review
const noReviewsData = {
  average: 0,
  total: 0,
  byStar: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  reviews: [],
};

// --- COMPONENT CON CHO TRẠNG THÁI RỖNG ---
const EmptyReviews: React.FC<{ onWriteReview: () => void }> = ({
  onWriteReview,
}) => {
  const starSrc =
    typeof star === "string" ? star : (star as StaticImageData).src;
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        py: "48px",
      }}
    >
      <Box
        component="img"
        src={starSrc}
        alt="Rating stars"
        sx={{ width: "190px", height: "132px" }}
      />
      <Typography sx={{ fontWeight: 400, fontSize: "16px", color: "#1A1A1A" }}>
        Đánh giá trải nghiệm sản phẩm
      </Typography>
      <Button
        onClick={onWriteReview}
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
          "&:hover": { bgcolor: "#70B414" },
        }}
      >
        Viết đánh giá
      </Button>
    </Box>
  );
};

// --- COMPONENT CON CHO TRẠNG THÁI CÓ REVIEW ---
const ReviewsList: React.FC<{
  data: typeof mockReviewsData;
  onWriteReview: () => void;
}> = ({ data, onWriteReview }) => {
  const [activeFilter, setActiveFilter] = useState("Tất cả (35)");
  const filters = [
    `Tất cả (${data.total})`,
    `5 sao (${data.byStar[5]})`,
    `4 sao (${data.byStar[4]})`,
    `3 sao (${data.byStar[3]})`,
    `2 sao (${data.byStar[2]})`,
    `1 sao (${data.byStar[1]})`,
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "48px",
        width: "100%",
      }}
    >
      {/* Thanh tóm tắt màu xanh nhạt */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          p: "24px",
          gap: "48px",
          width: "100%",
          background: "#EDF2EE",
          borderRadius: "12px",
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "56px",
              color: "#1A1A1A",
              lineHeight: "120%",
            }}
          >
            {data.average}/5
          </Typography>
          <Rating
            value={data.average}
            precision={0.5}
            readOnly
            size="large"
            sx={{ color: "#FF8A00", fontSize: "48px" }}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          {filters.map((filterLabel) => {
            const isActive = activeFilter === filterLabel;
            return (
              <Button
                key={filterLabel}
                onClick={() => setActiveFilter(filterLabel)}
                sx={{
                  p: "12px 16px",
                  height: "48px",
                  background: "#FFFFFF",
                  borderRadius: "100px",
                  border: `1px solid ${isActive ? "#80CE16" : "#EDF2EE"}`,
                  color: isActive ? "#80CE16" : "#1A1A1A",
                  textTransform: "none",
                  "&:hover": { borderColor: "#80CE16", background: "#FFFFFF" },
                }}
              >
                {filterLabel}
              </Button>
            );
          })}
        </Box>
      </Box>

      {/* Danh sách review chi tiết */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          width: "100%",
        }}
      >
        {data.reviews.map((review) => (
          <React.Fragment key={review.id}>
            <ReviewCard />
            <Divider
              sx={{
                width: "100%",
                background:
                  "repeating-linear-gradient(to right, #DAE5DA 0, #DAE5DA 6px, transparent 6px, transparent 14px)",
                height: "1px",
                border: "none",
              }}
            />
          </React.Fragment>
        ))}
      </Box>

      {/* Phân trang */}
      <Box sx={{ alignSelf: "center" }}>
        <ReviewsPagination />
      </Box>
    </Box>
  );
};

// --- COMPONENT CHÍNH ---
const ProductReviews: React.FC = () => {
  const [reviewsData, setReviewsData] = useState<typeof mockReviewsData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setReviewsData(mockReviewsData); // CHỌN Ở ĐÂY: mockReviewsData hoặc noReviewsData
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          background: "#FFFFFF",
          borderRadius: "12px",
          p: "24px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Heading */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontWeight: 600, fontSize: "32px", color: "#1A1A1A" }}
            >
              Đánh giá sản phẩm
            </Typography>
            {/* Chỉ hiển thị nút "Viết" ở heading nếu đã có review */}
            {reviewsData && reviewsData.reviews.length > 0 && (
              <Button
                onClick={handleOpenModal}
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
                  "&:hover": { bgcolor: "#70B414" },
                }}
              >
                Viết đánh giá
              </Button>
            )}
          </Box>
          <Divider />
        </Box>

        {/* Render có điều kiện */}
        {loading ? (
          <Typography sx={{ textAlign: "center", p: 4 }}>
            Đang tải đánh giá...
          </Typography>
        ) : !reviewsData || reviewsData.reviews.length === 0 ? (
          <EmptyReviews onWriteReview={handleOpenModal} />
        ) : (
          <ReviewsList data={reviewsData} onWriteReview={handleOpenModal} />
        )}
      </Box>

      {/* Modal (luôn render, chỉ ẩn/hiện bằng prop 'open') */}
      <ReviewFormModal open={isModalOpen} onClose={handleCloseModal} />
    </>
  );
};

export default ProductReviews;
