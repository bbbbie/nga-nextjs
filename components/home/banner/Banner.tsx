import React from "react";
import { Box } from "@mui/material";
import BannerLeft from "./BannerLeft";
import BannerRight from "./BannerRight";
import Features from "./Features";

const Banner: React.FC = () => {
  return (
    <>
      <Box sx={{}}>
        {/* Box này sẽ dùng 'stretch' mặc định để làm 2 banner con cao bằng nhau */}
        <Box
          sx={{
            display: "flex",
            gap: "24px",
            width: "100%",
            justifyContent: "center",
          }}
        >
          <BannerLeft />
          <BannerRight />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: "24px",
          width: "100%",
          justifyContent: "center",
        }}
      >
        <Features />
      </Box>
    </>
  );
};

export default Banner;
