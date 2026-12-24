import { Box, Container, Divider, IconButton, Link, SvgIcon, Typography } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import YouTubeIcon from '@mui/icons-material/YouTube';
import EmailForm from './EmailForm';
import { footerColumns, legalLinks } from '../data/footerLinks';

function TikTokIcon(props) {
  return (
    <SvgIcon {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </SvgIcon>
  );
}

const SOCIALS = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'Pinterest', Icon: PinterestIcon },
  { label: 'YouTube', Icon: YouTubeIcon },
  { label: 'TikTok', Icon: TikTokIcon },
];

export default function Footer() {
  return (
    <Box component="footer" id="contact" sx={{ pt: { xs: 4, md: 6 }, pb: 3 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 4, md: 5 },
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: '1.5fr 1fr 1fr 1fr 1.8fr' },
          }}
        >
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Box component="img" src="/assets/logo-noma-studio.png" alt="NOMA Studio" sx={{ height: 40, width: 'auto' }} />
            <Typography variant="body2" sx={{ mt: 1.5, mb: 2 }}>Live beautifully, every day.</Typography>
            <Box sx={{ display: 'flex', gap: 0.5, ml: -1 }}>
              {SOCIALS.map(({ label, Icon }) => (
                <IconButton key={label} href="#" aria-label={label} size="small">
                  <Icon />
                </IconButton>
              ))}
            </Box>
          </Box>

          {footerColumns.map((column) => (
            <Box key={column.title} component="nav" aria-label={column.title}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>{column.title}</Typography>
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" underline="hover" color="text.secondary" variant="body2">{link}</Link>
                  </li>
                ))}
              </Box>
            </Box>
          ))}

          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Newsletter</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Subscribe to get the latest news and exclusive offers.
            </Typography>
            <EmailForm variant="compact" buttonLabel="Subscribe" />
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © 2026 NOMA Studio. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
            {legalLinks.map((link) => (
              <Link key={link} href="#" underline="hover" color="text.secondary" variant="caption">{link}</Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
