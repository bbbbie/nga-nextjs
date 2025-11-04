// theme/theme.ts
"use client";
import { createTheme } from "@mui/material/styles";
// Ví dụ import font từ next/font
import { Fira_Code } from "next/font/google";

const fira = Fira_Code({ subsets: ["latin"] });

const theme = createTheme({
  palette: {
    primary: {
      main: "#80CE16", // Màu xanh lá chính của bạn
    },
    // Thêm các tùy chỉnh màu sắc khác...
  },
  typography: {
    // 1. SỬ DỤNG BIẾN CSS ĐÃ KHAI BÁO
    fontFamily: "var(--font-fzpoppins), sans-serif",
  },
  // Thêm các tùy chỉnh khác (components defaults, spacing...)
});

export default theme;
