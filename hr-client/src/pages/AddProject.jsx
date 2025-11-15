import { useState, useEffect } from "react";
import { projectAPI, departmentAPI, employeeAPI } from "../services/api";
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
  IconButton,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  Work,
  AccountBalance,
  AttachMoney,
  CalendarMonth,
  Save,
  Cancel,
  Add,
  Remove,
  Person,
} from "@mui/icons-material";

export default function AddProject() {
  const [form, setForm] = useState({
    projectId: "",
    name: "",
    description: "",
    start_date: new Date().toISOString().split("T")[0],
    end_date: "",
    budget: "",
    department_id: "",
    team: [{ employee_id: "", role: "" }],
  });

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch departments and employees on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [deptsRes, empsRes] = await Promise.all([
          departmentAPI.getAll(),
          employeeAPI.getAll(),
        ]);
        setDepartments(deptsRes.data);
        setEmployees(empsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load departments or employees");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!form.projectId.trim()) newErrors.projectId = "Project ID is required";
    if (!form.name.trim()) newErrors.name = "Project name is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.start_date) newErrors.start_date = "Start date is required";
    if (!form.end_date) newErrors.end_date = "End date is required";
    if (new Date(form.start_date) >= new Date(form.end_date)) {
      newErrors.end_date = "End date must be after start date";
    }
    if (!form.budget || form.budget <= 0) newErrors.budget = "Valid budget is required";
    if (!form.department_id.trim()) newErrors.department_id = "Department is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);
    setError("");

    try {
      await projectAPI.create({
        ...form,
        budget: Number(form.budget),
        team: form.team.filter((m) => m.employee_id && m.role),
      });
      navigate("/projects");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding project");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleTeamChange = (index, field, value) => {
    const newTeam = [...form.team];
    newTeam[index][field] = value;
    setForm({ ...form, team: newTeam });
  };

  const addTeamMember = () => {
    setForm({ ...form, team: [...form.team, { employee_id: "", role: "" }] });
  };

  const removeTeamMember = (index) => {
    const newTeam = form.team.filter((_, i) => i !== index);
    setForm({ ...form, team: newTeam });
  };

  if (loading) {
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
                Add New Project
              </Typography>
              <Typography variant="body1" color="text.secondary" fontSize={16}>
                Fill in the project details below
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
                    label="Project ID"
                    required
                    value={form.projectId}
                    onChange={handleChange("projectId")}
                    error={!!errors.projectId}
                    helperText={errors.projectId}
                    placeholder="e.g., P001"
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
                    fullWidth
                    label="Project Name"
                    required
                    value={form.name}
                    onChange={handleChange("name")}
                    error={!!errors.name}
                    helperText={errors.name}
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

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    required
                    multiline
                    rows={3}
                    value={form.description}
                    onChange={handleChange("description")}
                    error={!!errors.description}
                    helperText={errors.description}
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
                    label="Start Date"
                    type="date"
                    required
                    value={form.start_date}
                    onChange={handleChange("start_date")}
                    error={!!errors.start_date}
                    helperText={errors.start_date}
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

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="End Date"
                    type="date"
                    required
                    value={form.end_date}
                    onChange={handleChange("end_date")}
                    error={!!errors.end_date}
                    helperText={errors.end_date}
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

                <Grid item xs={12} md={6}>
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

                <Grid item xs={12} md={6}>
                  <TextField
                    select
                    fullWidth
                    label="Department"
                    required
                    value={form.department_id}
                    onChange={handleChange("department_id")}
                    error={!!errors.department_id}
                    helperText={errors.department_id || "Select the project's department"}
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

                <Grid item xs={12}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                    Team Members
                  </Typography>
                  {form.team.map((member, index) => (
                    <Box key={index} sx={{ mb: 2, display: "flex", gap: 2, alignItems: "center" }}>
                      <TextField
                        select
                        fullWidth
                        label="Employee"
                        value={member.employee_id}
                        onChange={(e) => handleTeamChange(index, "employee_id", e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person sx={{ color: "#667eea" }} />
                            </InputAdornment>
                          ),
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
                      <TextField
                        fullWidth
                        label="Role in Project"
                        value={member.role}
                        onChange={(e) => handleTeamChange(index, "role", e.target.value)}
                        placeholder="e.g., Lead Developer"
                      />
                      <IconButton
                        onClick={() => removeTeamMember(index)}
                        disabled={form.team.length === 1}
                        color="error"
                      >
                        <Remove />
                      </IconButton>
                    </Box>
                  ))}
                  <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={addTeamMember}
                    sx={{
                      textTransform: "none",
                      borderColor: "#667eea",
                      color: "#667eea",
                      "&:hover": {
                        borderColor: "#764ba2",
                        bgcolor: "#f8f9ff",
                      },
                    }}
                  >
                    Add Team Member
                  </Button>
                </Grid>
              </Grid>

              <Box sx={{ display: "flex", gap: 3, mt: 5 }}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={submitting}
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
                  {submitting ? "Saving Project..." : "Add Project"}
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/projects")}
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