"use client"; // <-- BẮT BUỘC: Vì dùng useState, onClick, v.v.

import React, { useState } from "react";
import {
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Rating,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Popover,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT

// CẬP NHẬT IMPORT ẢNH
import { emoji } from "@/app/images/icon";
import {
  emoji1,
  emoji2,
  emoji3,
  emoji4,
  emoji5,
  emoji6,
  emoji7,
} from "@/app/images/icon/emojii";

// XỬ LÝ ẢNH
const emojiSrc = (emoji as StaticImageData).src;
const emojiList = [
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
  [emoji1, emoji2, emoji3, emoji4, emoji5, emoji6, emoji7],
];

interface ReviewFormModalProps {
  open: boolean;
  onClose: () => void;
}

// --- HELPER COMPONENTS CHO CUSTOM CHECKBOX ---
const UncheckedCheckboxIcon = (
  <Box
    sx={{
      boxSizing: "border-box",
      width: "20px",
      height: "20px",
      border: "2px solid #999999",
      borderRadius: "5px",
    }}
  />
);

const CheckedCheckboxIcon = (
  <Box
    sx={{
      width: "20px",
      height: "20px",
      backgroundColor: "#2C742F",
      borderRadius: "5px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <CheckIcon sx={{ color: "#FFFFFF", fontSize: "16px" }} />
  </Box>
);
// --- KẾT THÚC HELPER COMPONENTS ---

const ReviewFormModal: React.FC<ReviewFormModalProps> = ({ open, onClose }) => {
  const [ratingValue, setRatingValue] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [saveInfo, setSaveInfo] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleRemoveImage = (indexToRemove: number) => {
    setUploadedImages((prevImages) =>
      prevImages.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleImageUpload = () => {
    if (uploadedImages.length < 5) {
      setUploadedImages([
        ...uploadedImages,
        `https://via.placeholder.com/56?text=Img${uploadedImages.length + 1}`,
      ]);
    }
  };

  const handleEmojiClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleEmojiClose = () => {
    setAnchorEl(null);
  };

  const isEmojiOpen = Boolean(anchorEl);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: "872px",
          maxWidth: "none",
          borderRadius: "12px",
          p: 0,
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {/* Tiêu đề */}
        <DialogTitle
          sx={{
            p: "24px",
            borderBottom: "1px solid #E6E6E6",
            textAlign: "center",
            position: "relative",
          }}
        >
          <Typography
            sx={{ fontWeight: 600, fontSize: "32px", color: "#1A1A1A" }}
          >
            Đánh giá sản phẩm
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              right: 16,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {/* Nội dung chính */}
        <DialogContent sx={{ p: "24px" }}>
          {/* Container cho toàn bộ form */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "48px",
            }}
          >
            {/* Container cho các input và checkbox */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                width: "100%",
              }}
            >
              {/* Overall Rating */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                  width: "264px",
                  height: "86px",
                  alignSelf: "center",
                }}
              >
                <Box
                  sx={{
                    width: "264px",
                    height: "40px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Rating
                    name="product-rating"
                    value={ratingValue}
                    onChange={(event, newValue) => {
                      setRatingValue(newValue);
                    }}
                    sx={{ fontSize: "40px", color: "#FF8A00" }}
                  />
                </Box>
                {ratingValue === 5 && (
                  <Typography
                    sx={{ fontWeight: 500, fontSize: "20px", color: "#FF8A00" }}
                  >
                    Tuyệt vời
                  </Typography>
                )}
              </Box>

              {/* Hàng Tên và Email */}
              <Box sx={{ display: "flex", gap: "24px" }}>
                <TextField
                  required
                  label="Nhập họ tên"
                  variant="outlined"
                  fullWidth
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  sx={{
                    "& .MuiFormLabel-asterisk": { color: "red" },
                    "& .MuiOutlinedInput-root": {
                      height: "56px",
                      borderRadius: "6px",
                      "& fieldset": { borderColor: "#E6E6E6" },
                    },
                  }}
                />
                <TextField
                  required
                  label="Nhập địa chỉ email"
                  variant="outlined"
                  fullWidth
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{
                    "& .MuiFormLabel-asterisk": { color: "red" },
                    "& .MuiOutlinedInput-root": {
                      height: "56px",
                      borderRadius: "6px",
                      "& fieldset": { borderColor: "#E6E6E6" },
                    },
                  }}
                />
              </Box>

              {/* Ô nhập nội dung & upload ảnh */}
              <Box sx={{ border: "1px solid #E6E6E6", borderRadius: "6px" }}>
                <Box sx={{ position: "relative" }}>
                  <TextField
                    placeholder="Nhập nội dung đánh giá..."
                    multiline
                    rows={4}
                    fullWidth
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    InputProps={{ sx: { p: "16px", alignItems: "flex-start" } }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "6px 6px 0 0",
                        "& fieldset": { border: "none" },
                      },
                    }}
                  />
                  {/* Emoji */}
                  <IconButton
                    onClick={handleEmojiClick}
                    sx={{ position: "absolute", bottom: 16, right: 16 }}
                  >
                    <Box
                      component="img"
                      src={emojiSrc} // <-- SỬA BIẾN
                      alt="emoji"
                      sx={{ width: 24, height: 24 }}
                    />
                  </IconButton>
                </Box>
                {/* Upload images */}
                <Box
                  sx={{
                    p: "16px",
                    display: "flex",
                    gap: "16px",
                    borderTop: "1px solid #E6E6E6",
                    justifyContent: "flex-end",
                    flexWrap: "wrap",
                  }}
                >
                  {uploadedImages.map((imgSrc, index) => (
                    <Box
                      key={index}
                      sx={{
                        position: "relative",
                        width: "56px",
                        height: "56px",
                        border: "1px solid #E6E6E6",
                        background: "#FFFFFF",
                        borderRadius: "6px",
                        flexShrink: 0,
                      }}
                    >
                      <Box
                        component="img"
                        src={imgSrc}
                        alt={`product`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                      <IconButton
                        onClick={() => handleRemoveImage(index)}
                        sx={{
                          position: "absolute",
                          top: 0,
                          right: 0,
                          transform: "translate(50%, -50%)",
                          width: "12px",
                          height: "12px",
                          padding: 0,
                          bgcolor: "rgba(230, 230, 230, 0.5)",
                          border: "0.5px solid #EA4B48",
                          borderRadius: "50%",
                          "&:hover": { bgcolor: "rgba(230, 230, 230, 0.7)" },
                        }}
                      >
                        <CloseIcon
                          sx={{ fontSize: "10px", color: "#EA4B48" }}
                        />
                      </IconButton>
                    </Box>
                  ))}
                  {uploadedImages.length < 5 && (
                    <Button
                      onClick={handleImageUpload}
                      sx={{
                        width: 56,
                        height: 56,
                        minWidth: 56,
                        p: "12px",
                        background: "#EDF2EE",
                        border: "1px dashed #B4CCB4",
                        borderRadius: "6px",
                        "&:hover": {
                          background: "#E5EAE5",
                          border: "1px dashed #A0B8A0",
                        },
                      }}
                    >
                      <AddPhotoAlternateOutlinedIcon
                        sx={{ color: "#B4CCB4", fontSize: "24px" }}
                      />
                    </Button>
                  )}
                </Box>
              </Box>

              {/* Checkbox */}
              <FormControlLabel
                control={
                  <Checkbox
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    icon={UncheckedCheckboxIcon}
                    checkedIcon={CheckedCheckboxIcon}
                    disableRipple
                    sx={{
                      width: "34px",
                      height: "26px",
                      p: 0,
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: "16px",
                      color: "#2C742F",
                      lineHeight: "150%",
                      paddingTop: "2px",
                    }}
                  >
                    Nhấp chọn để chấp nhận{" "}
                    <Typography
                      component="span"
                      sx={{
                        textDecoration: "underline",
                        color: "inherit",
                        fontSize: "inherit",
                        fontWeight: "inherit",
                      }}
                    >
                      Điều khoản và điều kiện
                    </Typography>
                  </Typography>
                }
                sx={{
                  m: 0,
                  width: "100%",
                  padding: "6px 16px 6px 0px",
                  alignItems: "center",
                }}
              />
            </Box>

            {/* Nút gửi */}
            <Button
              variant="contained"
              sx={{
                width: "185px",
                height: "56px",
                borderRadius: "43px",
                bgcolor: "#80CE16",
                color: "white",
                fontWeight: 600,
                fontSize: "16px",
                textTransform: "none",
                "&:hover": { bgcolor: "#70B414" },
                mx: "auto",
              }}
            >
              Gửi đánh giá
            </Button>
          </Box>
        </DialogContent>
      </Box>

      {/* Popover Emoji */}
      <Popover
        open={isEmojiOpen}
        anchorEl={anchorEl}
        onClose={handleEmojiClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        PaperProps={{
          sx: {
            p: "24px",
            width: "360px",
            height: "218px",
            background: "#F9FDF3",
            border: "1px solid #B4CCB4",
            boxShadow: "0px 0px 24px rgba(48, 52, 48, 0.04)",
            borderRadius: "12px",
            boxSizing: "border-box",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            height: "100%",
            overflowY: "auto",
            pr: "10px",
            "&::-webkit-scrollbar": {
              width: "4px",
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#B4CCB4",
              borderRadius: "12px",
            },
          }}
        >
          {emojiList.map((row, rowIndex) => (
            <Box
              key={rowIndex}
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              {row.map((emojiSrc, emojiIndex) => (
                <IconButton key={emojiIndex} sx={{ p: 0 }}>
                  <Box
                    component="img"
                    src={(emojiSrc as StaticImageData).src} // <-- SỬA BIẾN
                    sx={{ width: 24, height: 24 }}
                  />
                </IconButton>
              ))}
            </Box>
          ))}
        </Box>
      </Popover>
    </Dialog>
  );
};

export default ReviewFormModal;
