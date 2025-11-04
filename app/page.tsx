// app/page.tsx
import React from "react";
import { Box } from "@mui/material";

// CẬP NHẬT ĐƯỜNG DẪN IMPORT (dùng @/)
import Banner from "@/components/home/banner/Banner";
import Categories from "@/components/home/categories/Categories";
import WhyChoose from "@/components/home/WhyChoose";
import FeaturedBrands from "@/components/home/FeaturedBrands";
import BannerSale from "@/components/home/banner/BannerSale";
import FeaturedProducts from "@/components/home/products/FeaturedProducts";
import BestsellingProducts from "@/components/home/products/BestsellingProducts";
import Testimonials from "@/components/home/testimonials/Testimonials";
import LatestNews from "@/components/home/blog/LatestNews";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <Box
      component="main"
      sx={{
        marginTop: "24px",
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      {/* 1. Banner */}
      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
          my: "-8px",
        }}
      >
        <Banner />
      </Box>

      {/* 2. Categories */}
      <Categories />

      {/* 3. WhyChoose */}
      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
          py: "50px",
        }}
      >
        <WhyChoose />
      </Box>

      {/* 4. FeaturedBrands */}
      <FeaturedBrands />

      {/* 5. BannerSale */}
      <BannerSale />

      {/* 6. FeaturedProducts */}
      <FeaturedProducts />

      {/* 7. BestsellingProducts */}
      <BestsellingProducts />

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 9. LatestNews */}
      <LatestNews />

      {/* 10. Newsletter */}
      <Newsletter />
    </Box>
  );
}
