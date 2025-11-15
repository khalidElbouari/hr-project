import { useEffect, useState } from "react";
import { employeeAPI } from "../services/api";
import {
  Container,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Box,
  Chip,
  Alert,
  CircularProgress,
  Fade,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import {
  UploadFile,
  Email,
  Phone,
  CalendarMonth,
  AttachMoney,
  People,
  TrendingUp,
  AccountBalance,
} from "@mui/icons-material";

export default function EmployeesList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchEmployees = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await employeeAPI.getAll();
      setEmployees(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleImportXML = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setError("");
    setSuccess("");

    try {
      await employeeAPI.importXML(formData);
      setSuccess("Employees XML imported successfully!");
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Error importing XML");
    }

    e.target.value = null;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const calculateStats = () => {
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const avgSalary = employees.length > 0 ? totalSalary / employees.length : 0;
    const positions = [...new Set(employees.map((emp) => emp.position))].length;
    const departments = [...new Set(employees.map((emp) => emp.department_id))].length;

    return { totalSalary, avgSalary, positions, departments };
  };

  const stats = calculateStats();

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
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f8f9ff 0%, #e8eaf6 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="xl">
        <Fade in>
          <Box>
            {/* Header Section */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 4,
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  fontWeight="bold"
                  sx={{
                    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Employee Directory
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  Manage and view all employee information
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<UploadFile />}
                onClick={() => document.getElementById("xmlInput").click()}
                sx={{
                  background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                  textTransform: "none",
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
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
                Import Employees XML
              </Button>

              <input
                type="file"
                id="xmlInput"
                style={{ display: "none" }}
                accept=".xml"
                onChange={handleImportXML}
              />
            </Box>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card
                  sx={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    borderRadius: 3,
                    boxShadow: 4,
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <People sx={{ fontSize: 40, mr: 2 }} />
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {employees.length}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Total Employees
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    boxShadow: 2,
                    border: "1px solid #e8eaf6",
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <AttachMoney sx={{ fontSize: 40, mr: 2, color: "#10b981" }} />
                      <Box>
                        <Typography variant="h5" fontWeight="bold">
                          {stats.avgSalary.toLocaleString(undefined, {
                            maximumFractionDigits: 0,
                          })}{" "}
                          MAD
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Average Salary
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    boxShadow: 2,
                    border: "1px solid #e8eaf6",
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <TrendingUp sx={{ fontSize: 40, mr: 2, color: "#f59e0b" }} />
                      <Box>
                        <Typography variant="h5" fontWeight="bold">
                          {stats.totalSalary.toLocaleString()} MAD
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Payroll
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    boxShadow: 2,
                    border: "1px solid #e8eaf6",
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <AccountBalance sx={{ fontSize: 40, mr: 2, color: "#3b82f6" }} />
                      <Box>
                        <Typography variant="h5" fontWeight="bold">
                          {stats.departments}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Departments
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess("")}>
                {success}
              </Alert>
            )}

            {/* Employee Table */}
            {employees.length === 0 ? (
              <Paper
                sx={{
                  p: 8,
                  textAlign: "center",
                  borderRadius: 3,
                  background: "white",
                }}
              >
                <People sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  No employees found
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Add your first employee or import from XML to get started
                </Typography>
              </Paper>
            ) : (
              <TableContainer
                component={Paper}
                elevation={3}
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow
                      sx={{
                        background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                      }}
                    >
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Employee ID
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Email
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Position
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Department
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Phone
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Salary
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Hire Date
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {employees.map((emp, index) => (
                      <TableRow
                        key={emp._id}
                        hover
                        sx={{
                          bgcolor: index % 2 === 0 ? "white" : "#f8f9ff",
                          "&:hover": {
                            bgcolor: "#e8eaf6 !important",
                            cursor: "pointer",
                          },
                        }}
                      >
                        <TableCell sx={{ py: 2.5 }}>
                          <Chip
                            label={emp.employeeId}
                            size="small"
                            sx={{
                              bgcolor: "#e8eaf6",
                              color: "#5e35b1",
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Typography fontWeight={600} fontSize={15}>
                            {emp.name}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Email fontSize="small" color="action" />
                            <Typography variant="body2">{emp.email}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Chip
                            label={emp.position}
                            size="medium"
                            sx={{
                              bgcolor: "#e8eaf6",
                              color: "#5e35b1",
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Chip
                            label={emp.department_id}
                            size="small"
                            sx={{
                              bgcolor: "#f0fdf4",
                              color: "#10b981",
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Phone fontSize="small" color="action" />
                            <Typography variant="body2">{emp.phone}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <AttachMoney fontSize="small" sx={{ color: "#10b981" }} />
                            <Typography fontWeight={600} sx={{ color: "#10b981" }}>
                              {emp.salary.toLocaleString()} MAD
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <CalendarMonth fontSize="small" color="action" />
                            <Typography variant="body2">{formatDate(emp.hire_date)}</Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}