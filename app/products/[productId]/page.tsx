// app/products/[productId]/page.tsx
import React from "react";
import { Box } from "@mui/material";

// CẬP NHẬT ĐƯỜNG DẪN IMPORT (dùng @/)
import LocationBar from "@/components/productDetails/LocationBar";
import ProductReviews from "@/components/productDetails/ProductReviews";
import ProductDetailsMain from "@/components/productDetails/ProductDetailsMain";
import Newsletter from "@/components/home/Newsletter";
import RecentlyViewedProducts from "@/components/home/products/RecentlyViewedProducts";
import ProductDescription from "@/components/productDetails/ProductDescription";

export default function ProductDetailPage({
  params,
}: {
  params: { productId: string };
}) {
  const { productId } = params;
  console.log("Product ID:", productId); // Bạn có thể thấy ID này trong terminal

  return (
    <Box
      sx={{
        background: "#F6F7F7",
      }}
    >
      <LocationBar />

      <Box
        sx={{
          py: "24px", // Tăng padding
          px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <ProductDetailsMain />
        <ProductDescription />
        <ProductReviews />
      </Box>

      <RecentlyViewedProducts />
      <Newsletter />
    </Box>
  );
}
