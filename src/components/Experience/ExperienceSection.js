'use client';

import { Container, ToggleButton } from '@mui/material';
import { motion } from 'framer-motion';
import { useState } from 'react';
import WorkIcon from '@mui/icons-material/Work';
import BuildIcon from '@mui/icons-material/Build';
import PhoneIcon from '@mui/icons-material/PhoneIphone';
import {
  ExperienceContainer,
  ExperienceTitle,
  ExperienceDescription,
  TabsContainer,
  StyledToggleButtonGroup,
  TimelineContainer,
  TimelineLine,
  TimelineItem,
  ExperienceCard,
  ExperienceCardContent,
  PeriodText,
  ExperienceItemTitle,
  ExperienceItemDescription,
  SkillsContainer,
  SkillChip,
  TimelineIcon
} from './ExperienceSection.styles';

const ExperienceSection = () => {
  const [activeTab, setActiveTab] = useState('experience');

  const experiences = [
    {
      period: 'Abr 2023 - actual',
      title: 'Bodytech Corp',
      description: 'Responsable del desarrollo y mantenimiento de la interfaz de usuario de aplicaciones web, asegurando una experiencia de usuario óptima y colaborando con equipos multifuncionales para implementar nuevas características.',
      skills: ['React', 'TypeScript', 'Php', 'Phalcon', 'docker', 'AWS'],
      icon: <WorkIcon />
    },
    {
      period: 'Ene 2022 - Abr 2023',
      title: 'Double V Partners',
      description: 'Desarrllador de aplicaciones moviles utilizando Flutter para clientes en el sector financiero, implementando funcionalidades clave y optimizando la experiencia del usuario.',
      skills: ['Dart', 'Flutter', 'Firebase'],
      icon: <PhoneIcon />
    },
    {
      period: 'Ene 2020 - May 2023',
      title: 'Bleeper',
      description: 'Un sistema marketplace para la compra y venta de productos, integrando pasarelas de pago y funcionalidades en tiempo real.',
      skills: ['JavaScript', 'Vue', 'Node.js', 'MongoDb', 'Webpack', 'Firebase'],
      icon: <BuildIcon />
    }
  ];

  return (
    <ExperienceContainer>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ExperienceTitle variant="h2" component="h2">
            3. Mi Trayectoria
          </ExperienceTitle>
          
          <ExperienceDescription variant="body1">
            Un resumen de mi viaje profesional, destacando roles clave y proyectos impactantes.
          </ExperienceDescription>

          <TabsContainer>
            <StyledToggleButtonGroup
              value={activeTab}
              exclusive
              onChange={(e, newValue) => newValue && setActiveTab(newValue)}
            >
              <ToggleButton value="experience">Experiencia Laboral</ToggleButton>
              <ToggleButton value="projects">Proyectos Destacados</ToggleButton>
            </StyledToggleButtonGroup>
          </TabsContainer>
        </motion.div>

        <TimelineContainer>
          <TimelineLine />

          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <TimelineItem index={index}>
                <ExperienceCard index={index}>
                  <ExperienceCardContent>
                    <PeriodText variant="caption" index={index}>
                      {item.period}
                    </PeriodText>
                    
                    <ExperienceItemTitle variant="h5" component="h3" index={index}>
                      {item.title}
                    </ExperienceItemTitle>
                    
                    <ExperienceItemDescription variant="body1" index={index}>
                      {item.description}
                    </ExperienceItemDescription>

                    <SkillsContainer index={index}>
                      {item.skills.map((skill) => (
                        <SkillChip
                          key={skill}
                          label={skill}
                          size="small"
                        />
                      ))}
                    </SkillsContainer>
                  </ExperienceCardContent>
                </ExperienceCard>

                <TimelineIcon>
                  {item.icon}
                </TimelineIcon>
              </TimelineItem>
            </motion.div>
          ))}
        </TimelineContainer>
      </Container>
    </ExperienceContainer>
  );
};

export default ExperienceSection;