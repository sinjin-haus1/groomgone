'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Layout from '@/components/Layout';
import PhotoUploader from '@/components/PhotoUploader';
import TemplateSelector from '@/components/TemplateSelector';
import HookPreview from '@/components/HookPreview';

const steps = ['Upload Photos', 'Choose Style', 'Preview & Generate'];

const demoHooks: Record<string, string> = {
  'dramatic-reveal': "Wait for the after... 😱 This groomer went from MESS to BLESS in one session! 🐾✨ #DogGrooming #Transformation",
  'fresh-clean': "Squeaky clean and ready to go! 🛁✨ See the difference professional grooming makes #FreshPup #DogGrooming",
  'fluff-to-puff': "Fluffiest pup in town! 🐩💨 This transformation is everything! #FluffyDog #GroomerLife",
  'show-stopper': "Walked in like THIS and walked out like THAT! 🔥 This groom is giving red carpet vibes! #ShowStopper #DogGrooming",
  'pawdorable': "I can't even handle this level of CUTENESS! 😭🐾 This pup is too adorable for words! #Pawdorable #DogGrooming",
};

export default function UploadPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [generating, setGenerating] = useState(false);
  const [hookText, setHookText] = useState<string | null>(null);

  const handleBeforeFile = (file: File) => {
    setBeforeFile(file);
  };

  const handleAfterFile = (file: File) => {
    setAfterFile(file);
  };

  const handleNext = () => {
    if (activeStep === 1 && selectedTemplate) {
      // Generate hook preview when moving to step 3
      setHookText(demoHooks[selectedTemplate] || 'Your viral hook will appear here...');
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setGenerating(false);
    router.push('/dashboard');
  };

  const canProceed = () => {
    if (activeStep === 0) return beforeFile && afterFile;
    if (activeStep === 1) return selectedTemplate;
    return true;
  };

  return (
    <Layout>
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Create New Video
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Transform your before & after photos into viral content
          </Typography>
        </Box>

        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        <Paper
          sx={{
            p: 4,
            backgroundColor: 'background.paper',
            border: '1px solid rgba(155, 93, 229, 0.2)',
            borderRadius: 3,
          }}
        >
          {/* Step 1: Upload Photos */}
          {activeStep === 0 && (
            <Box>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <PhotoUploader
                    label="Before Photo"
                    onFileSelect={handleBeforeFile}
                    preview={beforePreview}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <PhotoUploader
                    label="After Photo"
                    onFileSelect={handleAfterFile}
                    preview={afterPreview}
                  />
                </Grid>
              </Grid>
              {beforeFile && afterFile && (
                <Alert severity="success" sx={{ mt: 3 }}>
                  Both photos uploaded successfully! Click Next to continue.
                </Alert>
              )}
            </Box>
          )}

          {/* Step 2: Choose Style */}
          {activeStep === 1 && (
            <Box>
              <TemplateSelector
                selected={selectedTemplate}
                onSelect={setSelectedTemplate}
              />
            </Box>
          )}

          {/* Step 3: Preview & Generate */}
          {activeStep === 2 && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Preview Your Video
              </Typography>
              
              {/* Photo Preview */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    Before
                  </Typography>
                  <Box
                    component="img"
                    src={beforePreview || 'https://via.placeholder.com/300x200?text=Before'}
                    alt="Before"
                    sx={{
                      width: '100%',
                      borderRadius: 2,
                      objectFit: 'cover',
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    After
                  </Typography>
                  <Box
                    component="img"
                    src={afterPreview || 'https://via.placeholder.com/300x200?text=After'}
                    alt="After"
                    sx={{
                      width: '100%',
                      borderRadius: 2,
                      objectFit: 'cover',
                    }}
                  />
                </Grid>
              </Grid>

              {/* Template */}
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Style: {selectedTemplate.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
              </Typography>

              {/* Hook Preview */}
              <Box sx={{ mt: 3 }}>
                <HookPreview hookText={hookText} />
              </Box>

              <Alert severity="info" sx={{ mt: 3 }}>
                <AutoAwesomeIcon sx={{ fontSize: 16, mr: 1 }} />
                Your AI-generated hook is optimized for maximum engagement on TikTok and Instagram.
              </Alert>
            </Box>
          )}

          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              onClick={handleBack}
              disabled={activeStep === 0}
              startIcon={<ArrowBackIcon />}
              sx={{ visibility: activeStep === 0 ? 'hidden' : 'visible' }}
            >
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #9b5de5 0%, #7b2cbf 100%)',
                }}
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleGenerate}
                disabled={generating}
                variant="contained"
                startIcon={generating ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #9b5de5 0%, #00f5d4 100%)',
                }}
              >
                {generating ? 'Generating...' : 'Generate Video'}
              </Button>
            )}
          </Box>
        </Paper>
      </Container>
    </Layout>
  );
}
