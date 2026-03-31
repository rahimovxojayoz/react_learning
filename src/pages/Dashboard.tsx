import React from "react";
import { Typography } from "@mui/material";
import DashboardLayout from "../layouts/DashboardLayout";

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <Typography variant="h4">Dashboard</Typography>
      <Typography>Welcome to your dashboard!</Typography>
    </DashboardLayout>
  );
};

export default Dashboard;
