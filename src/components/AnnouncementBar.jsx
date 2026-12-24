import { useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <Box
      role="region"
      aria-label="Announcement"
      sx={{
        position: 'relative',
        bgcolor: 'custom.announcement',
        color: '#fff',
        px: 6,
        py: 0.75,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <AutoAwesomeIcon sx={{ fontSize: 14, color: '#E8D28A' }} />
      <Typography variant="caption" sx={{ fontWeight: 500, textAlign: 'center' }}>
        Free shipping for orders over Rp 500.000
      </Typography>
      <IconButton
        size="small"
        aria-label="Close announcement"
        onClick={() => setOpen(false)}
        sx={{ position: 'absolute', right: 8, color: 'inherit' }}
      >
        <CloseIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </Box>
  );
}
