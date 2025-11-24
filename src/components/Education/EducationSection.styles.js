import { styled, Box, Typography, Card, CardContent } from '@mui/material';

export const EducationContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: '#1A1A1A',
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(8),
  display: 'flex',
  alignItems: 'center',
}));

export const EducationTitle = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(2),
  fontWeight: 700,
  color: 'white',
  fontSize: '2.5rem',
  [theme.breakpoints.up('md')]: {
    fontSize: '3.5rem',
  },
}));

export const EducationDescription = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(6),
  color: theme.palette.text.secondary,
  maxWidth: '600px',
  margin: '0 auto',
  fontSize: '1.1rem',
  lineHeight: 1.6,
  paddingBottom: theme.spacing(6),
}));

export const TimelineContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  maxWidth: '1000px',
  margin: '0 auto',
}));

export const TimelineLine = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: '80px',
  top: 0,
  bottom: 0,
  width: '2px',
  background: 'linear-gradient(to bottom, #4A90E2, #357ABD)',
}));

export const TimelineItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(6),
  position: 'relative',
}));

export const TimelineIcon = styled(Box)(({ theme }) => ({
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  zIndex: 2,
  marginRight: theme.spacing(4),
  boxShadow: '0 0 30px rgba(74, 144, 226, 0.6), 0 0 60px rgba(74, 144, 226, 0.4)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-10px',
    left: '-10px',
    right: '-10px',
    bottom: '-10px',
    borderRadius: '50%',
    zIndex: -1,
  },
}));

export const EducationCard = styled(Card)(({ theme }) => ({
  flex: 1,
  background: 'linear-gradient(135deg, rgba(30, 40, 60, 0.9) 0%, rgba(40, 55, 75, 0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(74, 144, 226, 0.15)',
  borderRadius: theme.spacing(4),
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
}));

export const EducationCardContent = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(4),
}));

export const EducationItemTitle = styled(Typography)(({ theme }) => ({
  color: 'white',
  fontWeight: 600,
  marginBottom: theme.spacing(1),
  fontSize: '1.25rem',
}));

export const EducationInstitution = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(2),
  fontWeight: 500,
}));

export const EducationItemDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  lineHeight: 1.6,
}));