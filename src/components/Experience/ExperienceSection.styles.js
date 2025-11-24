import { styled, Box, Typography, Card, CardContent, Chip, ToggleButton, ToggleButtonGroup } from '@mui/material';

export const ExperienceContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: '#1A1A1A',
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(8),
  display: 'flex',
  alignItems: 'center',
}));

export const ExperienceTitle = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(2),
  fontWeight: 700,
  color: 'white',
  fontSize: '2.5rem',
  [theme.breakpoints.up('md')]: {
    fontSize: '3.5rem',
  },
}));

export const ExperienceDescription = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(4),
  color: theme.palette.text.secondary,
  maxWidth: '600px',
  margin: '0 auto',
  fontSize: '1.1rem',
  lineHeight: 1.6,
  marginBottom: theme.spacing(4),
}));

export const TabsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  marginBottom: theme.spacing(6),
}));

export const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  '& .MuiToggleButton-root': {
    color: theme.palette.text.secondary,
    border: '1px solid rgba(74, 144, 226, 0.3)',
    borderRadius: 25,
    paddingLeft: theme.spacing(3),
    paddingRight: theme.spacing(3),
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    marginLeft: theme.spacing(0.5),
    marginRight: theme.spacing(0.5),
    '&.Mui-selected': {
      backgroundColor: theme.palette.primary.main,
      color: 'white',
    },
  },
}));

export const TimelineContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  maxWidth: '1000px',
  margin: '0 auto',
}));

export const TimelineLine = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  top: 0,
  bottom: 0,
  width: '2px',
  background: 'linear-gradient(to bottom, #4A90E2, #357ABD)',
}));

export const TimelineItem = styled(Box)(({ index }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '48px',
  position: 'relative',
  justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
}));

export const ExperienceCard = styled(Card)(({ theme, index }) => ({
  width: '450px',
  background: 'linear-gradient(135deg, rgba(30, 40, 60, 0.9) 0%, rgba(40, 55, 75, 0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(74, 144, 226, 0.15)',
  borderRadius: theme.spacing(4),
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
  marginRight: index % 2 === 0 ? theme.spacing(4) : 0,
  marginLeft: index % 2 === 1 ? theme.spacing(4) : 0,
}));

export const ExperienceCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
}));

export const PeriodText = styled(Typography)(({ theme, index }) => ({
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
  display: 'block',
  fontSize: '0.85rem',
  textAlign: index % 2 === 0 ? 'left' : 'right',
}));

export const ExperienceItemTitle = styled(Typography)(({ theme, index }) => ({
  color: 'white',
  fontWeight: 600,
  marginBottom: theme.spacing(2),
  fontSize: '1.25rem',
  textAlign: index % 2 === 0 ? 'left' : 'right',
}));

export const ExperienceItemDescription = styled(Typography)(({ theme, index }) => ({
  color: theme.palette.text.secondary,
  lineHeight: 1.6,
  marginBottom: theme.spacing(3),
  textAlign: index % 2 === 0 ? 'left' : 'right',
}));

export const SkillsContainer = styled(Box)(({ theme, index }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
}));

export const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(74, 144, 226, 0.2)',
  color: theme.palette.primary.main,
  border: '1px solid rgba(74, 144, 226, 0.3)',
}));

export const TimelineIcon = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  zIndex: 2,
  boxShadow: '0 4px 20px rgba(74, 144, 226, 0.4)',
}));