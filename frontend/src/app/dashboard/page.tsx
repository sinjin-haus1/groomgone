'use client';

import { useQuery } from '@apollo/client';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Skeleton,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Layout from '@/components/Layout';
import TransformationCard from '@/components/TransformationCard';
import { GET_TRANSFORMATIONS } from '@/graphql/queries';

interface TransformationData {
  id: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  videoUrl?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  viewCount: number;
  createdAt: string;
  template: string;
  hookText?: string;
}

// Demo data for when API isn't available
const demoTransformations = [
  {
    id: '1',
    beforeImageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    status: 'completed',
    viewCount: 12453,
    createdAt: '2024-03-15T10:30:00Z',
    template: 'dramatic-reveal',
    hookText: 'Wait for the after... 😱🐾',
  },
  {
    id: '2',
    beforeImageUrl: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    status: 'completed',
    viewCount: 8721,
    createdAt: '2024-03-14T15:45:00Z',
    template: 'fresh-clean',
    hookText: 'Fresh and clean! ✨',
  },
  {
    id: '3',
    beforeImageUrl: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    status: 'processing',
    viewCount: 0,
    createdAt: '2024-03-16T09:00:00Z',
    template: 'fluff-to-puff',
    hookText: 'Fluff to Puff transformation! 🐩',
  },
  {
    id: '4',
    beforeImageUrl: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    status: 'completed',
    viewCount: 23456,
    createdAt: '2024-03-13T12:00:00Z',
    template: 'show-stopper',
    hookText: 'Show stopper vibes 🏆',
  },
  {
    id: '5',
    beforeImageUrl: 'https://images.unsplash.com/photo-1587015990127-424b954e38b5?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    status: 'pending',
    viewCount: 0,
    createdAt: '2024-03-16T08:00:00Z',
    template: 'pawdorable',
    hookText: 'Too cute! 🐾❤️',
  },
  {
    id: '6',
    beforeImageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
    afterImageUrl: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    status: 'completed',
    viewCount: 9876,
    createdAt: '2024-03-12T14:30:00Z',
    template: 'dramatic-reveal',
    hookText: 'Can you believe this transformation?!',
  },
];

export default function DashboardPage() {
  // Try to fetch real data, fall back to demo data
  const { data, loading, error } = useQuery(GET_TRANSFORMATIONS, {
    variables: { groomerId: 'demo-groomer-id' },
    skip: true, // Skip for demo mode
  });

  const transformations: TransformationData[] = data?.transformations || demoTransformations;
  const isUsingDemo = !data;

  const totalViews = transformations.reduce((sum, t) => sum + t.viewCount, 0);
  const completedCount = transformations.filter((t) => t.status === 'completed').length;

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              Your Transformations
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Manage and track your viral video performance
            </Typography>
          </Box>
          <Button
            component="a"
            href="/upload"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              background: 'linear-gradient(135deg, #9b5de5 0%, #7b2cbf 100%)',
            }}
          >
            New Video
          </Button>
        </Box>

        {/* Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={4}>
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 3,
                p: 3,
                border: '1px solid rgba(155, 93, 229, 0.2)',
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                Total Videos
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {transformations.length}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 3,
                p: 3,
                border: '1px solid rgba(155, 93, 229, 0.2)',
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                Total Views
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {totalViews.toLocaleString()}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box
              sx={{
                backgroundColor: 'background.paper',
                borderRadius: 3,
                p: 3,
                border: '1px solid rgba(155, 93, 229, 0.2)',
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                Completed
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {completedCount}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Demo mode notice */}
        {isUsingDemo && (
          <Alert severity="info" sx={{ mb: 4 }}>
            Demo mode: Showing sample data. Connect to your backend to see real transformations.
          </Alert>
        )}

        {/* Error state */}
        {error && (
          <Alert severity="error" sx={{ mb: 4 }}>
            Failed to load transformations. Showing demo data instead.
          </Alert>
        )}

        {/* Loading state */}
        {loading && (
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Skeleton variant="rectangular" height={240} sx={{ borderRadius: 3 }} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Transformation Grid */}
        {!loading && (
          <Grid container spacing={3}>
            {transformations.map((transformation) => (
              <Grid item xs={12} sm={6} md={4} key={transformation.id}>
                <TransformationCard transformation={transformation} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Empty state */}
        {!loading && transformations.length === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              backgroundColor: 'background.paper',
              borderRadius: 3,
              border: '1px solid rgba(155, 93, 229, 0.2)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 2 }}>
              No transformations yet
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Upload your first before & after photos to get started
            </Typography>
            <Button
              component="a"
              href="/upload"
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                background: 'linear-gradient(135deg, #9b5de5 0%, #7b2cbf 100%)',
              }}
            >
              Create First Video
            </Button>
          </Box>
        )}
      </Container>
    </Layout>
  );
}
