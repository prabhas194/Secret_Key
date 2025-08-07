import React from 'react';
import { AppBar, Toolbar, Typography, Box, Link as MuiLink } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';

const StyledAppBar = styled(AppBar)({
  background: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
  width: '100%',
  padding: 0,
  margin: 0,
  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
});

const NavButton = styled(MuiLink)({
  textDecoration: 'none',
  color: '#fff',
  fontWeight: 500,
  fontSize: '1rem',
  padding: '6px 12px',
  borderRadius: '8px',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});

export default function Navbar() {
  return (
    <StyledAppBar position="static">
      <Toolbar sx={{ px: 3, flexWrap: 'wrap', gap: 2 }}>
        
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            sx={{
              fontSize: '2.2rem',
              fontWeight: 900,
              fontStyle: 'italic',
              fontFamily: `'Arial Black', 'Anton', sans-serif`,
              color: '#fff',
              lineHeight: 1.1,
              
            }}
          >
            Q3 technologies
          </Typography>
          <Typography
            sx={{
              fontSize: '1rem',
              fontStyle: 'italic',
              color: '#fff',
              mt: 0.5,
            }}
          >
            Building Quality Software
          </Typography>
          <Box
            sx={{
              height: '5px',
              width: '38%',
              mt: 1,
              background:
                'linear-gradient(to right, #3f51b5 20%, #00bcd4 20% 40%, #ffc107 40% 60%, #cddc39 60% 100%)',
              borderRadius: '2px',
            }}
          />
        </Box>

        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <NavButton component={Link} to="/">Home</NavButton>
          <NavButton component={Link} to="/projects">Projects</NavButton>
          <NavButton
            component={Link}
            to="/addprojects"
            sx={{ border: '1px solid rgba(255,255,255,0.3)' }}
          >
           
            Add Project

          </NavButton>
           <NavButton component={Link} to="/contacts">Contact Us</NavButton>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
}
