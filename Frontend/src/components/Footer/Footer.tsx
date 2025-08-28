// src/components/Footer/Footer.tsx
import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Link,
  Divider,
  useTheme,
} from "@mui/material";
import {
  Phone,
  Email,
  LocationOn,
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  School,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";

const Footer: React.FC = () => {
  const theme = useTheme();

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Courses", path: "/course" },
    { label: "Batches", path: "/batch" },
    { label: "Results", path: "/results" },
    { label: "Admissions", path: "/admissions" },
    { label: "Contact Us", path: "/contact" },
  ];

  const courseLinks = [
    { label: "JEE Main & Advanced", path: "/course/jee" },
    { label: "NEET Preparation", path: "/course/neet" },
    { label: "Class 11th & 12th", path: "/course/class-11-12" },
    { label: "Foundation Course", path: "/course/foundation" },
    { label: "Crash Course", path: "/course/crash" },
    { label: "Test Series", path: "/course/test-series" },
  ];

  const socialLinks = [
    { icon: Facebook, color: "#1877f2", url: "https://facebook.com" },
    { icon: Twitter, color: "#1da1f2", url: "https://twitter.com" },
    { icon: Instagram, color: "#e4405f", url: "https://instagram.com" },
    { icon: YouTube, color: "#ff0000", url: "https://youtube.com" },
  ];

  const contactInfo = [
    {
      icon: LocationOn,
      text: "123 Education Street, Varanasi, Uttar Pradesh, 221001",
    },
    {
      icon: Phone,
      text: "+91 9876543210",
    },
    {
      icon: Email,
      text: "info@sadhanacoaching.com",
    },
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.paper,
        borderTop: `3px solid ${theme.palette.primary.main}`,
        pt: 6,
        pb: 3,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Grid container spacing={4}>
            {/* Company Info */}
            <Grid item xs={12} md={3}>
              <motion.div variants={itemVariants}>
                <Box display="flex" alignItems="center" gap={2} mb={3}>
                  <School
                    sx={{
                      color: theme.palette.primary.main,
                      fontSize: 35,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      color: theme.palette.text.primary,
                    }}
                  >
                    SADHANA COACHING
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    lineHeight: 1.8,
                    mb: 3,
                  }}
                >
                  Leading coaching institute dedicated to providing quality
                  education and comprehensive preparation for competitive exams
                  with expert faculty and proven track record.
                </Typography>

                {/* Social Media */}
                <Box display="flex" gap={1}>
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <IconButton
                          component="a"
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: social.color,
                            backgroundColor: `${social.color}20`,
                            "&:hover": {
                              backgroundColor: `${social.color}30`,
                              boxShadow: `0 4px 12px ${social.color}40`,
                            },
                          }}
                        >
                          <IconComponent />
                        </IconButton>
                      </motion.div>
                    );
                  })}
                </Box>
              </motion.div>
            </Grid>

            {/* Quick Links */}
            <Grid item xs={12} sm={6} md={2}>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: theme.palette.text.primary,
                    mb: 3,
                  }}
                >
                  Quick Links
                </Typography>
                <Box display="flex" flexDirection="column" gap={1}>
                  {quickLinks.map((link) => (
                    <Link
                      key={link.label}
                      component={RouterLink}
                      to={link.path}
                      sx={{
                        color: theme.palette.text.secondary,
                        textDecoration: "none",
                        py: 0.5,
                        fontSize: "0.95rem",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          color: theme.palette.primary.main,
                          transform: "translateX(5px)",
                        },
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            {/* Our Courses */}
            <Grid item xs={12} sm={6} md={3}>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: theme.palette.text.primary,
                    mb: 3,
                  }}
                >
                  Our Courses
                </Typography>
                <Box display="flex" flexDirection="column" gap={1}>
                  {courseLinks.map((link) => (
                    <Link
                      key={link.label}
                      component={RouterLink}
                      to={link.path}
                      sx={{
                        color: theme.palette.text.secondary,
                        textDecoration: "none",
                        py: 0.5,
                        fontSize: "0.95rem",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          color: theme.palette.primary.main,
                          transform: "translateX(5px)",
                        },
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            {/* Contact Info */}
            <Grid item xs={12} md={4}>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: theme.palette.text.primary,
                    mb: 3,
                  }}
                >
                  Contact Info
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  {contactInfo.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <Box
                        key={index}
                        display="flex"
                        alignItems="flex-start"
                        gap={2}
                      >
                        <IconComponent
                          sx={{
                            color: theme.palette.primary.main,
                            mt: 0.5,
                            fontSize: 20,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            lineHeight: 1.6,
                            flex: 1,
                          }}
                        >
                          {contact.text}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>

                {/* Additional Contact Info */}
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    backgroundColor: theme.palette.primary.main + "10",
                    borderRadius: 2,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    color="primary"
                    fontWeight="bold"
                    mb={1}
                  >
                    Office Hours
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Monday - Saturday: 8:00 AM - 8:00 PM
                    <br />
                    Sunday: 9:00 AM - 6:00 PM
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          </Grid>

          <Divider
            sx={{ my: 4, borderColor: theme.palette.primary.main + "30" }}
          />

          {/* Copyright & Bottom Section */}
          <motion.div variants={itemVariants}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  © 2024 Sadhana Coaching Center. All rights reserved.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box
                  display="flex"
                  gap={2}
                  justifyContent={{ xs: "center", md: "flex-end" }}
                  flexWrap="wrap"
                >
                  <Link
                    href="#"
                    sx={{
                      color: theme.palette.text.secondary,
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      "&:hover": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="#"
                    sx={{
                      color: theme.palette.text.secondary,
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      "&:hover": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    Terms of Service
                  </Link>
                  <Link
                    href="#"
                    sx={{
                      color: theme.palette.text.secondary,
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      "&:hover": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    Disclaimer
                  </Link>
                </Box>
              </Grid>
            </Grid>
          </motion.div>

          {/* Bottom Brand Message */}
          <motion.div variants={itemVariants}>
            <Box textAlign="center" pt={3}>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 500,
                  fontSize: "0.9rem",
                }}
              >
                "Shaping Future Leaders Through Quality Education" 🎓
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
