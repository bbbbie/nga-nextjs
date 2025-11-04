// components/home/testimonials/Testimonials.tsx
import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import TestimonialCard from "./TestimonialCard";

// GIỮ NGUYÊN IMPORT GỐC (Đảm bảo đường dẫn đúng)
import { cus1, cus2, cus3 } from "@/app/images/customer";

const testimonialsData = [
  {
    quote:
      "“Aenean et nisl eget eros consectetur vestibulum vel id erat. Aliquam feugiat massa dui. Sed sagittis diam sit amet ante sodales semper. Aliquam commodo lorem laoreet ultricies ele.",
    avatarSrc: cus1,
    customerName: "Jenny Wilson",
    customerRole: "Khách hàng",
  },
  {
    quote:
      "“Proin sed neque nec tellus malesuada ultrices eget a justo. Nullam a nibh faucibus, semper risus ac, ultricies est. Maecenas eget purus in enim imperdiet dapibus in ac mi. Fusce faucibus lacus felis”",
    avatarSrc: cus2,
    customerName: "Guy Hawkin ",
    customerRole: "Khách hàng",
  },
  {
    quote:
      "“Proin sed neque nec tellus malesuada ultrices eget a justo. Nullam a nibh faucibus, semper risus ac, ultricies est. Maecenas eget purus in enim imperdiet dapibus in ac mi. Fusce faucibus lacus felis”",
    avatarSrc: cus3,
    customerName: "Kathryn Murphy",
    customerRole: "Khách hàng",
  },
];

const Testimonials: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        py: "50px",
        px: { xs: 2, sm: 4, md: 8, lg: "120px", xl: "300px" },
        bgcolor: "#ECF8EE",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1320px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Hàng chứa Heading và Arrows */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "45px",
          }}
        >
          <Typography
            sx={{ fontWeight: 600, fontSize: "32px", color: "#1A1A1A" }}
          >
            Khách hàng nói về Nga Pharma
          </Typography>
          <Box sx={{ display: "flex", gap: "12px" }}>
            <IconButton
              sx={{
                width: 45,
                height: 45,
                border: "1px solid #E6E6E6",
                bgcolor: "#FFFFFF",
                "&:hover": {
                  bgcolor: "#70B414",
                },
              }}
            >
              <ArrowBackIosNewIcon
                sx={{
                  fontSize: "16px",
                  color: "#1A1A1A",
                  ":hover": { color: "#FFFFFF" },
                }}
              />
            </IconButton>
            <IconButton
              sx={{
                width: 45,
                height: 45,
                bgcolor: "#FFFFFF",
                ":hover": { bgcolor: "#80CE16" },
              }}
            >
              <ArrowForwardIosIcon
                sx={{
                  fontSize: "16px",
                  color: "#1A1A1A",
                  ":hover": { color: "#FFFFFF" },
                }}
              />
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              avatarSrc={testimonial.avatarSrc}
              customerName={testimonial.customerName}
              customerRole={testimonial.customerRole}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Testimonials;
