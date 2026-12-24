import { Box, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { MAX_QTY } from '../data/checkout';

export default function QuantityStepper({ value, onChange, label }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 999 }}>
      <IconButton size="small" aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(value - 1)}>
        <RemoveIcon sx={{ fontSize: 16 }} />
      </IconButton>
      <Typography variant="body2" sx={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }} aria-live="polite">
        {value}
      </Typography>
      <IconButton size="small" aria-label={`Increase quantity of ${label}`} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <AddIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </Box>
  );
}
