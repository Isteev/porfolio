import { styled, Box, Typography, Button, IconButton } from '@mui/material';

export const HeroContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'url("/Hero.png"), linear-gradient(135deg, rgba(44, 62, 80, 0.8) 0%, rgba(52, 73, 94, 0.8) 100%)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'relative',
  textAlign: 'center',
}));

export const HeroTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  fontWeight: 700,
  background: 'linear-gradient(45deg, #FFFFFF 30%, #BDC3C7 90%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}));

export const HeroSubtitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  color: theme.palette.primary.main,
  fontWeight: 500,
}));

export const HeroDescription = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  maxWidth: '600px',
  margin: '0 auto',
  lineHeight: 1.8,
  marginBottom: theme.spacing(4),
}));


export const ScrollText = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(2),
  color: theme.palette.text.secondary,
  letterSpacing: 2,
  textTransform: 'uppercase',
}));

export const ScrollButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));
