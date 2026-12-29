'use client';

import { Box, Card, CardContent, Typography, Grid } from '@mui/material';

const templates = [
  {
    id: 'dramatic-reveal',
    name: 'Dramatic Reveal',
    emoji: '🎬',
    description: 'Slow-motion before revealing the after',
    color: '#9b5de5',
  },
  {
    id: 'fresh-clean',
    name: 'Fresh & Clean',
    emoji: '✨',
    description: 'Bright, sparkly transformation vibe',
    color: '#00f5d4',
  },
  {
    id: 'fluff-to-puff',
    name: 'Fluff to Puff',
    emoji: '🐩',
    description: 'Playful bounce and fluffy finale',
    color: '#ff9f1c',
  },
  {
    id: 'show-stopper',
    name: 'Show Stopper',
    emoji: '🏆',
    description: 'Glamorous red carpet energy',
    color: '#ff6b6b',
  },
  {
    id: 'pawdorable',
    name: 'Pawdorable',
    emoji: '🐾',
    description: 'Cute, fun, shareable content',
    color: '#6bcb77',
  },
];

interface TemplateSelectorProps {
  selected?: string;
  onSelect: (templateId: string) => void;
}

export default function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Choose Your Style
      </Typography>
      <Grid container spacing={2}>
        {templates.map((template) => (
          <Grid item xs={12} sm={6} md={4} key={template.id}>
            <Card
              onClick={() => onSelect(template.id)}
              sx={{
                cursor: 'pointer',
                border: selected === template.id ? `2px solid ${template.color}` : 'transparent',
                backgroundColor:
                  selected === template.id
                    ? `${template.color}15`
                    : 'background.paper',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 8px 24px ${template.color}30`,
                },
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <Typography sx={{ fontSize: 48, mb: 1 }}>{template.emoji}</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                  {template.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {template.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
