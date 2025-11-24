'use client';

import { Container } from '@mui/material';
import { motion } from 'framer-motion';
import {
  AboutContainer,
  AboutGrid,
  ProfileSection,
  ProfileAvatar,
  AboutTitle,
  AboutText,
  SkillsContainer,
  SkillChip,
} from './AboutSection.styles';

const AboutSection = () => {
  const skills = [
    { name: 'JavaScript'},
    { name: 'TypeScript' },
    { name: 'React' },
    { name: 'Vue' },
    { name: 'Angular' },
    { name: 'Node.js' },
    { name: 'Php' },
    { name: 'Python' },
    { name: 'Docker' },
    { name: 'Mysql' },
    { name: 'Git' },
  ];

  return (
    <AboutContainer>
      <Container maxWidth="lg">
        <AboutGrid>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <ProfileSection>
              <ProfileAvatar
                src="/docs/about_me.png"
                alt="Steveen de la rosa"
              />
            </ProfileSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div>
              <AboutTitle variant="h3" component="h2">
                01. SOBRE MÍ
              </AboutTitle>

              <AboutText variant="body1">
                Soy un apasionado Desarrollador Full-Stack con la habilidad de construir
                soluciones elegantes para problemas complejos. Desde la creación de interfaces
                de usuario fluidas con React hasta la arquitectura de sistemas backend robustos, 
                me encanta convertir ideas innovadoras en realidad.
              </AboutText>

              <AboutText variant="body1">
                Con una sólida formación en ciencias de la computación y experiencia práctica
                en entornos ágiles, he contribuido a diversos proyectos, centrándome en el
                rendimiento, la escalabilidad y la creación de experiencias de usuario intuitivas.
              </AboutText>

              <SkillsContainer>
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <SkillChip label={skill.name} />
                  </motion.div>
                ))}
              </SkillsContainer>
            </div>
          </motion.div>
        </AboutGrid>
      </Container>
    </AboutContainer>
  );
};

export default AboutSection;