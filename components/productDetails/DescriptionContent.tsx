"use client"; // <-- BẮT BUỘC: Vì dùng useState và Collapse

import React, { useState } from "react";
import {
  Box,
  Button,
  Collapse,
  Divider,
  Typography,
  type SxProps,
} from "@mui/material";
import { StaticImageData } from "next/image"; // <-- THÊM IMPORT
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

// CẬP NHẬT IMPORT ẢNH
import { productadd } from "@/app/images/product/details";
import { alertcircle1 } from "@/app/images/icon";

// Xử lý ảnh
const productaddSrc = (productadd as StaticImageData).src;
const alertcircle1Src = (alertcircle1 as StaticImageData).src;

// --- DATA ---
const descriptionData = {
  moTa: {
    title: "Mô tả sản phẩm",
    content: [
      {
        type: "subheading",
        text: "Nâng cao sức khỏe thần kinh - thể chất, giảm căng thẳng và mệt mỏi",
      },
      {
        type: "paragraph",
        text: "B Complex Vitamin Royal Care giúp bạn chăm sóc sức khỏe...",
      },
      {
        type: "paragraph",
        text: "Trong cơ thể chúng ta, hệ thần kinh là cơ quan quan trọng...",
      },
      {
        type: "subheading",
        text: "Bổ sung dinh dưỡng hỗ trợ thần kinh khỏe mạnh",
      },
      {
        type: "paragraph",
        text: "B Complex Vitamin Royal Care tăng cường các chất dinh dưỡng...",
      },
      {
        type: "subheading",
        text: "Giảm căng thẳng, mệt mỏi do suy nhược thần kinh",
      },
      {
        type: "paragraph",
        text: "Không được cung cấp đầy đủ dinh dưỡng là một trong những yếu tố...",
      },
      {
        type: "image",
        src: productaddSrc, // <-- SỬA BIẾN
        alt: "Product illustration",
      },
      {
        type: "paragraph",
        text: "B Complex Vitamin là sản phẩm của Hoàng Gia Royal Phar...",
      },
    ],
  },
  thanhPhan: {
    title: "Thành phần của Viên uống B Complex Vitamin",
    table: [
      { name: "Vitamin B12", amount: "125mcg" },
      { name: "Vitamin B6", amount: "50mg" },
      { name: "Vitamin B2", amount: "25mg" },
      { name: "Vitamin B1", amount: "20mg" },
      { name: "Vitamin PP", amount: "15mg" },
      { name: "Vitamin C", amount: "10mg" },
    ],
    notes: [
      "Vitamin nhóm B: Đóng vai trò quan trọng...",
      "Vitamin C: Là một chất chống oxy hóa mạnh mẽ...",
      "Magie: Cần thiết cho chức năng thần kinh...",
    ],
  },
  congDung: {
    title: "Công dụng của Viên uống B Complex Vitamin",
    content: [
      {
        type: "paragraph",
        text: "B Complex Vitamin Royal Care hỗ trợ giảm các triệu chứng...",
      },
    ],
  },
  cachDung: {
    title: "Cách dùng Viên uống B Complex Vitamin",
    content: [
      { type: "subheading", text: "Cách dùng" },
      {
        type: "paragraph",
        text: "Trẻ trên 12 tuổi và người lớn: Uống 1 viên/lần/ngày.",
      },
      { type: "paragraph", text: "Nên uống sau bữa ăn 10 phút." },
      { type: "subheading", text: "Đối tượng sử dụng" },
      {
        type: "paragraph",
        text: "B Complex Vitamin Royal Care thích hợp sử dụng cho người...",
      },
    ],
  },
  tacDungPhu: {
    title: "Tác dụng phụ",
    content: [
      {
        type: "paragraph",
        text: "Chưa có thông tin về tác dụng phụ của sản phẩm.",
      },
    ],
  },
  luuY: {
    title: "Lưu ý",
    notes: [
      "Không dùng quá liều khuyến cáo.",
      "Không sử dụng cho người mẫn cảm...",
      "Sản phẩm này không phải là thuốc...",
      "Đọc kỹ hướng dẫn sử dụng trước khi dùng.",
    ],
  },
  baoQuan: {
    title: "Bảo quản",
    content: [
      {
        type: "paragraph",
        text: "Bảo quản nơi khô ráo, thoáng mát...",
      },
      { type: "paragraph", text: "Để xa tầm tay trẻ em." },
    ],
  },
};

// --- HELPER COMPONENTS ---

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "20px",
      width: "100%",
    }}
  >
    <Typography sx={{ fontWeight: 600, fontSize: "20px", color: "#1A1A1A" }}>
      {title}
    </Typography>
    {children}
  </Box>
);

const Subheading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography sx={{ fontWeight: 600, fontSize: "16px", color: "#1A1A1A" }}>
    {children}
  </Typography>
);

const Paragraph: React.FC<{ children: React.ReactNode; sx?: SxProps }> = ({
  children,
  sx,
}) => (
  <Typography
    sx={{
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "150%",
      color: "#1A1A1A",
      ...sx,
    }}
  >
    {children}
  </Typography>
);
interface IngredientRow {
  name: string;
  amount: string;
}
export const IngredientTable: React.FC<{
  data: IngredientRow[];
}> = ({ data }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "3px",
      width: "100%", // Sửa lại 100%
      maxWidth: "960px", // Thêm maxWidth
      minWidth: "320px",
    }}
  >
    {/* Header */}
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "3px",
        width: "100%", // Sửa lại 100%
        height: "48px",
      }}
    >
      <Box
        sx={{
          width: "424px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          padding: "12px 16px",
          bgcolor: "#E6E6E6",
          borderRadius: "8px 0px 0px 8px",
        }}
      >
        <Typography
          sx={{
            fontFamily: "SVN-Poppins, sans-serif",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "150%",
            color: "#1A1A1A",
            flexGrow: 1,
          }}
        >
          Thông tin thành phần
        </Typography>
      </Box>

      <Box
        sx={{
          width: "221px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: "12px 16px",
          bgcolor: "#E6E6E6",
          borderRadius: "0px 8px 8px 0px",
        }}
      >
        <Typography
          sx={{
            fontFamily: "SVN-Poppins, sans-serif",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "150%",
            color: "#1A1A1A",
            textAlign: "right",
            flexGrow: 1,
          }}
        >
          Hàm lượng
        </Typography>
      </Box>
    </Box>

    {/* Rows */}
    {data.map((item, index) => (
      <Box
        key={index}
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "3px",
          width: "100%", // Sửa lại 100%
          height: "48px",
        }}
      >
        <Box
          sx={{
            width: "424px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            padding: "12px 16px",
            bgcolor: "#F2F2F2",
            borderRadius: "8px 0px 0px 8px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "SVN-Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              color: "#1A1A1A",
              flexGrow: 1,
            }}
          >
            {item.name}
          </Typography>
        </Box>
        <Box
          sx={{
            width: "221px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "12px 16px",
            bgcolor: "#F2F2F2",
            borderRadius: "0px 8px 8px 0px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "SVN-Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              color: "#1A1A1A",
              textAlign: "right",
              flexGrow: 1,
            }}
          >
            {item.amount}
          </Typography>
        </Box>
      </Box>
    ))}
  </Box>
);
const WarningBox: React.FC<{ title: string; notes: string[] }> = ({
  title,
  notes,
}) => (
  <Box
    sx={{
      boxSizing: "border-box",
      p: "16px",
      gap: "12px",
      background: "rgba(255, 138, 0, 0.1)",
      border: "1px dashed rgba(255, 138, 0, 0.5)",
      borderRadius: "12px",
      width: "100%",
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: "12px" }}>
      <Box
        component="img"
        src={alertcircle1Src} // <-- SỬA BIẾN
        alt="Lưu ý icon"
        sx={{ width: "24px", height: "24px" }}
      />
      <Typography sx={{ fontWeight: 600, fontSize: "20px", color: "#FF8A00" }}>
        {title}
      </Typography>
    </Box>
    <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {notes.map((note, index) => (
        <Paragraph key={index}> {note}</Paragraph>
      ))}
    </Box>
  </Box>
);

// --- MAIN COMPONENT ---
const DescriptionContent: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
        width: "100%", // Sửa lại: 100%
        maxWidth: "960px", // Thêm maxWidth
        flexGrow: 1,
      }}
    >
      {/* Khối Product Name */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "8px",
          width: "100%",
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "32px",
            lineHeight: "150%",
            color: "#1A1A1A",
          }}
        >
          Viên uống B Complex Vitamin là gì ?
        </Typography>
        <Divider sx={{ width: "100%", borderColor: "#E6E6E6" }} />
      </Box>

      {/* Phần Mô tả (luôn hiển thị) */}
      <Section title={descriptionData.moTa.title}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
          }}
        >
          {descriptionData.moTa.content.map((item, index) => {
            if (item.type === "subheading")
              return <Subheading key={index}>{item.text}</Subheading>;
            if (item.type === "paragraph")
              return <Paragraph key={index}>{item.text}</Paragraph>;
            if (item.type === "image")
              return (
                <Box
                  key={index}
                  component="img"
                  src={item.src} // Đã được xử lý trong `descriptionData`
                  alt={item.alt}
                  sx={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    my: "20px",
                  }}
                />
              );
            return null;
          })}
        </Box>
      </Section>

      {/* Phần có thể thu gọn */}
      <Collapse in={isExpanded} collapsedSize={0} sx={{ width: "100%" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "48px",
            width: "100%",
            pt: "48px",
          }}
        >
          <Section title={descriptionData.thanhPhan.title}>
            <IngredientTable data={descriptionData.thanhPhan.table} />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                mt: "20px",
              }}
            >
              {descriptionData.thanhPhan.notes.map((note, index) => (
                <Paragraph key={index}> {note}</Paragraph>
              ))}
            </Box>
          </Section>

          <Section title={descriptionData.congDung.title}>
            {descriptionData.congDung.content.map((item, index) => (
              <Paragraph key={index}>{item.text}</Paragraph>
            ))}
          </Section>

          <Section title={descriptionData.cachDung.title}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "100%",
              }}
            >
              {descriptionData.cachDung.content.map((item, index) => {
                if (item.type === "subheading")
                  return <Subheading key={index}>{item.text}</Subheading>;
                if (item.type === "paragraph")
                  return <Paragraph key={index}>{item.text}</Paragraph>;
                return null;
              })}
            </Box>
          </Section>

          <Section title={descriptionData.tacDungPhu.title}>
            {descriptionData.tacDungPhu.content.map((item, index) => (
              <Paragraph key={index}>{item.text}</Paragraph>
            ))}
          </Section>

          <WarningBox
            title={descriptionData.luuY.title}
            notes={descriptionData.luuY.notes}
          />

          <Section title={descriptionData.baoQuan.title}>
            {descriptionData.baoQuan.content.map((item, index) => (
              <Paragraph key={index}>{item.text}</Paragraph>
            ))}
          </Section>
        </Box>
      </Collapse>

      {/* Nút Thu gọn/Xem thêm */}
      <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          startIcon={
            isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
          }
          sx={{
            color: "#80CE16",
            textTransform: "none",
            gap: "12px",
          }}
        >
          <Typography sx={{ fontWeight: 400, fontSize: "16px" }}>
            {isExpanded ? "Thu gọn" : "Xem thêm chi tiết"}
          </Typography>
        </Button>
      </Box>
    </Box>
  );
};

export default DescriptionContent;
