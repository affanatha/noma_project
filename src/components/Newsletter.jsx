import { Box, Container, Typography } from '@mui/material';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import EmailForm from './EmailForm';

export default function Newsletter() {
  return (
    <Container maxWidth="lg" component="section" id="newsletter" aria-label="Newsletter" sx={{ py: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: 'custom.newsletter',
          borderRadius: 3,
          px: { xs: 3, md: 6 },
          py: { xs: 3, md: 4 },
          display: 'grid',
          alignItems: 'center',
          gap: { xs: 2, md: 4 },
          gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
          <MailOutlinedIcon sx={{ fontSize: 48, color: 'primary.main', flexShrink: 0 }} />
          <Box>
            <Typography variant="h3" component="h2" sx={{ fontFamily: 'inherit', fontWeight: 600, fontSize: '1.1rem' }}>
              Join our newsletter
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Get the latest updates, offers, and home living tips.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ position: 'relative', zIndex: 1, pr: { md: 10 } }}>
          <EmailForm variant="pill" />
        </Box>

        <SpaOutlinedIcon
          aria-hidden
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            right: -12,
            bottom: -18,
            fontSize: 150,
            color: 'primary.main',
            opacity: 0.35,
            transform: 'rotate(-20deg)',
          }}
        />
      </Box>
    </Container>
  );
}
