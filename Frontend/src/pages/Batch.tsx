import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Groups } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout/Layout";

const Batch: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { type } = useParams<{ type?: string }>();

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

  const batches = [
    {
      id: "jee",
      title: "JEE Main & Advanced Batch",
      description: "Intensive preparation for JEE with expert faculty.",
    },
    {
      id: "neet",
      title: "NEET Batch",
      description: "Comprehensive coaching for NEET aspirants.",
    },
    {
      id: "class-11-12",
      title: "Class 11th & 12th Batch",
      description: "Structured learning for board exams.",
    },
    {
      id: "foundation",
      title: "Foundation Batch",
      description: "Build a strong base for future exams.",
    },
    {
      id: "crash",
      title: "Crash Course Batch",
      description: "Fast-paced revision for final preparation.",
    },
  ];

  const filteredBatches = type
    ? batches.filter((batch) => batch.id === type)
    : batches;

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
            <Typography
              variant="h2"
              sx={{
                fontWeight: "bold",
                color: theme.palette.text.primary,
                mb: 4,
                textAlign: "center",
                fontSize: { xs: "2rem", md: "3rem" },
              }}
            >
              Our Batches
            </Typography>
            <Grid container spacing={4}>
              {filteredBatches.map((batch) => (
                <Grid item xs={12} sm={6} md={4} key={batch.id}>
                  <motion.div variants={itemVariants}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        backgroundColor: theme.palette.background.paper,
                        border: `2px solid ${theme.palette.primary.main}`,
                        textAlign: "center",
                        "&:hover": {
                          transform: "scale(1.02)",
                          transition: "transform 0.3s ease",
                        },
                      }}
                    >
                      <Groups
                        sx={{
                          fontSize: 40,
                          color: theme.palette.primary.main,
                          mb: 2,
                        }}
                      />
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: "bold", mb: 2 }}
                      >
                        {batch.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary, mb: 3 }}
                      >
                        {batch.description}
                      </Typography>
                      <Button
                        variant="contained"
                        sx={{ borderRadius: 2 }}
                        component={RouterLink}
                        to={`/batch/${batch.id}`}
                      >
                        Join Now
                      </Button>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>
    </Layout>
  );
};

export default Batch;
