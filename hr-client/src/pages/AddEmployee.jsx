import { useState, useEffect } from "react";
import { employeeAPI, departmentAPI } from "../services/api";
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
  Person,
  Email,
  Work,
  AttachMoney,
  Phone,
  CalendarMonth,
  Save,
  Cancel,
  AccountBalance,
} from "@mui/icons-material";

export default function AddEmployee() {
  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    position: "",
    salary: "",
    phone: "",
    hire_date: new Date().toISOString().split("T")[0],
    department_id: "",
    manager_id: "",
  });

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);
  const [loadingManagers, setLoadingManagers] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch departments on mount
  useEffect(() => {
    const fetchFormLookups = async () => {
      const [deptResult, employeeResult] = await Promise.allSettled([
        departmentAPI.getAll(),
        employeeAPI.getAll(),
      ]);

      const failedResources = [];

      if (deptResult.status === "fulfilled") {
        setDepartments(deptResult.value.data);
      } else {
        console.error("Error fetching departments:", deptResult.reason);
        failedResources.push("departments");
      }

      if (employeeResult.status === "fulfilled") {
        setEmployees(employeeResult.value.data);
      } else {
        console.error("Error fetching employees:", employeeResult.reason);
        failedResources.push("employees");
      }

      if (failedResources.length > 0) {
        setError(`Failed to load ${failedResources.join(" and ")} data`);
      }

      setLoadingDepts(false);
      setLoadingManagers(false);
    };

    fetchFormLookups();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!form.employeeId.trim()) newErrors.employeeId = "Employee ID is required";
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
    if (!form.position.trim()) newErrors.position = "Position is required";
    if (!form.salary || form.salary <= 0) newErrors.salary = "Valid salary is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.hire_date) newErrors.hire_date = "Hire date is required";
    if (!form.department_id) newErrors.department_id = "Department is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      await employeeAPI.create({
        ...form,
        salary: Number(form.salary),
        manager_id: form.manager_id || null,
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding employee");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "department_id" ? { manager_id: "" } : {}),
    }));
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  if (loadingDepts || loadingManagers) {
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

  const filteredManagers = form.department_id
    ? employees.filter((emp) => emp.department_id === form.department_id)
    : employees;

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
                Add New Employee
              </Typography>
              <Typography variant="body1" color="text.secondary" fontSize={16}>
                Fill in the employee details below to add them to the system
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 4 }} onClose={() => setError("")}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={4}>
                {/* Employee ID */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Employee ID"
                    required
                    value={form.employeeId}
                    onChange={handleChange("employeeId")}
                    error={!!errors.employeeId}
                    helperText={errors.employeeId}
                    placeholder="e.g., E001"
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
                  />
                </Grid>

                {/* Name */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    required
                    value={form.name}
                    onChange={handleChange("name")}
                    error={!!errors.name}
                    helperText={errors.name}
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
                  />
                </Grid>

                {/* Email & Phone */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange("email")}
                    error={!!errors.email}
                    helperText={errors.email}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: "#667eea" }} />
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
                    label="Phone Number"
                    required
                    value={form.phone}
                    onChange={handleChange("phone")}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone sx={{ color: "#667eea" }} />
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

                {/* Position & Department */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Position"
                    required
                    value={form.position}
                    onChange={handleChange("position")}
                    error={!!errors.position}
                    helperText={errors.position}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Work sx={{ color: "#667eea" }} />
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
                    label="Department"
                    required
                    value={form.department_id}
                    onChange={handleChange("department_id")}
                    error={!!errors.department_id}
                    helperText={errors.department_id || "Select the employee's department"}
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
                  >
                    {departments.length === 0 ? (
                      <MenuItem disabled>No departments available</MenuItem>
                    ) : (
                      departments.map((dept) => (
                        <MenuItem key={dept._id} value={dept.departmentId}>
                          {dept.name} ({dept.departmentId})
                        </MenuItem>
                      ))
                    )}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    select
                    fullWidth
                    label="Manager"
                    value={form.manager_id}
                    onChange={handleChange("manager_id")}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                    helperText={
                      filteredManagers.length === 0
                        ? form.department_id
                          ? "No employees available in this department yet"
                          : "Select a department to filter managers"
                        : "Choose the employee's manager (optional)"
                    }
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "&:hover fieldset": { borderColor: "#667eea" },
                        "&.Mui-focused fieldset": { borderColor: "#764ba2" },
                      },
                    }}
                  >
                    <MenuItem value="">No manager</MenuItem>
                    {filteredManagers.map((emp) => (
                      <MenuItem key={emp._id} value={emp.employeeId}>
                        {emp.name} ({emp.employeeId}) - {emp.position}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                {/* Salary & Hire Date */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Salary (MAD)"
                    type="number"
                    required
                    value={form.salary}
                    onChange={handleChange("salary")}
                    error={!!errors.salary}
                    helperText={errors.salary}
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

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Hire Date"
                    type="date"
                    required
                    value={form.hire_date}
                    onChange={handleChange("hire_date")}
                    error={!!errors.hire_date}
                    helperText={errors.hire_date}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarMonth sx={{ color: "#667eea" }} />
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

              {/* Action Buttons */}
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
                  {loading ? "Saving Employee..." : "Add Employee"}
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/")}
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
