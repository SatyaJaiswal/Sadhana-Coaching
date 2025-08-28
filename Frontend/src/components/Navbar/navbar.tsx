// src/components/Navbar/Navbar.tsx
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Menu,
  MenuItem,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { ExpandMore, School, Menu as MenuIcon } from "@mui/icons-material";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const [batchAnchor, setBatchAnchor] = useState<null | HTMLElement>(null);
  const [courseAnchor, setCourseAnchor] = useState<null | HTMLElement>(null);
  const [mobileMenu, setMobileMenu] = useState<null | HTMLElement>(null);
  const [mobileBatchOpen, setMobileBatchOpen] = useState(false);
  const [mobileCourseOpen, setMobileCourseOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const navigate = useNavigate();

  const handleBatchClick = (event: React.MouseEvent<HTMLElement>) => {
    setBatchAnchor(event.currentTarget);
  };

  const handleCourseClick = (event: React.MouseEvent<HTMLElement>) => {
    setCourseAnchor(event.currentTarget);
  };

  const handleMobileMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenu(event.currentTarget);
  };

  const handleClose = () => {
    setBatchAnchor(null);
    setCourseAnchor(null);
    setMobileMenu(null);
    setMobileBatchOpen(false);
    setMobileCourseOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    handleClose();
  };

  const handleMobileBatchToggle = () => {
    setMobileBatchOpen(!mobileBatchOpen);
    setMobileCourseOpen(false); // Close course dropdown when batch is opened
  };

  const handleMobileCourseToggle = () => {
    setMobileCourseOpen(!mobileCourseOpen);
    setMobileBatchOpen(false); // Close batch dropdown when course is opened
  };

  const batchItems = [
    { label: "Morning Batch", path: "/batch/morning" },
    { label: "Evening Batch", path: "/batch/evening" },
    { label: "Weekend Batch", path: "/batch/weekend" },
    { label: "Online Batch", path: "/batch/online" },
  ];

  const courseItems = [
    { label: "JEE Main & Advanced", path: "/course/jee" },
    { label: "NEET", path: "/course/neet" },
    { label: "Class 11th & 12th", path: "/course/class-11-12" },
    { label: "Foundation Course", path: "/course/foundation" },
  ];

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/contact" },
  ];

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: "space-between", py: { xs: 1, md: 1.5 } }}>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: isMobile ? 0.4 : 0.6 }}
          >
            <Box
              display="flex"
              alignItems="center"
              gap={{ xs: 1, md: 2 }}
              component={Link}
              to="/"
              sx={{ textDecoration: "none" }}
            >
              <School
                sx={{
                  color: theme.palette.primary.main,
                  fontSize: { xs: 28, sm: 30, md: 35 },
                }}
              />
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontWeight: "bold",
                  color: theme.palette.text.primary,
                  letterSpacing: "0.5px",
                  fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
                }}
              >
                SADHANA COACHING
              </Typography>
            </Box>
          </motion.div>

          {/* Desktop Navigation */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box display="flex" alignItems="center" gap={{ xs: 0.5, md: 1 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.label}
                    component={Link}
                    to={item.path}
                    sx={{
                      color: theme.palette.text.primary,
                      fontWeight: 600,
                      px: { xs: 1, md: 2 },
                      py: 1,
                      borderRadius: 0,
                      "&:hover": {
                        backgroundColor: `${theme.palette.primary.main}20`,
                        color: theme.palette.primary.main,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
                {/* Batch Dropdown */}
                <Button
                  onClick={handleBatchClick}
                  endIcon={<ExpandMore />}
                  sx={{
                    color: theme.palette.text.primary,
                    fontWeight: 600,
                    px: { xs: 1, md: 2 },
                    py: 1,
                    borderRadius: 0,
                    "&:hover": {
                      backgroundColor: `${theme.palette.primary.main}20`,
                      color: theme.palette.primary.main,
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Batch
                </Button>
                {/* Course Dropdown */}
                <Button
                  onClick={handleCourseClick}
                  endIcon={<ExpandMore />}
                  sx={{
                    color: theme.palette.text.primary,
                    fontWeight: 600,
                    px: { xs: 1, md: 2 },
                    py: 1,
                    borderRadius: 0,
                    "&:hover": {
                      backgroundColor: `${theme.palette.primary.main}20`,
                      color: theme.palette.primary.main,
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Course
                </Button>
              </Box>
            </motion.div>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              onClick={handleMobileMenuClick}
              sx={{ color: theme.palette.primary.main }}
            >
              <MenuIcon sx={{ fontSize: { xs: 28, sm: 30 } }} />
            </IconButton>
          )}

          {/* Desktop Dropdown Menus */}
          <Menu
            anchorEl={batchAnchor}
            open={Boolean(batchAnchor)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: isMobile ? 180 : isTablet ? 200 : 220,
                borderRadius: 0,
              },
            }}
          >
            {batchItems.map((item) => (
              <MenuItem
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>
          <Menu
            anchorEl={courseAnchor}
            open={Boolean(courseAnchor)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: isMobile ? 180 : isTablet ? 200 : 220,
                borderRadius: 0,
              },
            }}
          >
            {courseItems.map((item) => (
              <MenuItem
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>

          {/* Mobile Menu */}
          <Menu
            anchorEl={mobileMenu}
            open={Boolean(mobileMenu)}
            onClose={handleClose}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: isMobile ? 180 : 200,
                borderRadius: 0,
              },
            }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}
              >
                {item.label}
              </MenuItem>
            ))}
            
            {/* Mobile Batch Dropdown */}
            <MenuItem
              onClick={handleMobileBatchToggle}
              sx={{
                fontWeight: 600,
                color: theme.palette.primary.main,
                fontSize: { xs: "0.9rem", md: "1rem" },
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              Batches
              <ExpandMore 
                sx={{ 
                  transform: mobileBatchOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s'
                }} 
              />
            </MenuItem>
            {mobileBatchOpen && batchItems.map((item) => (
              <MenuItem
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                sx={{ 
                  pl: 4, 
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  backgroundColor: `${theme.palette.primary.main}10`
                }}
              >
                {item.label}
              </MenuItem>
            ))}
            
            {/* Mobile Course Dropdown */}
            <MenuItem
              onClick={handleMobileCourseToggle}
              sx={{
                fontWeight: 600,
                color: theme.palette.primary.main,
                fontSize: { xs: "0.9rem", md: "1rem" },
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              Courses
              <ExpandMore 
                sx={{ 
                  transform: mobileCourseOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s'
                }} 
              />
            </MenuItem>
            {mobileCourseOpen && courseItems.map((item) => (
              <MenuItem
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                sx={{ 
                  pl: 4, 
                  fontSize: { xs: "0.9rem", md: "1rem" },
                  backgroundColor: `${theme.palette.primary.main}10`
                }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;