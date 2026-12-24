import { Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// Tombol pill hijau dengan panah. Dipakai di Hero, PromoBanner, dan BrandStory.
export default function ArrowButton({ children, sx, ...props }) {
  return (
    <Button variant="contained" endIcon={<ArrowForwardIcon />} sx={{ px: 3, py: 1.25, ...sx }} {...props}>
      {children}
    </Button>
  );
}
