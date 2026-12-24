import { Box, Button, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function CheckoutHeader({ onBack, backLabel = 'Back to shop' }) {
  return (
    <Box component="header" sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default' }}>
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 64 }}>
        <Box component="img" src="/assets/logo-noma-studio.png" alt="NOMA Studio" sx={{ height: 34, width: 'auto' }} />
        <Button color="inherit" startIcon={<ArrowBackIcon />} onClick={onBack}>{backLabel}</Button>
      </Container>
    </Box>
  );
}
