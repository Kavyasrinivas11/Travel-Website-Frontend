import React from "react";
import { Box, Typography, Link, IconButton } from "@mui/material";
import { Facebook, Instagram, YouTube, TravelExplore } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        background: "linear-gradient(to right, #0093E9, #80D0C7)",
        color: "white",
        textAlign: "center",
        py: 3
      }}
    >
      {/* Logo / App Name */}
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 1 }}>
        <TravelExplore sx={{ fontSize: 32, mr: 1 }} />
        <Typography variant="h3" sx={{ fontWeight: 700,mb:4 }}>
          WanderLust
        </Typography>
      </Box>

      {/* Tagline */}
      <Typography variant="h5" sx={{ mb: 2 }}>
        ✈️  Plan. Track. Relive your journeys.
      </Typography>

      {/* Social Media Icons */}
      <Box>
        <IconButton href="#"  sx={{ color: "white"}}>
          <Facebook  fontSize="large"/>
        </IconButton>
        <IconButton href="#" sx={{ color: "white" }}>
          <Instagram  fontSize="large"/>
        </IconButton>
        <IconButton href="#" sx={{ color: "white" }}>
          <YouTube fontSize="large"/>
        </IconButton>
      </Box>

     

      {/* Copyright */}
      <Typography variant="body1" sx={{ mt: 2 }}>
        © 2025 WanderLust Travel Wishlist Tracker — All Rights Reserved
      </Typography>
    </Box>
  );
}

export default Footer;
