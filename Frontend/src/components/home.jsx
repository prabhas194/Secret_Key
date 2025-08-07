import React from "react";
import { Box, Typography, Stack } from "@mui/material";

export default function Home() {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100vh',
        background: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        overflowX: 'hidden',
        m: 0,
        p: 0,
      }}
    >
      <Stack spacing={3} sx={{ textAlign: 'center', px: 2 }}>
        <Typography variant="h3" fontWeight="bold">
          Welcome to Q3 technologies
        </Typography>
        <Typography variant="h6" color="rgba(255,255,255,0.85)">
          A global leader in next-generation digital services and consulting
        </Typography>
      </Stack>
    </Box>
  );
}
