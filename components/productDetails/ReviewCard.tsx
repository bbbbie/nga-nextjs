"use client"; // <-- BẮT BUỘC: Vì dùng useState, onClick

import React, { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Rating,
  Button,
  TextField,
} from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT IMPORT ẢNH
import { productImages } from "@/app/images/product";
import { avatar01, xacnhanmuahang } from "@/app/images/review";
import { logo } from "@/app/images/icon/footer";
import { like, likew } from "@/app/images/icon";

// XỬ LÝ ẢNH
const xacnhanmuahangSrc = (xacnhanmuahang as StaticImageData).src;
const avatar01Src = (avatar01 as StaticImageData).src;
const logoSrc = (logo as StaticImageData).src;
const likewSrc = (likew as StaticImageData).src;
const likeSrc = (like as StaticImageData).src;
const productImagesSrc = productImages.map((img) =>
  typeof img === "string" ? img : (img as StaticImageData).src
);

// Helper component cho ảnh thumbnail
const ReviewImageThumbnail: React.FC<{ imgSrc: string }> = ({ imgSrc }) => (
  <Box
    component="img"
    src={imgSrc}
    sx={{
      width: "80px",
      height: "80px",
      borderRadius: "6px",
      border: "1px solid #E6E6E6",
      objectFit: "cover",
    }}
  />
);

const ReviewCard: React.FC = () => {
  const [isReplying, setIsReplying] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: "48px",
        width: "100%",
      }}
    >
      {/* CỘT TRÁI: Frame 1000002857 - User Info */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "16px",
          width: "358px",
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src={xacnhanmuahangSrc} // Sửa
          alt="Đã xác thực mua hàng"
          sx={{ width: "200px", height: "30px" }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            gap: "12px",
            width: "100%",
          }}
        >
          <Avatar
            src={avatar01Src} // Sửa
            alt="Lisa Jerardo"
            sx={{ width: 54, height: 54 }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "4px",
            }}
          >
            <Typography
              sx={{ fontWeight: 500, fontSize: "20px", color: "#1A1A1A" }}
            >
              Lisa Jerardo
            </Typography>
            <Rating
              name="read-only"
              value={4}
              readOnly
              sx={{ color: "#FF8A00", fontSize: "18px" }}
            />
          </Box>
        </Box>
      </Box>

      {/* CỘT PHẢI: Frame 1000002916 - Review Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "24px",
          flexGrow: 1,
        }}
      >
        {/* Nội dung chính của người dùng */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "100%",
          }}
        >
          <Typography
            sx={{ fontSize: "16px", lineHeight: "150%", color: "#1A1A1A" }}
          >
            Lorem ipsum dolor sit amet consectetur. Viverra velit lacus
            pellentesque purus enim turpis ante. Urna bibendum ullamcorper odio
            suscipit. Leo ut in lorem quis mi sollicitudin vehicula donec
            placerat.
          </Typography>

          <Box sx={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {productImagesSrc.slice(0, 4).map(
              (
                img,
                index // Sửa
              ) => (
                <ReviewImageThumbnail key={index} imgSrc={img} />
              )
            )}
          </Box>

          {/* Action bar của User */}
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", width: "100%" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "269px", // Width cố định
              }}
            >
              <Typography
                sx={{ fontSize: "16px", fontWeight: 300, color: "#666666" }}
              >
                01/07/2024
              </Typography>
              <Typography
                sx={{ color: "#B3B3B3", fontSize: "14px", fontWeight: 500 }}
              >
                •
              </Typography>
              <Button
                sx={{
                  color: "#666666",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  p: 0,
                }}
              >
                <Box
                  component="img"
                  src={likewSrc} // Sửa
                  alt="Like Icon"
                  sx={{ width: "20px", height: "20px" }}
                />
                Thích
              </Button>
              <Typography
                sx={{ color: "#B3B3B3", fontSize: "14px", fontWeight: 500 }}
              >
                •
              </Typography>
              <Button
                onClick={() => setIsReplying(!isReplying)}
                sx={{
                  color: "#2C742F",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: 500,
                  p: 0,
                }}
              >
                Trả lời
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Ô trả lời (hiện khi click) - Frame 1000002930 */}
        {isReplying && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              width: "100%",
            }}
          >
            <Typography
              sx={{ fontSize: "16px", fontWeight: 400, color: "#1A1A1A" }}
            >
              Đang trả lời: Lisa Jerardo
            </Typography>

            {/* Hàng chứa Input và Button - Frame 1000002931 */}
            <Box sx={{ display: "flex", gap: "16px" }}>
              {/* Input field - Frame 1000002894 */}
              <TextField
                variant="outlined"
                placeholder="Nhập nội dung..."
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "56px",
                    borderRadius: "12px",
                    backgroundColor: "transparent",
                    "& fieldset": {
                      borderColor: "#CCCCCC",
                    },
                  },
                }}
              />
              {/* Nút "Gửi bình luận" */}
              <Button
                variant="contained"
                sx={{
                  width: "157px",
                  height: "56px",
                  borderRadius: "100px",
                  bgcolor: "#80CE16",
                  px: "24px",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: "16px",
                  textTransform: "none",
                  flexShrink: 0,
                  "&:hover": { bgcolor: "#70B414" },
                }}
              >
                Gửi bình luận
              </Button>
            </Box>
          </Box>
        )}

        {/* Phản hồi của Shop (`Frame 1000002893`) */}
        <Box
          sx={{
            boxSizing: "border-box",
            p: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "100%",
            background: "rgba(128, 206, 22, 0.05)",
            borderRadius: "12px",
          }}
        >
          <Box
            component="img"
            src={logoSrc} // Sửa
            alt="NgaPharma Logo"
            sx={{ width: "196px", height: "36px" }}
          />

          <Typography
            sx={{ fontSize: "16px", lineHeight: "150%", color: "#1A1A1A" }}
          >
            Lorem ipsum dolor sit amet consectetur. Viverra velit lacus
            pellentesque purus enim turpis ante. Urna bibendum ullamcorper odio
            suscipit.
          </Typography>

          {/* Action bar của Shop */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end", // Căn phải
              alignItems: "center",
              gap: "12px",
              width: "100%",
            }}
          >
            <Typography
              sx={{ fontSize: "16px", fontWeight: 300, color: "#666666" }}
            >
              3 giờ trước
            </Typography>
            <Typography
              sx={{ color: "#B3B3B3", fontSize: "14px", fontWeight: 500 }}
            >
              •
            </Typography>
            <Button
              sx={{
                color: "#1A1A1A",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                p: 0,
              }}
            >
              <Box
                component="img"
                src={likeSrc} // Sửa
                alt="Like Icon"
                sx={{ width: "20px", height: "20px" }}
              />
              16
            </Button>
            <Typography
              sx={{ color: "#B3B3B3", fontSize: "14px", fontWeight: 500 }}
            >
              •
            </Typography>
            <Button
              sx={{
                color: "#2C742F",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 500,
                p: 0,
              }}
            >
              Trả lời
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ReviewCard;
