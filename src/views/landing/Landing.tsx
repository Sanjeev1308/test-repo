import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Avatar,
  Paper,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import DevicesIcon from "@mui/icons-material/Devices";

const features = [
  {
    icon: <SpeedIcon sx={{ fontSize: 40 }} />,
    title: "Lightning Performance",
    description:
      "Experience ultra-fast response times and seamless multitasking powered by advanced AI optimization.",
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40 }} />,
    title: "Enterprise Security",
    description:
      "Your data stays protected with end-to-end encryption and secure cloud infrastructure.",
  },
  {
    icon: <DevicesIcon sx={{ fontSize: 40 }} />,
    title: "Cross-Platform Access",
    description:
      "Stay connected across desktop, tablet, and mobile devices anytime, anywhere.",
  },
];

export default function Landing() {
  return (
    <Box sx={{ bgcolor: "#f8fafc", overflowX: "hidden" }}>
      {/* Header */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ py: 1 }}>
            <Typography
              variant="h5"
              sx={{
                flexGrow: 1,
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: 1,
              }}
            >
              Estokkyam
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button color="inherit" sx={{ color: "#334155" }}>
                Features
              </Button>

              <Button color="inherit" sx={{ color: "#334155" }}>
                Pricing
              </Button>

              <Button
                variant="contained"
                sx={{
                  borderRadius: "30px",
                  px: 3,
                  bgcolor: "#2563eb",
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": {
                    bgcolor: "#1d4ed8",
                  },
                }}
              >
                Get Started
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="lg">
        <Grid
          container
          spacing={6}
          alignItems="center"
          sx={{ minHeight: "90vh", py: 8 }}
        >
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="overline"
              sx={{
                color: "#2563eb",
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              NEXT GENERATION PRODUCTIVITY
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "#0f172a",
                mt: 2,
                lineHeight: 1.1,
                fontSize: {
                  xs: "2.5rem",
                  md: "4rem",
                },
              }}
            >
              Work Smarter With Intelligent Automation
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: "#475569",
                mt: 3,
                lineHeight: 1.8,
                fontWeight: 400,
              }}
            >
              NovaSync helps teams streamline workflows, automate repetitive
              tasks, and collaborate efficiently using powerful AI-driven tools.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={3} mt={5}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#2563eb",
                  borderRadius: "14px",
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "1rem",
                  "&:hover": {
                    bgcolor: "#1d4ed8",
                  },
                }}
              >
                Start Free Trial
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderRadius: "14px",
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 700,
                  borderColor: "#cbd5e1",
                  color: "#0f172a",
                }}
              >
                Learn More
              </Button>
            </Stack>
          </Grid>

          {/* Right Image */}
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
              alt="Dashboard Preview"
              sx={{
                width: "100%",
                borderRadius: "24px",
                boxShadow: "0 20px 60px rgba(15, 23, 42, 0.15)",
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Box
        sx={{
          py: 12,
          bgcolor: "#ffffff",
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Powerful Features
            </Typography>

            <Typography
              variant="h6"
              sx={{
                mt: 2,
                color: "#64748b",
                maxWidth: "700px",
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              Everything you need to improve productivity, enhance security, and
              scale your business efficiently.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: "24px",
                    p: 2,
                    border: "1px solid #e2e8f0",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
                    },
                  }}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: "#eff6ff",
                        color: "#2563eb",
                        width: 70,
                        height: 70,
                        mb: 3,
                      }}
                    >
                      {feature.icon}
                    </Avatar>

                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 2,
                        color: "#0f172a",
                      }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: "#64748b",
                        lineHeight: 1.8,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            mt: 10,
            mb: 10,
            borderRadius: "32px",
            bgcolor: "#2563eb",
            color: "white",
            p: { xs: 5, md: 8 },
            textAlign: "center",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mb: 3,
            }}
          >
            Ready to Transform Your Workflow?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              maxWidth: "700px",
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            Join thousands of professionals already using NovaSync to increase
            productivity and simplify collaboration.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              mt: 5,
              bgcolor: "#ffffff",
              color: "#2563eb",
              borderRadius: "14px",
              px: 5,
              py: 1.5,
              textTransform: "none",
              fontWeight: 700,
              fontSize: "1rem",
              "&:hover": {
                bgcolor: "#f1f5f9",
              },
            }}
          >
            Get Started Today
          </Button>
        </Paper>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          bgcolor: "#0f172a",
          color: "#cbd5e1",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#ffffff",
                  mb: 2,
                }}
              >
                Estokkyam
              </Typography>

              <Typography sx={{ lineHeight: 1.8 }}>
                Intelligent workflow automation platform designed for modern
                businesses and teams.
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography
                variant="h6"
                sx={{
                  color: "#ffffff",
                  mb: 2,
                  fontWeight: 700,
                }}
              >
                Contact Information
              </Typography>

              <Typography>Email: support@novasync.com</Typography>
              <Typography sx={{ mt: 1 }}>Phone: +1 (800) 123-4567</Typography>
              <Typography sx={{ mt: 1 }}>
                © 2026 NovaSync Inc. All rights reserved.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
