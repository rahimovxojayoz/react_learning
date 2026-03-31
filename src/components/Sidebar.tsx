import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  IconButton,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const expandedWidth = 240;
const collapsedWidth = 70;

const Sidebar: React.FC = () => {
  const [open, setOpen] = useState(true);

  const toggleSidebar = () => setOpen((prev) => !prev);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? expandedWidth : collapsedWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        "& .MuiDrawer-paper": {
          width: open ? expandedWidth : collapsedWidth,
          transition: "width 0.3s ease",
          boxSizing: "border-box",
          backgroundColor: "#272c4a",
          color: "#fff",
          overflowX: "hidden",
        },
      }}
    >
      {/* Toggle Button */}
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: open ? "flex-end" : "center",
          alignItems: "center",
        }}
      >
        <IconButton onClick={toggleSidebar} sx={{ color: "#fff" }}>
          {open ? <MenuOpenIcon /> : <MenuIcon />}
        </IconButton>
      </Toolbar>

      {/* Sidebar Menu */}
      <List>
        <ListItemButton component={Link} to="/dashboard" sx={{ px: 2.5 }}>
          <ListItemIcon sx={{ color: "#fff", minWidth: 40 }}>
            <DashboardIcon />
          </ListItemIcon>
          {open && <ListItemText primary="Dashboard" />}
        </ListItemButton>

        <ListItemButton component={Link} to="/settings" sx={{ px: 2.5 }}>
          <ListItemIcon sx={{ color: "#fff", minWidth: 40 }}>
            <SettingsIcon />
          </ListItemIcon>
          {open && <ListItemText primary="Settings" />}
        </ListItemButton>
      </List>
    </Drawer>
  );
};

export default Sidebar;
