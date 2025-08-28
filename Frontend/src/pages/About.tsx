import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { School, Groups, EmojiEvents } from "@mui/icons-material";
import { motion } from "framer-motion";
import Layout from "../components/Layout/Layout";

const About: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Layout>
      <Box
        sx={{
          backgroundColor: theme.palette.background.default,
          py: { xs: 6, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Grid container spacing={4} alignItems="center">
              {/* Left Side - Image/Illustration */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Box
                    component="img"
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23f0f9ff'/%3E%3Cg fill='%23E9A940'%3E%3Ccircle cx='150' cy='120' r='40'/%3E%3Crect x='120' y='160' width='60' height='80' rx='10'/%3E%3Cpath d='M120 240 L180 240 L200 280 L100 280 Z'/%3E%3C/g%3E%3Cg fill='%23666'%3E%3Crect x='250' y='100' width='280' height='20' rx='10'/%3E%3Crect x='250' y='140' width='200' height='15' rx='7'/%3E%3Crect x='250' y='170' width='250' height='15' rx='7'/%3E%3Crect x='250' y='200' width='180' height='15' rx='7'/%3E%3C/g%3E%3Cg fill='%23E9A940'%3E%3Crect x='450' y='250' width='120' height='40' rx='20'/%3E%3Ctext x='510' y='275' text-anchor='middle' font-family='Arial' font-size='14' fill='white'%3EStudy%3C/text%3E%3C/g%3E%3Cg fill='%23f39c12'%3E%3Cpath d='M50 50 L100 50 L75 90 Z'/%3E%3Ctext x='75' y='75' text-anchor='middle' font-family='Arial' font-size='12' fill='white'%3E📚%3C/text%3E%3C/g%3E%3Cg fill='%234a90e2'%3E%3Ccircle cx='500' cy='80' r='25'/%3E%3Ctext x='500' y='88' text-anchor='middle' font-family='Arial' font-size='16' fill='white'%3EA+%3C/text%3E%3C/g%3E%3Cg fill='%23e74c3c'%3E%3Crect x='350' y='320' width='80' height='60' rx='10'/%3E%3Ctext x='390' y='355' text-anchor='middle' font-family='Arial' font-size='12' fill='white'%3EBooks%3C/text%3E%3C/g%3E%3C/svg%3E"
                    alt="About Sadhana Coaching Center"
                    sx={{
                      width: "100%",
                      height: { xs: 300, md: 400 },
                      objectFit: "cover",
                      borderRadius: 4,
                      border: `3px solid ${theme.palette.primary.main}`,
                    }}
                  />
                </motion.div>
              </Grid>

              {/* Right Side - Content */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: "bold",
                      color: theme.palette.text.primary,
                      mb: 2,
                      fontSize: { xs: "2rem", md: "3rem" },
                    }}
                  >
                    About Sadhana Coaching
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: theme.palette.text.secondary,
                      mb: 3,
                      lineHeight: 1.6,
                      fontSize: { xs: "1rem", md: "1.1rem" },
                    }}
                  >
                    Founded in 2010, Sadhana Coaching Center has been a beacon
                    of academic excellence, guiding over 5,000 students toward
                    success in competitive exams like JEE, NEET, and more. Our
                    mission is to provide quality education through expert
                    faculty, personalized mentoring, and innovative teaching
                    methodologies. We are committed to shaping future leaders
                    with a blend of knowledge, discipline, and determination.
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Groups sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="body2" fontWeight="bold">
                          5000+ Students
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <EmojiEvents
                          sx={{ color: theme.palette.primary.main }}
                        />
                        <Typography variant="body2" fontWeight="bold">
                          99% Success Rate
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>
    </Layout>
  );
};

export default About;
