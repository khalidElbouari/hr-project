import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Grid,
} from "@mui/material";
import { Visibility, VisibilityOff, Login as LoginIcon } from "@mui/icons-material";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: 3,
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          {/* Left Side - Branding (Hidden on mobile) */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: { xs: "none", md: "flex" },
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box sx={{ color: "white" }}>
              <Typography variant="h2" fontWeight="bold" gutterBottom>
                Welcome to
              </Typography>
              <Typography variant="h2" fontWeight="bold" gutterBottom>
                HR Management
              </Typography>
              <Typography variant="h5" sx={{ mt: 3, opacity: 0.95, lineHeight: 1.6 }}>
                Streamline your employee management with our modern platform
              </Typography>
              <Box sx={{ mt: 6, display: "flex", gap: 4 }}>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    500+
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                    Companies
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    50k+
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                    Employees
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    99.9%
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                    Uptime
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={24}
              sx={{
                p: { xs: 4, md: 6 },
                borderRadius: 4,
                background: "white",
                maxWidth: 500,
                mx: "auto",
              }}
            >
              <Box sx={{ textAlign: "center", mb: 4 }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 3,
                    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
                  }}
                >
                  <LoginIcon sx={{ fontSize: 40, color: "white" }} />
                </Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Sign In
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Enter your credentials to access your account
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleLogin}>
                <TextField
                  fullWidth
                  label="Username"
                  variant="outlined"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  sx={{ 
                    mb: 3,
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#764ba2",
                      },
                    },
                  }}
                  autoFocus
                  autoComplete="username"
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  variant="outlined"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  sx={{ 
                    mb: 4,
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#764ba2",
                      },
                    },
                  }}
                  autoComplete="current-password"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 1.8,
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    textTransform: "none",
                    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                    boxShadow: "0 4px 14px rgba(102, 126, 234, 0.4)",
                    "&:hover": {
                      boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                      transform: "translateY(-2px)",
                      transition: "all 0.2s",
                    },
                    "&:disabled": {
                      background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                      opacity: 0.7,
                    },
                  }}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>

                <Box
                  sx={{
                    mt: 3,
                    p: 2.5,
                    bgcolor: "#f8f9ff",
                    borderRadius: 2,
                    textAlign: "center",
                    border: "1px solid #e8eaf6",
                  }}
                >
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}