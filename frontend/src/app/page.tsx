'use client';

import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SpeedIcon from '@mui/icons-material/Speed';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PawIcon from '@mui/icons-material/Pets';
import PricingCards from '@/components/PricingCards';

const features = [
  {
    icon: <TrendingUpIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Go Viral',
    description: 'AI-optimized hooks and hashtags designed to maximize your reach on TikTok and Instagram.',
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'Lightning Fast',
    description: 'Generate professional videos in under 2 minutes. No editing skills required.',
  },
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: 'info.main' }} />,
    title: 'AI-Powered',
    description: 'Smart hooks that grab attention, matched with perfect timing and transitions.',
  },
  {
    icon: <PawIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
    title: 'Pet-Focused',
    description: 'Built specifically for dog groomers. Templates that showcase your best work.',
  },
];

export default function HomePage() {
  return (
    <>
      <Head>
        <title>GroomGone - Viral Dog Grooming Videos</title>
        <meta name="description" content="AI-powered faceless video generator for professional dog groomers" />
      </Head>

      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          background: 'radial-gradient(ellipse at top, rgba(155, 93, 229, 0.15) 0%, transparent 50%)',
          pt: 8,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                    fontWeight: 800,
                    mb: 3,
                    background: 'linear-gradient(135deg, #9b5de5 0%, #00f5d4 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Generate Viral Dog Grooming Videos
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.secondary',
                    mb: 4,
                    fontWeight: 400,
                    lineHeight: 1.6,
                  }}
                >
                  Transform your before & after photos into scroll-stopping videos 
                  with AI-generated hooks. Built for professional dog groomers who 
                  want to grow their business on TikTok and Instagram.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                  <Button
                    component={Link}
                    href="/signup"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      background: 'linear-gradient(135deg, #9b5de5 0%, #7b2cbf 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #7b2cbf 0%, #9b5de5 100%)',
                      },
                    }}
                  >
                    Start Free Trial
                  </Button>
                  <Button
                    component={Link}
                    href="/dashboard"
                    variant="outlined"
                    size="large"
                    sx={{
                      py: 1.5,
                      px: 4,
                      borderColor: 'primary.main',
                      color: 'primary.main',
                    }}
                  >
                    View Demo
                  </Button>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
                  No credit card required • 10 free videos per month
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: -2,
                    background: 'linear-gradient(135deg, #9b5de5 0%, #00f5d4 100%)',
                    borderRadius: 4,
                    opacity: 0.5,
                    filter: 'blur(20px)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=800&fit=crop"
                  alt="Happy groomed dog"
                  sx={{
                    width: '100%',
                    maxWidth: 500,
                    borderRadius: 3,
                    mx: 'auto',
                    display: 'block',
                    position: 'relative',
                    boxShadow: '0 20px 60px rgba(155, 93, 229, 0.3)',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 12, backgroundColor: 'rgba(155, 93, 229, 0.05)' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              textAlign: 'center',
              mb: 2,
              fontWeight: 700,
            }}
          >
            How It Works
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
              mb: 8,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Three simple steps to create viral content that attracts new clients
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature) => (
              <Grid item xs={12} sm={6} md={3} key={feature.title}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box sx={{ py: 12 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              textAlign: 'center',
              mb: 2,
              fontWeight: 700,
            }}
          >
            Simple, Transparent Pricing
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
              mb: 8,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Choose the plan that fits your business. Upgrade or downgrade anytime.
          </Typography>
          <PricingCards />
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 12,
          background: 'linear-gradient(135deg, rgba(155, 93, 229, 0.2) 0%, rgba(0, 245, 212, 0.1) 100%)',
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
              Ready to Go Viral?
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
              Join thousands of professional dog groomers who are growing their 
              business with GroomGone.
            </Typography>
            <Button
              component={Link}
              href="/signup"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                py: 2,
                px: 6,
                fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #9b5de5 0%, #00f5d4 100%)',
              }}
            >
              Get Started Free
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 4, borderTop: '1px solid rgba(155, 93, 229, 0.2)' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PawIcon sx={{ color: 'primary.main' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                GroomGone
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              © 2024 GroomGone. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
}
