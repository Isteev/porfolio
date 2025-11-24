'use client';

import { Container } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import CloudIcon from '@mui/icons-material/Cloud';
import {
  EducationContainer,
  EducationTitle,
  EducationDescription,
  TimelineContainer,
  TimelineLine,
  TimelineItem,
  TimelineIcon,
  EducationCard,
  EducationCardContent,
  EducationItemTitle,
  EducationInstitution,
  EducationItemDescription
} from './EducationSection.styles';

const EducationSection = () => {
  const education = [
    {
      title: 'Ingeniería de Sistemas',
      institution: 'Universidad compensar, 2023 - actual',
      description: 'Estudios en ingeniería de sistemas con énfasis en desarrollo de software y gestión de proyectos.',
      icon: <SchoolIcon />
    },
    {
      title: 'Sitematizacion de Datos',
      institution: 'Universidad distrital Francisco José de Caldas, 2016 - sin terminar',
      description: 'Especialización en desarrollo de software y bases de datos',
      icon: <SchoolIcon />
    },
    {
      title: 'Bachiller',
      institution: 'Gimnacio los Alerces, 2015',
      description: 'Formación general con énfasis en matemáticas y ciencias.',
      icon: <SchoolIcon />
    }
  ];

  return (
    <EducationContainer>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <EducationTitle variant="h2" component="h2">
            2. Educación y Formación
          </EducationTitle>
          
          <EducationDescription variant="body1">
            Un resumen de mi trayectoria académica y las tecnologías clave que he dominado en el camino.
          </EducationDescription>
        </motion.div>

        <TimelineContainer>
          <TimelineLine />

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <TimelineItem>
                <TimelineIcon>
                  {item.icon}
                </TimelineIcon>

                <EducationCard>
                  <EducationCardContent>
                    <EducationItemTitle variant="h5" component="h3">
                      {item.title}
                    </EducationItemTitle>
                    
                    <EducationInstitution variant="subtitle1">
                      {item.institution}
                    </EducationInstitution>
                    
                    <EducationItemDescription variant="body1">
                      {item.description}
                    </EducationItemDescription>
                  </EducationCardContent>
                </EducationCard>
              </TimelineItem>
            </motion.div>
          ))}
        </TimelineContainer>
      </Container>
    </EducationContainer>
  );
};

export default EducationSection;