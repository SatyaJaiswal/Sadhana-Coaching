import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Phone, Email, LocationOn } from "@mui/icons-material";
import { motion } from "framer-motion";
import Layout from "../components/Layout/Layout";

const Contact: React.FC = () => {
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
              {/* Left Side - Contact Info */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: "bold",
                      color: theme.palette.text.primary,
                      mb: 3,
                      fontSize: { xs: "2rem", md: "3rem" },
                    }}
                  >
                    Contact Us
                  </Typography>
                  {contactInfo.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <Box
                        key={index}
                        display="flex"
                        alignItems="center"
                        gap={2}
                        mb={2}
                      >
                        <IconComponent
                          sx={{
                            color: theme.palette.primary.main,
                            fontSize: 24,
                          }}
                        />
                        <Typography
                          variant="body1"
                          sx={{ color: theme.palette.text.secondary }}
                        >
                          {contact.text}
                        </Typography>
                      </Box>
                    );
                  })}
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

              {/* Right Side - Contact Form */}
              <Grid item xs={12} md={6}>
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: "bold",
                      color: theme.palette.text.primary,
                      mb: 3,
                      textAlign: { xs: "center", md: "left" },
                    }}
                  >
                    Get in Touch
                  </Typography>
                  <Box
                    component="form"
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <TextField label="Name" variant="outlined" fullWidth />
                    <TextField label="Email" variant="outlined" fullWidth />
                    <TextField
                      label="Message"
                      variant="outlined"
                      multiline
                      rows={4}
                      fullWidth
                    />
                    <Button
                      variant="contained"
                      size="large"
                      sx={{ borderRadius: 2, mt: 2 }}
                    >
                      Send Message
                    </Button>
                  </Box>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </Box>
    </Layout>
  );
};

export default Contact;
