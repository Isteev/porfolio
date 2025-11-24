import { styled, Box, Typography, Button, Avatar, Chip } from '@mui/material';

export const AboutContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #1A252F 0%, #2C3E50 100%)',
  display: 'flex',
  alignItems: 'center',
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(8),
}));

export const AboutGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(6),
  alignItems: 'center',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '400px 1fr',
  },
}));

export const ProfileSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(3),
}));

export const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 280,
  height: 280,
  border: '4px solid',
  borderColor: theme.palette.primary.main,
  boxShadow: '0 20px 40px rgba(74, 144, 226, 0.3)',
}));

export const AboutTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  color: theme.palette.primary.main,
  fontWeight: 700,
  fontSize: '2rem',
  [theme.breakpoints.up('md')]: {
    fontSize: '2.5rem',
  },
}));

export const AboutText = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  fontSize: '1.1rem',
  lineHeight: 1.8,
  color: theme.palette.text.secondary,
}));

export const SkillsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(4),
}));

export const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(74, 144, 226, 0.1)',
  color: theme.palette.primary.main,
  border: '1px solid rgba(74, 144, 226, 0.3)',
  fontSize: '0.9rem',
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  '&:hover': {
    backgroundColor: 'rgba(74, 144, 226, 0.2)',
  },
}));
