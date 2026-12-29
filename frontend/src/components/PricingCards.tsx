'use client';

import { Box, Card, CardContent, Typography, Button, List, ListItem, ListItemIcon, ListItemText, Chip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import StarIcon from '@mui/icons-material/Star';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for solo groomers just getting started',
    features: [
      '10 video generations/month',
      '5 templates',
      '720p video export',
      'Basic hook suggestions',
      'Email support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$59',
    period: '/month',
    description: 'For growing grooming businesses ready to go viral',
    features: [
      '50 video generations/month',
      'All 15 templates',
      '1080p video export',
      'AI hook optimization',
      'Priority support',
      'Custom branding',
      'Analytics dashboard',
    ],
    cta: 'Go Pro',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Elite',
    price: '$99',
    period: '/month',
    description: 'Full suite for high-volume studios and franchises',
    features: [
      'Unlimited video generations',
      'All templates + early access',
      '4K video export',
      'Advanced AI hooks',
      'Dedicated account manager',
      'White-label options',
      'API access',
      'Team collaboration',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function PricingCards() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 4,
        maxWidth: 1200,
        mx: 'auto',
      }}
    >
      {plans.map((plan) => (
        <Card
          key={plan.name}
          sx={{
            position: 'relative',
            border: plan.highlighted
              ? '2px solid'
              : '1px solid rgba(155, 93, 229, 0.2)',
            borderColor: plan.highlighted ? 'primary.main' : 'transparent',
            background: plan.highlighted
              ? 'linear-gradient(180deg, rgba(155, 93, 229, 0.1) 0%, rgba(26, 26, 46, 1) 100%)'
              : 'background.paper',
            transform: plan.highlighted ? 'scale(1.05)' : 'none',
            boxShadow: plan.highlighted
              ? '0 0 40px rgba(155, 93, 229, 0.3)'
              : 'none',
          }}
        >
          {plan.badge && (
            <Chip
              icon={<StarIcon sx={{ fontSize: 16 }} />}
              label={plan.badge}
              sx={{
                position: 'absolute',
                top: -12,
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'primary.main',
                color: 'white',
                fontWeight: 600,
              }}
            />
          )}
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {plan.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 2 }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  color: plan.highlighted ? 'primary.main' : 'text.primary',
                }}
              >
                {plan.price}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                {plan.period}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary', mb: 3, minHeight: 40 }}
            >
              {plan.description}
            </Typography>
            <List dense sx={{ mb: 3 }}>
              {plan.features.map((feature) => (
                <ListItem key={feature} sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <CheckIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={feature}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              ))}
            </List>
            <Button
              fullWidth
              variant={plan.highlighted ? 'contained' : 'outlined'}
              size="large"
              sx={{
                py: 1.5,
                ...(plan.highlighted
                  ? {
                      background: 'linear-gradient(135deg, #9b5de5 0%, #7b2cbf 100%)',
                    }
                  : {
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        borderColor: 'primary.light',
                        backgroundColor: 'rgba(155, 93, 229, 0.1)',
                      },
                    }),
              }}
            >
              {plan.cta}
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
