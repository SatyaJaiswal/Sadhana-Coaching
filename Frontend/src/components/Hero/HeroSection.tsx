// src/components/Hero/HeroSection.tsx
import React from 'react';
import { 
  Container, 
  Box, 
  Grid, 
  Typography, 
  Button,
  Paper,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { 
  MenuBook, 
  Groups,
  TrendingUp,
  EmojiEvents
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import NEW_IMAGE_URL from '../../assets/Hero.png'; // New high-quality image

const HeroSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate('/course');
  };

  const handleJoinBatchClick = () => {
    navigate('#');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <Box sx={{ 
      backgroundColor: theme.palette.background.default,
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      py: { xs: 4, sm: 6, md: 8 }
    }}>
      <Container maxWidth="lg">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <Grid 
            container 
            spacing={{ xs: 4, sm: 4, md: 4.5 }} // Increased spacing between columns
            alignItems={{ xs: 'center', md: 'flex-start' }}
            sx={{
              flexDirection: { xs: 'column', md: 'row' },
              minHeight: { md: '60vh' }
            }}
          >
            {/* Left Side - Welcome Content */}
            <Grid 
              item 
              xs={12}
              md={4} // Reduced from 5 to 4 to give more space to image
              order={{ xs: 1, md: 1 }}
            >
              <motion.div variants={contentVariants}>
                <Box textAlign={{ xs: 'center', sm: 'center', md: 'left' }}>
                  <motion.div variants={itemVariants}>
                    <Typography 
                      variant="h1" 
                      sx={{ 
                        fontWeight: 'bold',
                        color: theme.palette.text.primary,
                        mb: 2,
                        fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.8rem' },
                        lineHeight: 1.2
                      }}
                    >
                      WELCOME TO
                    </Typography>
                  </motion.div>
                  
                  <motion.div variants={itemVariants}>
                    <Typography 
                      variant="h2" 
                      sx={{ 
                        fontWeight: 800,
                        color: theme.palette.primary.main,
                        mb: 3,
                        fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.3rem' },
                        letterSpacing: '1px'
                      }}
                    >
                      SADHANA COACHING CENTER
                    </Typography>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Typography 
                      variant="h6"
                      sx={{ 
                        color: theme.palette.text.secondary,
                        mb: 4,
                        lineHeight: { xs: 1.6, md: 1.5 },
                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                        maxWidth: { xs: '100%', sm: '90%', md: '90%' },
                        mx: { xs: 'auto', md: 0 }
                      }}
                    >
                      Guiding students with quality education to achieve their dreams.  
                    </Typography>
                  </motion.div>

                  {/* Stats */}
                  <motion.div variants={itemVariants}>
                    <Grid container spacing={{ xs: 1, sm: 2 }} sx={{ mb: 4 }}>
                      <Grid item xs={4}>
                        <Box textAlign="center">
                          <Typography 
                            variant="h4" 
                            color="primary" 
                            fontWeight="bold" 
                            sx={{ fontSize: { xs: '1.3rem', sm: '1.8rem', md: '2.2rem' } }}
                          >
                            500+
                          </Typography>
                          <Typography 
                            variant="body2" 
                            color="textSecondary" 
                            sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } }}
                          >
                            Students
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={4}>
                        <Box textAlign="center">
                          <Typography 
                            variant="h4" 
                            color="primary" 
                            fontWeight="bold" 
                            sx={{ fontSize: { xs: '1.3rem', sm: '1.8rem', md: '2rem' } }}
                          >
                            15+
                          </Typography>
                          <Typography 
                            variant="body2" 
                            color="textSecondary" 
                            sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } }}
                          >
                            Years Experience
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={4}>
                        <Box textAlign="center">
                          <Typography 
                            variant="h4" 
                            color="primary" 
                            fontWeight="bold" 
                            sx={{ fontSize: { xs: '1.3rem', sm: '1.8rem', md: '2rem' } }}
                          >
                            99%
                          </Typography>
                          <Typography 
                            variant="body2" 
                            color="textSecondary" 
                            sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.9rem' } }}
                          >
                            Success Rate
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </motion.div>

                  {/* CTA Buttons */}
                  <motion.div variants={itemVariants}>
                    <Box 
                      display="flex" 
                      gap={{ xs: 1.5, sm: 2 }}
                      flexDirection={{ xs: 'column', sm: 'row' }}
                      alignItems="center"
                      justifyContent={{ xs: 'center', md: 'flex-start' }}
                    >
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="contained"
                          size={isMobile ? 'medium' : 'large'}
                          startIcon={<MenuBook />}
                          onClick={handleExploreClick}
                          sx={{ 
                            px: { xs: 2.5, sm: 3 },
                            py: { xs: 1, sm: 1.2 },
                            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                            fontWeight: 600,
                            borderRadius: 3,
                            width: { xs: '100%', sm: 'auto' },
                            maxWidth: { xs: '280px', sm: 'none' }
                          }}
                        >
                          Explore Courses
                        </Button>
                      </motion.div>

                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="outlined"
                          size={isMobile ? 'medium' : 'large'}
                          startIcon={<Groups />}
                          onClick={handleJoinBatchClick}
                          sx={{ 
                            px: { xs: 2.5, sm: 3 },
                            py: { xs: 1, sm: 1.2 },
                            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                            fontWeight: 600,
                            borderRadius: 3,
                            width: { xs: '100%', sm: 'auto' },
                            maxWidth: { xs: '280px', sm: 'none' }
                          }}
                        >
                          Join Batch
                        </Button>
                      </motion.div>
                    </Box>
                  </motion.div>

                  {/* Additional CTA */}
                  <motion.div variants={itemVariants}>
                    <Box 
                      display="flex"
                      alignItems="center"
                      gap={1}
                      mt={3}
                      justifyContent={{ xs: 'center', md: 'flex-start' }}
                      sx={{ 
                        color: theme.palette.text.secondary,
                        fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }
                      }}
                    >
                      <TrendingUp sx={{ 
                        color: theme.palette.primary.main, 
                        fontSize: { xs: 16, sm: 18, md: 20 } 
                      }} />
                      <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                        Join 500+ successful students this year
                      </Typography>
                    </Box>
                  </motion.div>
                </Box>
              </motion.div>
            </Grid>

            {/* Right Side - Hero Image */}
            <Grid 
              item 
              xs={12}
              md={8} // Increased from 7 to 8 to give more space to image
              order={{ xs: 2, md: 2 }}
              sx={{ 
                display: 'flex',
                alignItems: { xs: 'center', md: 'flex-start' },
                justifyContent: { xs: 'center', md: 'center' }, // Changed from 'flex-end' to 'center' for better positioning
                pl: { md: 3 } // Added left padding for more gap from text
              }}
            >
              <motion.div variants={imageVariants}>
                <Paper 
                  elevation={8}
                  sx={{ 
                    borderRadius: 4,
                    overflow: 'hidden',
                    border: `2px solid ${theme.palette.primary.main}`,
                    position: 'relative',
                    width: '100%',
                    maxWidth: { xs: '400px', sm: '500px', md: '600px' }, // Increased max width for desktop
                    mx: 'auto',
                    '&:hover': {
                      transform: 'scale(1.02)',
                      transition: 'transform 0.3s ease'
                    }
                  }}
                >
                  <Box
                    component="img"
                    src={NEW_IMAGE_URL}
                    alt="Students studying at Sadhana Coaching Center"
                    sx={{ 
                      width: '100%', 
                      height: { xs: 250, sm: 350, md: 450 },
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    onError={() => console.error('Failed to load hero image')}
                  />
                  
                  {/* Floating achievement badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: { xs: 10, sm: 15 },
                      right: { xs: 10, sm: 15 },
                      backgroundColor: theme.palette.primary.main,
                      color: 'white',
                      padding: { xs: '4px 8px', sm: '6px 12px' },
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: { xs: '0.65rem', sm: '0.8rem', md: '0.9rem' },
                      boxShadow: '0 3px 8px rgba(0,0,0,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5
                    }}
                  >
                    <EmojiEvents sx={{ fontSize: { xs: 10, sm: 14, md: 16 } }} />
                    99% Success Rate
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default HeroSection;