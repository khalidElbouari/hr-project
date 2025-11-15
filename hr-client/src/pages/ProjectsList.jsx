import { useEffect, useState } from "react";
import { projectAPI } from "../services/api";
import {
  Container,
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
  Fade,
  Card,
  CardContent,
  Grid,
  Chip,
  Paper,
} from "@mui/material";
import {
  UploadFile,
  Work,
  AttachMoney,
  CalendarMonth,
  People,
  AccountBalance,
} from "@mui/icons-material";

export default function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await projectAPI.getAll();
      setProjects(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleImportXML = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setError("");
    setSuccess("");

    try {
      await projectAPI.importXML(formData);
      setSuccess("Projects XML imported successfully!");
      fetchProjects();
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
    const totalBudget = projects.reduce((sum, proj) => sum + proj.budget, 0);
    const activeProjects = projects.filter(
      (p) => new Date(p.end_date) > new Date()
    ).length;
    return { totalBudget, activeProjects };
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
                  Projects Portfolio
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  Track and manage all company projects
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<UploadFile />}
                onClick={() => document.getElementById("projXmlInput").click()}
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
                Import Projects XML
              </Button>

              <input
                type="file"
                id="projXmlInput"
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
                      <Work sx={{ fontSize: 40, mr: 2 }} />
                      <Box>
                        <Typography variant="h4" fontWeight="bold">
                          {projects.length}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Total Projects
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
                      <Work sx={{ fontSize: 40, mr: 2, color: "#3b82f6" }} />
                      <Box>
                        <Typography variant="h5" fontWeight="bold">
                          {stats.activeProjects}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Active Projects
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

            {/* Projects Grid */}
            {projects.length === 0 ? (
              <Paper
                sx={{
                  p: 8,
                  textAlign: "center",
                  borderRadius: 3,
                  background: "white",
                }}
              >
                <Work sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  No projects found
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Import projects from XML to get started
                </Typography>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {projects.map((project) => (
                  <Grid item xs={12} md={6} lg={4} key={project._id}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        boxShadow: 2,
                        border: "1px solid #e8eaf6",
                        transition: "all 0.3s",
                        "&:hover": {
                          boxShadow: 6,
                          transform: "translateY(-4px)",
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ mb: 2 }}>
                          <Chip
                            label={project.projectId}
                            size="small"
                            sx={{
                              bgcolor: "#e8eaf6",
                              color: "#5e35b1",
                              fontWeight: 600,
                              mb: 1,
                            }}
                          />
                          <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {project.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2, minHeight: 40 }}
                          >
                            {project.description}
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <AccountBalance fontSize="small" color="action" />
                            <Typography variant="body2">
                              Department: <strong>{project.department_id}</strong>
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <CalendarMonth fontSize="small" color="action" />
                            <Typography variant="body2">
                              {formatDate(project.start_date)} - {formatDate(project.end_date)}
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <AttachMoney fontSize="small" sx={{ color: "#10b981" }} />
                            <Typography variant="body2" fontWeight={600} sx={{ color: "#10b981" }}>
                              {project.budget.toLocaleString()} MAD
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <People fontSize="small" color="action" />
                            <Typography variant="body2">
                              Team: <strong>{project.team?.length || 0} members</strong>
                            </Typography>
                          </Box>
                        </Box>

                        {project.team && project.team.length > 0 && (
                          <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid #e8eaf6" }}>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}>
                              TEAM MEMBERS
                            </Typography>
                            <Box sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
                              {project.team.map((member, idx) => (
                                <Typography key={idx} variant="body2" fontSize={13}>
                                  • {member.employee_id} - {member.role}
                                </Typography>
                              ))}
                            </Box>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}