import { useEffect, useState } from "react";
import { departmentAPI } from "../services/api";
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
  Alert,
  CircularProgress,
  Fade,
  Card,
  CardContent,
  Grid,
  Chip,
} from "@mui/material";
import {
  UploadFile,
  AccountBalance,
  LocationOn,
  AttachMoney,
  Person,
} from "@mui/icons-material";

export default function DepartmentsList() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchDepartments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await departmentAPI.getAll();
      setDepartments(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleImportXML = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setError("");
    setSuccess("");

    try {
      await departmentAPI.importXML(formData);
      setSuccess("Departments XML imported successfully!");
      fetchDepartments();
    } catch (err) {
      setError(err.response?.data?.message || "Error importing XML");
    }

    e.target.value = null;
  };

  const calculateStats = () => {
    const totalBudget = departments.reduce((sum, dept) => sum + dept.budget, 0);
    return { totalBudget };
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
                  Departments Directory
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  Manage all company departments
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<UploadFile />}
                onClick={() => document.getElementById("deptXmlInput").click()}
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
                Import Departments XML
              </Button>

              <input
                type="file"
                id="deptXmlInput"
                style={{ display: "none" }}
                accept=".xml"
                onChange={handleImportXML}
              />
            </Box>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={4}>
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
                      <AccountBalance sx={{ fontSize: 40, mr: 2 }} />
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {departments.length}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Total Departments
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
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
                          {stats.totalBudget.toLocaleString()} MAD
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Budget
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

            {/* Departments Table */}
            {departments.length === 0 ? (
              <Paper
                sx={{
                  p: 8,
                  textAlign: "center",
                  borderRadius: 3,
                  background: "white",
                }}
              >
                <AccountBalance sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  No departments found
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Import departments from XML to get started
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
                        Department ID
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Manager ID
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Location
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700, fontSize: 16, py: 2 }}>
                        Budget
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {departments.map((dept, index) => (
                      <TableRow
                        key={dept._id}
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
                            label={dept.departmentId}
                            size="medium"
                            sx={{
                              bgcolor: "#e8eaf6",
                              color: "#5e35b1",
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Typography fontWeight={600} fontSize={15}>
                            {dept.name}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Person fontSize="small" color="action" />
                            <Typography variant="body2">{dept.manager_id}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <LocationOn fontSize="small" color="action" />
                            <Typography variant="body2">{dept.location}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 2.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <AttachMoney fontSize="small" sx={{ color: "#10b981" }} />
                            <Typography fontWeight={600} sx={{ color: "#10b981" }}>
                              {dept.budget.toLocaleString()} MAD
                            </Typography>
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