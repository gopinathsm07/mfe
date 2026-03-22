import type { ReactNode } from "react";
import { Box } from "@mui/material";
import Header from "../header";

const MasterLayout = ({ children }: { children?: ReactNode }) => {

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>

      {/* 🔹 Common Header */}
      <Header />

      {/* 🔹 Main Content */}
      <Box sx={{ flex: 1, p: 2 }}>
        {children}
      </Box>

    </Box>
  );
};

export default MasterLayout;