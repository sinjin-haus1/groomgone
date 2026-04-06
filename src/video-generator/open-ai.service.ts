import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

export interface ViralHookResult {
  hook: string;
  caption: string;
  hashtags: string;
}

@Injectable()
export class OpenAiService {
  private client: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this.client = new OpenAI({
      apiKey: this.configService.get('OPENAI_API_KEY'),
    });
  }

  /**
   * Generate a viral TikTok hook, caption, and hashtags for a grooming transformation
   */
  async generateViralHook(
    dogName: string,
    breed: string | undefined,
    style: string,
  ): Promise<ViralHookResult> {
    const breedText = breed ? ` of a ${breed}` : '';
    const styleDescriptions: Record<string, string> = {
      dramatic: 'dramatic, jaw-dropping transformation',
      fresh: 'fresh, clean, fluffy transformation',
      fluff: 'mop-to-fluff transformation',
      show: 'show-quality, professional grooming',
      pawdorable: 'cute, adorable puppy-style grooming',
    };
    const styleDesc = styleDescriptions[style] || 'transformation';

    const response = await this.client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a TikTok viral expert for dog groomers. Generate engaging, viral TikTok content for dog grooming transformation videos. Return ONLY valid JSON with this exact structure:
{
  "hook": "A short, punchy POV hook (max 15 words) that makes people stop scrolling",
  "caption": "An engaging caption for the video (max 100 chars)",
  "hashtags": "Relevant hashtags separated by spaces (max 15 hashtags)"
}

Examples of great hooks:
- "POV: You dropped your dog off for grooming and got a completely different dog back"
- "She walked in looking like a mop and walked out looking like a show dog"
- "24 hours post-groom and she's still living her best life"
- "The before picture is already embarrassing enough"}`,
        },
        {
          role: 'user',
          content: `Write a viral TikTok hook for ${dogName}${breedText} — a ${styleDesc}. The video shows the before (matted, messy) and after (beautiful, groomed) transformation. Make it scroll-stopping, relatable for dog owners, and shareable.`,
        },
      ],
      max_tokens: 200,
      temperature: 0.9,
    });

    const content = response.choices[0]?.message?.content?.trim() || '{}';
    try {
      return JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      return {
        hook: `POV: Your dog got groomed and you almost didn't recognize ${dogName}`,
        caption: `${dogName}'s transformation is insane 🐕✨`,
        hashtags: '#dogtok #grooming #dogtransformation #doglover',
      };
    }
  }

  /**
   * Generate a text-to-speech voiceover for the viral hook
   */
  async generateVoiceover(text: string): Promise<string> {
    const response = await this.client.audio.speech.create({
      model: 'tts-1',
      voice: 'alloy', // Clean, warm voice — good for pet content
      input: text,
      response_format: 'mp3',
    });

    // Convert to buffer and return a data URL
    const buffer = Buffer.from(await response.arrayBuffer());
    return `data:audio/mp3;base64,${buffer.toString('base64')}`;
  }
}
