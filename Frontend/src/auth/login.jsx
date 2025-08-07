import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Paper, TextField, Typography, InputAdornment, IconButton, Divider, Fade, Avatar, Chip, Container, useTheme, alpha,} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import BusinessIcon from "@mui/icons-material/Business";
import SecurityIcon from "@mui/icons-material/Security";
import LoginIcon from "@mui/icons-material/Login";
import EmailIcon from "@mui/icons-material/Email";

const Login = () => {

  const navigate=useNavigate();

  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState("AX7K9");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
    setCaptchaInput("");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (captchaInput !== captcha) {
      alert("Invalid captcha. Please try again.");
      generateCaptcha();
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("Login successful !.");
      navigate("/");
    }, 2000);

  };

  return (
    <Box sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1e3c72 0%, #2a5298 25%, #667eea 75%, #764ba2 100%)",
        display: "flex", alignItems: "center", justifyContent: "center", p: 2, position: "relative", overflow: "hidden",
        "&::before": {
          content: '""', position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 80%, ${alpha("#667eea", 0.4)} 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${alpha("#ffffff", 0.1)} 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, ${alpha("#764ba2", 0.3)} 0%, transparent 50%)
          `,
          animation: "float 6s ease-in-out infinite alternate",
        },
        "@keyframes float": {
          "0%": { transform: "translateY(0px)" },
          "100%": { transform: "translateY(-10px)" },
        },
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={1000}>
          <Paper elevation={24} 
            sx={{
              width: "100%", maxWidth: 440, p: { xs: 2.5, sm: 3 }, borderRadius: 4, bgcolor: alpha("#ffffff", 0.95), backdropFilter: "blur(20px)",
              textAlign: "center", position: "relative", zIndex: 1, border: `1px solid ${alpha("#ffffff", 0.3)}`,
              boxShadow: `0 8px 32px ${alpha("#000000", 0.15)}, 0 2px 8px ${alpha("#667eea", 0.2)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: `0 12px 40px ${alpha("#000000", 0.2)}, 0 4px 12px ${alpha("#667eea", 0.3)}`,
              },
            }}
          >
            <Box sx={{ mb: 1.2 }}>
              <Avatar sx={{
                  width: 50, height: 50, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", mx: "auto",
                  mb: 1, boxShadow: `0 4px 12px ${alpha("#667eea", 0.4)}`,}}>

                <BusinessIcon sx={{ fontSize: 24, color: "white" }} />
              </Avatar>
              <Typography variant="h5"
                sx={{
                  fontWeight: 700, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", backgroundClip: "text",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", mb: 0.5, }}>
                Welcome Back
              </Typography>

              
            </Box>

            <Divider sx={{ mb: 1.5, bgcolor: alpha("#667eea", 0.2) }} />

            <Box component="form" onSubmit={handleLogin}>
              <TextField fullWidth variant="outlined" label="Email" placeholder="employee@company.com"
                value={email} onChange={(e) => setEmail(e.target.value)} required size="small"
                sx={{
                  mb: 1.2, "& .MuiOutlinedInput-root": {
                    borderRadius: 2, backgroundColor: alpha("#667eea", 0.06), height: 42,},}}

                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: "#667eea", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField fullWidth variant="outlined" type={showPassword ? "text" : "password"}
                label="System Password" value={password} onChange={(e) => setPassword(e.target.value)} required size="small" sx={{ mb: 1.2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: "#667eea", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={togglePasswordVisibility} edge="end" size="small"
                        sx={{
                          color: "#667eea", "&:hover": {
                            bgcolor: alpha("#667eea", 0.1),
                          },
                        }}
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: "flex", alignItems: "center", gap: 1, p: 1, mb: 1.2, borderRadius: 2, backgroundColor: alpha("#667eea", 0.06),}}>
                <Box
                  sx={{
                    minWidth: 70, height: 34, borderRadius: 1.5, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white", fontWeight: "bold", fontSize: "15px", letterSpacing: "1px", fontFamily: "monospace", display: "flex",
                    alignItems: "center", justifyContent: "center",
                  }}
                >
                  {captcha}
                </Box>
                <IconButton onClick={generateCaptcha} size="small" sx={{ color: "#667eea" }}>
                  <RefreshIcon fontSize="small" />
                </IconButton>
                <TextField placeholder="Enter Captcha" variant="outlined" size="small" value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)} required
                  sx={{
                    flexGrow: 1, "& .MuiOutlinedInput-root": {
                      height: 34, borderRadius: 1.5,},}}/>
              </Box>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                startIcon={!isLoading && <LoginIcon />}
                disabled={isLoading}
                sx={{
                  background: isLoading
                    ? "linear-gradient(135deg, #ccc 0%, #999 100%)"
                    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  py: 1,
                  borderRadius: 2,
                  boxShadow: `0 4px 12px ${alpha("#667eea", 0.4)}`,
                  "&:hover": {
                    background: isLoading
                      ? "linear-gradient(135deg, #ccc 0%, #999 100%)"
                      : "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
                  },
                }}
              >
                {isLoading ? "Authenticating..." : "Sign In to Portal"}
              </Button>
            </Box>

            <Divider sx={{ mt: 2, mb: 1, bgcolor: alpha("#667eea", 0.2) }} />

            <Typography
              component="a"
              href="#"
              sx={{
                color: "#667eea",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.85rem",
                "&:hover": {
                  color: "#764ba2",
                  textDecoration: "underline",
                },
              }}
            >
              Forgot your password?
            </Typography>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default Login;
