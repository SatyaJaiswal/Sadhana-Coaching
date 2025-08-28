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
import { School } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useParams, Link as RouterLink } from "react-router-dom";
import Layout from "../components/Layout/Layout";

const Course: React.FC = () => {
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

  const courses = [
    {
      id: "jee",
      title: "JEE Main & Advanced",
      description:
        "Comprehensive preparation for IIT JEE with expert guidance.",
    },
    {
      id: "neet",
      title: "NEET Preparation",
      description: "In-depth coaching for medical entrance exams.",
    },
    {
      id: "class-11-12",
      title: "Class 11th & 12th",
      description: "Structured curriculum for board exam success.",
    },
    {
      id: "foundation",
      title: "Foundation Course",
      description: "Strong foundation for young learners.",
    },
    {
      id: "crash",
      title: "Crash Course",
      description: "Intensive revision for quick preparation.",
    },
    {
      id: "test-series",
      title: "Test Series",
      description: "Practice with real exam-like tests.",
    },
  ];

  const filteredCourses = type
    ? courses.filter((course) => course.id === type)
    : courses;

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
              Our Courses
            </Typography>
            <Grid container spacing={4}>
              {filteredCourses.map((course) => (
                <Grid item xs={12} sm={6} md={4} key={course.id}>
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
                      <School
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
                        {course.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary, mb: 3 }}
                      >
                        {course.description}
                      </Typography>
                      <Button
                        variant="contained"
                        sx={{ borderRadius: 2 }}
                        component={RouterLink}
                        to={`/course/${course.id}`}
                      >
                        Explore Course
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

export default Course;
