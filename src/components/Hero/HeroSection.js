'use client';

import { Container, Box } from '@mui/material';
import { motion } from 'framer-motion';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import {
  HeroContainer,
  HeroTitle,
  HeroSubtitle,
  HeroDescription,
  ScrollText,
  ScrollButton
} from './HeroSection.styles';

const HeroSection = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <HeroContainer>
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroTitle variant="h1" component="h1">
            Steveen de la rosa
          </HeroTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <HeroSubtitle variant="h2" component="h2">
            Software Engineer
          </HeroSubtitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <HeroDescription variant="body1">
            Me apasiona construir soluciones digitales intuitivas y eficientes que
            combinan código robusto con diseño excepcional.
          </HeroDescription>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Box my={4}>
            <ScrollText variant="caption">
              SCROLL
            </ScrollText>
            <ScrollButton onClick={scrollToNext}>
              <KeyboardArrowDownIcon />
            </ScrollButton>
          </Box>

        </motion.div>
      </Container>
    </HeroContainer>
  );
};

export default HeroSection;