import { useState, useEffect } from "react";
import { departmentAPI, employeeAPI } from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Grid,
  Alert,
  InputAdornment,
  Fade,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  AccountBalance,
  Person,
  LocationOn,
  AttachMoney,
  Save,
  Cancel,
} from "@mui/icons-material";

export default function AddDepartment() {
  const [form, setForm] = useState({
    departmentId: "",
    name: "",
    manager_id: "",
    location: "",
    budget: "",
  });

  const [employees, setEmployees] = useState([]);
  const [loadingEmps, setLoadingEmps] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch employees on mount
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await employeeAPI.getAll();
        setEmployees(res.data);
      } catch (err) {
        console.error("Error fetching employees:", err);
        setError("Failed to load employees");
      } finally {
        setLoadingEmps(false);
      }
    };

    fetchEmployees();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!form.departmentId.trim()) newErrors.departmentId = "Department ID is required";
    if (!form.name.trim()) newErrors.name = "Department name is required";
    if (!form.manager_id.trim()) newErrors.manager_id = "Manager is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (!form.budget || form.budget <= 0) newErrors.budget = "Valid budget is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      await departmentAPI.create({
        ...form,
        budget: Number(form.budget),
      });
      navigate("/departments");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding department");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  if (loadingEmps) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(180deg, #f8f9ff 0%, #e8eaf6 100%)",
        py: 5,
      }}
    >
      <Container maxWidth="lg">
        <Fade in>
          <Paper
            elevation={4}
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 4,
              background: "white",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 5 }}>
              <Typography
                variant="h3"
                fontWeight="bold"
                sx={{
                  background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 2,
                }}
              >
                Add New Department
              </Typography>
              <Typography variant="body1" color="text.secondary" fontSize={16}>
                Fill in the department details below
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 4 }} onClose={() => setError("")}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Department ID"
                    required
                    value={form.departmentId}
                    onChange={handleChange("departmentId")}
                    error={!!errors.departmentId}
                    helperText={errors.departmentId}
                    placeholder="e.g., D001"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AccountBalance sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Department Name"
                    required
                    value={form.name}
                    onChange={handleChange("name")}
                    error={!!errors.name}
                    helperText={errors.name}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AccountBalance sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    select
                    fullWidth
                    label="Manager"
                    required
                    value={form.manager_id}
                    onChange={handleChange("manager_id")}
                    error={!!errors.manager_id}
                    helperText={errors.manager_id || "Select the department manager"}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  >
                    {employees.length === 0 ? (
                      <MenuItem disabled>No employees available</MenuItem>
                    ) : (
                      employees.map((emp) => (
                        <MenuItem key={emp._id} value={emp.employeeId}>
                          {emp.name} ({emp.employeeId}) - {emp.position}
                        </MenuItem>
                      ))
                    )}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Location"
                    required
                    value={form.location}
                    onChange={handleChange("location")}
                    error={!!errors.location}
                    helperText={errors.location}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOn sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Budget (MAD)"
                    type="number"
                    required
                    value={form.budget}
                    onChange={handleChange("budget")}
                    error={!!errors.budget}
                    helperText={errors.budget}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AttachMoney sx={{ color: "#10b981" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  />
                </Grid>
              </Grid>

              <Box sx={{ display: "flex", gap: 3, mt: 5 }}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  startIcon={<Save />}
                  sx={{
                    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                    textTransform: "none",
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    borderRadius: 2,
                    boxShadow: 4,
                    "&:hover": {
                      boxShadow: 6,
                      transform: "translateY(-2px)",
                      transition: "all 0.2s",
                    },
                  }}
                >
                  {loading ? "Saving Department..." : "Add Department"}
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/departments")}
                  startIcon={<Cancel />}
                  sx={{
                    textTransform: "none",
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    borderRadius: 2,
                    borderWidth: 2,
                    borderColor: "#667eea",
                    color: "#667eea",
                    "&:hover": {
                      borderWidth: 2,
                      borderColor: "#764ba2",
                      bgcolor: "#f8f9ff",
                    },
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
}