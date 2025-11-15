import { AppBar, Toolbar, Typography, Button, Box, Menu, MenuItem } from "@mui/material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { 
  People, 
  Add,
  Logout, 
  Business,
  AccountBalance,
  Work,
  KeyboardArrowDown
} from "@mui/icons-material";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuth, setIsAuth] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
    navigate("/login");
  };

  const handleAddMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAddMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAddClick = (path) => {
    navigate(path);
    handleAddMenuClose();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ py: 1 }}>
        <Business sx={{ mr: 1.5, fontSize: 32 }} />
        <Typography 
          variant="h5" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          HR Management
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          {isAuth && (
            <>
              <Button
                color="inherit"
                component={Link}
                to="/"
                startIcon={<People />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: isActive("/") ? "rgba(255,255,255,0.2)" : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Employees
              </Button>

              <Button
                color="inherit"
                component={Link}
                to="/departments"
                startIcon={<AccountBalance />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: isActive("/departments") ? "rgba(255,255,255,0.2)" : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Departments
              </Button>

              <Button
                color="inherit"
                component={Link}
                to="/projects"
                startIcon={<Work />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: isActive("/projects") ? "rgba(255,255,255,0.2)" : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Projects
              </Button>

              <Button
                color="inherit"
                onClick={handleAddMenuOpen}
                endIcon={<KeyboardArrowDown />}
                startIcon={<Add />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: (isActive("/add") || isActive("/add-department") || isActive("/add-project")) 
                    ? "rgba(255,255,255,0.2)" 
                    : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Add New
              </Button>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleAddMenuClose}
                PaperProps={{
                  sx: {
                    mt: 1,
                    minWidth: 200,
                    borderRadius: 2,
                    boxShadow: 3,
                  },
                }}
              >
                <MenuItem 
                  onClick={() => handleAddClick("/add")}
                  sx={{
                    py: 1.5,
                    "&:hover": {
                      bgcolor: "#f8f9ff",
                    },
                  }}
                >
                  <People sx={{ mr: 1.5, color: "#667eea" }} />
                  <Typography>Add Employee</Typography>
                </MenuItem>
                <MenuItem 
                  onClick={() => handleAddClick("/add-department")}
                  sx={{
                    py: 1.5,
                    "&:hover": {
                      bgcolor: "#f8f9ff",
                    },
                  }}
                >
                  <AccountBalance sx={{ mr: 1.5, color: "#667eea" }} />
                  <Typography>Add Department</Typography>
                </MenuItem>
                <MenuItem 
                  onClick={() => handleAddClick("/add-project")}
                  sx={{
                    py: 1.5,
                    "&:hover": {
                      bgcolor: "#f8f9ff",
                    },
                  }}
                >
                  <Work sx={{ mr: 1.5, color: "#667eea" }} />
                  <Typography>Add Project</Typography>
                </MenuItem>
              </Menu>

              <Button
                variant="contained"
                onClick={handleLogout}
                startIcon={<Logout />}
                sx={{
                  ml: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: "rgba(255,255,255,0.9)",
                  color: "#764ba2",
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "white",
                  },
                }}
              >
                Logout
              </Button>
            </>
          )}

          {!isAuth && (
            <Button
              color="inherit"
              component={Link}
              to="/login"
              sx={{
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1,
                borderRadius: 2,
                border: "2px solid white",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}