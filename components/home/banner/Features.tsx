// components/home/banner/Features.tsx
import React from "react";
import { Box } from "@mui/material";
import FeatureCard from "./FeatureCard";

// CẬP NHẬT ĐƯỜNG DẪN IMPORT (giả sử bạn copy folder 'assets' vào gốc dự án)
import { Ship, Support, Buy, Item } from "../../../app/images/banner/feature";

const featuresData = [
  {
    iconSrc: Ship,
    title: "Miễn Phí Vận Chuyển",
    subtitle: "Theo chính sách giao hàng",
    highlighted: false,
  },
  {
    iconSrc: Support,
    title: "Đội Ngũ Chuyên Nghiệp",
    subtitle: "Tư vấn tận tình, chu đáo",
    highlighted: false,
  },
  {
    iconSrc: Buy,
    title: "Mua Hàng Tiện Lợi",
    subtitle: "Nhiều khuyến mãi mỗi ngày",
    highlighted: true,
  },
  {
    iconSrc: Item,
    title: "Sản Phẩm Đa Dạng",
    subtitle: "3000+ sản phẩm chính hãng",
    highlighted: false,
  },
];

const Features: React.FC = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        width: "100%",
        maxWidth: "1320px",
        background: "#FFFFFF",
        borderBottom: "0.5px solid #CCCCCC",
      }}
    >
      {featuresData.map((feature, index) => (
        <FeatureCard
          key={index}
          iconSrc={feature.iconSrc} // Truyền thẳng object ảnh vào prop
          title={feature.title}
          subtitle={feature.subtitle}
          highlighted={feature.highlighted}
        />
      ))}
    </Box>
  );
};

export default Features;
