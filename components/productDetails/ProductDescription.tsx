"use client";

import React, { useState } from "react";
import { Box } from "@mui/material";
import DescriptionNavigation from "./DescriptionNavigation";
import DescriptionContent from "./DescriptionContent";

const ProductDescription: React.FC = () => {
  const [activeSection, setActiveSection] = useState("Thông tin chi tiết");

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px",
        gap: "24px",
        width: "100%", // Sửa thành 100% để linh hoạt
        maxWidth: "1320px", // Giới hạn chiều rộng tối đa
        background: "#FFFFFF",
        borderRadius: "12px",
        boxSizing: "border-box",
      }}
    >
      {/* Main Row */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "24px",
          width: "100%",
        }}
      >
        <DescriptionNavigation
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
        <DescriptionContent />
      </Box>
    </Box>
  );
};

export default ProductDescription;
