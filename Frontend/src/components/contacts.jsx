import React from 'react';
import { Box, Typography, Grid, IconButton, Link, Paper } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';

export default function Contact() {
  const cardStyles = {
    p: 3,
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 3,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 0 0 2px #90ee90',
    },
  };

  const iconBoxStyles = {
    backgroundColor: '#1f1f1f',
    borderRadius: '50%',
    padding: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mr: 2,
    transition: 'all 0.3s ease',
    color: 'white', // Ensure icon is visible
    '&:hover': {
      transform: 'scale(1.1)',
      backgroundColor: '#90ee90',
      color: '#000',
    },
  };

  const socialIconStyle = {
    border: '1px solid rgba(255, 255, 255, 0.3)', // Always visible border
    borderRadius: '50%',
    color: 'white',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.2)',
      color: '#90ee90',
      borderColor: '#90ee90',
      boxShadow: '0 0 8px #90ee90',
    },
  };

  const labelStyle = {
    variant: 'body2',
    color: 'gray',
    
    fontWeight: 500,
  };

  return (
    <Box sx={{ backgroundColor: '#0d0d0d', color: 'white', p: 4, minHeight: '100vh' }}>
      <Typography variant="h6" sx={{ color: '#90ee90', fontWeight: 600 }}>GET IN TOUCH</Typography>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
        Let’s Discuss
      </Typography>

      <Grid container spacing={4}>
        {/* Email Card */}
        <Grid item xs={12} md={8}>
          <Paper sx={cardStyles} elevation={6}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box display="flex" alignItems="center">
                <Box sx={iconBoxStyles}>
                  <EmailIcon />
                </Box>
                <Box>
                  <Typography sx={labelStyle}>WRITE US</Typography>
                  <Typography variant="h6" sx={{ color: 'white' }} >sales@q3tech.com</Typography>
                </Box>
              </Box>
              <Link href="mailto:sales@q3tech.com" target="_blank" rel="noopener noreferrer" sx={{ color: '#90ee90', fontSize: '24px' }}>
                ↗
              </Link>
            </Box>
          </Paper>
        </Grid>

        {/* Phone Card */}
        <Grid item xs={12} md={8}>
          <Paper sx={cardStyles} elevation={6}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box display="flex" alignItems="center">
                <Box sx={iconBoxStyles}>
                  <PhoneIcon />
                </Box>
                <Box>
                  <Typography sx={labelStyle}>CALL US</Typography>
                  <Typography variant="h6" sx={{ color: 'white' }}>+91 124 665 6000</Typography>
                </Box>
              </Box>
              <Link href="tel:+911246656000" sx={{ color: '#90ee90', fontSize: '24px' }}>
                ↗
              </Link>
            </Box>
          </Paper>
        </Grid>

        {/* Careers Card */}
        <Grid item xs={12} md={8}>
          <Paper sx={cardStyles} elevation={6}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box display="flex" alignItems="center">
                <Box sx={iconBoxStyles}>
                  <EmailIcon />
                </Box>
                <Box>
                  <Typography sx={labelStyle}>APPLY FOR A JOB</Typography>
                  <Typography variant="h6" sx={{ color: 'white' }}>careers@q3tech.com</Typography>
                </Box>
              </Box>
              <Link href="mailto:careers@q3tech.com" target="_blank" rel="noopener noreferrer" sx={{ color: '#90ee90', fontSize: '24px' }}>
                ↗
              </Link>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Social Media Icons */}
      <Box mt={6}>
        <Typography variant="body1" color="gray">Follow us :</Typography>
        <Box display="flex" gap={2} mt={2}>
          <IconButton href="https://www.linkedin.com/company/q3-technologies" sx={socialIconStyle}>
            <LinkedInIcon />
          </IconButton>
          <IconButton href="https://www.facebook.com/q3technologies" sx={socialIconStyle}>
            <FacebookIcon />
          </IconButton>
          <IconButton href="https://twitter.com/q3technologies" sx={socialIconStyle}>
            <TwitterIcon />
          </IconButton>
          <IconButton href="https://www.instagram.com/q3technologies" sx={socialIconStyle}>
            <InstagramIcon />
          </IconButton>
          <IconButton href="https://www.youtube.com/user/webmasterq3" sx={socialIconStyle}>
            <YouTubeIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
