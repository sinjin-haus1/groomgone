'use client';

import { useQuery } from '@apollo/client';
import { useParams } from 'next/navigation';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  Skeleton,
  Alert,
  Paper,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Link from 'next/link';
import Layout from '@/components/Layout';
import VideoPlayer from '@/components/VideoPlayer';
import ShareButtons from '@/components/ShareButtons';
import HookPreview from '@/components/HookPreview';
import { GET_VIDEO } from '@/graphql/queries';

// Demo video data
const demoVideo = {
  id: '1',
  beforeImageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
  afterImageUrl: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&h=300&fit=crop',
  videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
  status: 'completed' as const,
  viewCount: 12453,
  createdAt: '2024-03-15T10:30:00Z',
  template: 'dramatic-reveal',
  hookText: "Wait for the after... 😱 This groomer went from MESS to BLESS in one session! 🐾✨",
  hashtags: ['#DogGrooming', '#Transformation', '#GroomerLife', '#Pawdorable', '#Viral', '#DogTok', '#PetGrooming', '#BeforeAfter'],
};

export default function VideoPage() {
  const params = useParams();
  const id = params.id as string;

  // Try to fetch real data, fall back to demo data
  const { data, loading } = useQuery(GET_VIDEO, {
    variables: { id },
    skip: true, // Skip for demo mode
  });

  const video = data?.transformation || demoVideo;
  const isUsingDemo = !data;

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Back Button */}
        <Button
          component={Link}
          href="/dashboard"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 3, color: 'text.secondary' }}
        >
          Back to Dashboard
        </Button>

        {/* Demo mode notice */}
        {isUsingDemo && (
          <Alert severity="info" sx={{ mb: 4 }}>
            Demo mode: Showing sample video. Connect to your backend to see real videos.
          </Alert>
        )}

        {/* Loading state */}
        {loading && (
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Skeleton variant="rectangular" height={500} sx={{ borderRadius: 3 }} />
            </Grid>
            <Grid item xs={12} md={4}>
              <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3 }} />
            </Grid>
          </Grid>
        )}

        {/* Content */}
        {!loading && (
          <Grid container spacing={4}>
            {/* Video Column */}
            <Grid item xs={12} md={8}>
              <VideoPlayer src={video.videoUrl} poster={video.afterImageUrl} />

              {/* Stats */}
              <Paper
                sx={{
                  mt: 3,
                  p: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid rgba(155, 93, 229, 0.2)',
                }}
              >
                <Grid container spacing={3}>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <VisibilityIcon sx={{ color: 'text.secondary', mb: 0.5 }} />
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {video.viewCount.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Views
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ textAlign: 'center' }}>
                      <CalendarTodayIcon sx={{ color: 'text.secondary', mb: 0.5 }} />
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {new Date(video.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Created
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-end' }, gap: 2 }}>
                    <Chip
                      label={video.template.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                      sx={{ backgroundColor: 'primary.main', color: 'white' }}
                    />
                    <Button
                      variant="outlined"
                      startIcon={<DownloadIcon />}
                      sx={{ borderColor: 'primary.main', color: 'primary.main' }}
                    >
                      Download
                    </Button>
                  </Grid>
                </Grid>
              </Paper>

              {/* Before/After Comparison */}
              <Paper
                sx={{
                  mt: 3,
                  p: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid rgba(155, 93, 229, 0.2)',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Before & After
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                      Before
                    </Typography>
                    <Box
                      component="img"
                      src={video.beforeImageUrl}
                      alt="Before"
                      sx={{
                        width: '100%',
                        borderRadius: 2,
                        aspectRatio: '4/3',
                        objectFit: 'cover',
                      }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                      After
                    </Typography>
                    <Box
                      component="img"
                      src={video.afterImageUrl}
                      alt="After"
                      sx={{
                        width: '100%',
                        borderRadius: 2,
                        aspectRatio: '4/3',
                        objectFit: 'cover',
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Sidebar Column */}
            <Grid item xs={12} md={4}>
              {/* Hook & Share */}
              <Paper
                sx={{
                  p: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid rgba(155, 93, 229, 0.2)',
                  mb: 3,
                }}
              >
                <HookPreview hookText={video.hookText} />
              </Paper>

              {/* Share Buttons */}
              <Paper
                sx={{
                  p: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid rgba(155, 93, 229, 0.2)',
                  mb: 3,
                }}
              >
                <ShareButtons
                  videoUrl={video.videoUrl}
                  hookText={video.hookText}
                  hashtags={video.hashtags}
                />
              </Paper>

              {/* Hashtags */}
              <Paper
                sx={{
                  p: 3,
                  backgroundColor: 'background.paper',
                  border: '1px solid rgba(155, 93, 229, 0.2)',
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Recommended Hashtags
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {video.hashtags.map((tag: string) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        backgroundColor: 'rgba(155, 93, 229, 0.2)',
                        color: 'primary.light',
                      }}
                      onClick={() => navigator.clipboard.writeText(tag)}
                    />
                  ))}
                </Box>
                <Button
                  size="small"
                  sx={{ mt: 2, color: 'text.secondary' }}
                  onClick={() => {
                    const allTags = video.hashtags.join(' ');
                    navigator.clipboard.writeText(allTags);
                  }}
                >
                  Copy All Hashtags
                </Button>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
    </Layout>
  );
}
