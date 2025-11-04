// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import ThemeRegistry from "@/theme/ThemeRegistry";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Box } from "@mui/material";
import { QuickViewProvider } from "@/components/quickview/QuickViewContext";
import QuickView from "@/components/quickview/QuickView";

// 1. Import font bạn vừa tạo
import { fzPoppins } from "./fonts";

export const metadata: Metadata = {
  title: "NgaPharma",
  description: "Nhà thuốc trực tuyến NgaPharma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 2. Thêm fzPoppins.variable vào thẻ <html>
    // (Xóa className={inter.className} nếu có)
    <html lang="vi" className={fzPoppins.variable}>
      <body>
        <ThemeRegistry>
          <QuickViewProvider>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                width: "1920px",
                margin: "0 auto",
                boxShadow: "0px 0px 15px rgba(0,0,0,0.1)",
                background: "#FFFFFF",
              }}
            >
              <Navigation />
              <Box component="main" sx={{ flexGrow: 1 }}>
                {children}
              </Box>
              <Footer />
            </Box>
            <QuickView />
          </QuickViewProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
