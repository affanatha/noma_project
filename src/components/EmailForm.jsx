import { useId, useState } from 'react';
import { Box, Button, FormHelperText, IconButton, InputBase } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Form email dengan validasi sederhana, dipakai di Newsletter (pill) dan Footer (compact).
export default function EmailForm({ variant = 'pill', buttonLabel = 'Subscribe' }) {
  const helperId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const isPill = variant === 'pill';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: '#fff',
          border: 1,
          borderColor: status === 'error' ? 'error.main' : 'divider',
          borderRadius: isPill ? 999 : 1,
          p: isPill ? 0.5 : 0,
          overflow: 'hidden',
        }}
      >
        <InputBase
          fullWidth
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status !== 'idle') setStatus('idle'); }}
          placeholder="Enter your email address"
          inputProps={{
            'aria-label': 'Email address',
            'aria-invalid': status === 'error',
            'aria-describedby': helperId,
          }}
          sx={{ px: 2, py: isPill ? 0 : 0.5, fontSize: 14 }}
        />
        {isPill ? (
          <Button type="submit" variant="contained" sx={{ px: 3, flexShrink: 0 }}>
            {buttonLabel}
          </Button>
        ) : (
          <IconButton
            type="submit"
            aria-label={buttonLabel}
            sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: 0, alignSelf: 'stretch', px: 1.5, '&:hover': { bgcolor: 'primary.dark' } }}
          >
            <ArrowForwardIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      <FormHelperText
        id={helperId}
        role={status === 'idle' ? undefined : 'status'}
        error={status === 'error'}
        sx={{ mx: 2, minHeight: 20, color: status === 'success' ? 'primary.main' : undefined }}
      >
        {status === 'error' && 'Enter a valid email address, e.g. name@example.com.'}
        {status === 'success' && 'Thanks for subscribing!'}
      </FormHelperText>
    </Box>
  );
}
