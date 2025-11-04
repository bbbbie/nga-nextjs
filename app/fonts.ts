// app/fonts.ts
import localFont from "next/font/local";

// Khai báo font FzPoppins với đầy đủ các trọng số
export const fzPoppins = localFont({
  src: [
    {
      path: "./fonts/FzPoppins/FZ Poppins-Regular.ttf", // <-- Sửa lại tên file
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-Medium.ttf", // <-- Sửa lại tên file
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-SemiBold.ttf", // <-- Sửa lại tên file
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-Bold.ttf", // <-- Sửa lại tên file
      weight: "700",
      style: "normal",
    },
    // Bạn có thể thêm các font khác (Black, Light...) nếu cần
    {
      path: "./fonts/FzPoppins/FZ Poppins-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/FzPoppins/FZ Poppins-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-fzpoppins", // Tạo một biến CSS tên là --font-fzpoppins
  display: "swap",
});
