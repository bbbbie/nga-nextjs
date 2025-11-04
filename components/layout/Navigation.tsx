// components/layout/Navigation.tsx
import React from "react";
import TopBar from "./TopBar";
import MiddleBar from "./MiddleBar";
import NavBar from "./NavBar";
import { Box } from "@mui/material";

const Navigation: React.FC = () => {
  return (
    <>
      <Box
        component="header"
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {" "}
        <TopBar />
        <MiddleBar />
        <NavBar />
      </Box>
    </>
  );
};

export default Navigation;
