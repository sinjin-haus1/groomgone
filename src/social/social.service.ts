import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class SocialService {
  constructor(private readonly configService: ConfigService) {}

  // ==================== TikTok ====================

  /**
   * Get TikTok OAuth URL for groomer authorization
   */
  getTikTokAuthUrl(redirectUri: string): string {
    const clientKey = this.configService.get('TIKTOK_CLIENT_KEY');
    const scopes = 'video.upload,video.publish';
    return `https://www.tiktok.com/v2/auth/authorize?client_key=${clientKey}&scope=${encodeURIComponent(scopes)}&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}`;
  }

  /**
   * Exchange TikTok auth code for access token
   */
  async exchangeTikTokCode(code: string, redirectUri: string): Promise<{
    access_token: string;
    open_id: string;
    expires_in: number;
  }> {
    const clientKey = this.configService.get('TIKTOK_CLIENT_KEY');
    const clientSecret = this.configService.get('TIKTOK_CLIENT_SECRET');

    const response = await axios.post(
      'https://open.tiktokapis.com/v2/oauth/token/',
      {
        client_key: clientKey,
        client_secret: clientSecret,
        code,
        grant_type: 'authorization_code',
        redirect_uri: redirectUri,
      },
      { headers: { 'Content-Type': 'application/json' } },
    );

    return response.data;
  }

  /**
   * Upload video to TikTok and publish
   */
  async postToTikTok(
    accessToken: string,
    openId: string,
    videoUrl: string,
    caption: string,
    hashtags: string[],
  ): Promise<{ video_id: string }> {
    // Step 1: Initiate video upload
    const initResponse = await axios.post(
      'https://open.tiktokapis.com/v2/video/upload/init/',
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const uploadId = initResponse.data.upload_id;

    // Step 2: Upload video bytes (chunked)
    const videoBuffer = await this.fetchVideoBuffer(videoUrl);
    await axios.post(
      `https://open.tiktokapis.com/v2/video/upload/?upload_id=${uploadId}`,
      videoBuffer,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'video/mp4',
        },
      },
    );

    // Step 3: Publish video
    const publishResponse = await axios.post(
      'https://open.tiktokapis.com/v2/video/publish/',
      {
        upload_id: uploadId,
        post_info: {
          title: caption,
          description: caption,
        },
        share_to_platforms: ['TIKTOK'],
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      },
    );

    return { video_id: publishResponse.data.video_id };
  }

  // ==================== Instagram ====================

  /**
   * Get Instagram Graph API OAuth URL
   */
  getInstagramAuthUrl(redirectUri: string): string {
    const clientId = this.configService.get('INSTAGRAM_CLIENT_ID');
    return `https://www.facebook.com/v18.0/dialog/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=instagram_content_publish,instagram_basic`;
  }

  /**
   * Exchange Instagram auth code for long-lived access token
   */
  async exchangeInstagramCode(code: string, redirectUri: string): Promise<string> {
    const clientId = this.configService.get('INSTAGRAM_CLIENT_ID');
    const clientSecret = this.configService.get('INSTAGRAM_CLIENT_SECRET');

    const response = await axios.get('https://graph.facebook.com/v18.0/oauth/access_token', {
      params: {
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      },
    });

    return response.data.access_token;
  }

  /**
   * Post video to Instagram Reels
   */
  async postToInstagram(
    accessToken: string,
    igUserId: string,
    videoUrl: string,
    caption: string,
  ): Promise<{ id: string }> {
    // Get video buffer
    const videoBuffer = await this.fetchVideoBuffer(videoUrl);

    // Create container
    const containerResponse = await axios.post(
      `https://graph.facebook.com/v18.0/${igUserId}/media`,
      {
        media_type: 'REELS',
        video_url: videoUrl, // Instagram can fetch from URL
        caption,
      },
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );

    const containerId = containerResponse.data.id;

    // Publish
    const publishResponse = await axios.post(
      `https://graph.facebook.com/v18.0/${igUserId}/media_publish`,
      {
        creation_id: containerId,
      },
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );

    return { id: publishResponse.data.id };
  }

  // ==================== YouTube ====================

  /**
   * Upload video to YouTube Shorts
   */
  async postToYouTube(
    accessToken: string,
    videoUrl: string,
    title: string,
    description: string,
    tags: string[],
  ): Promise<{ videoId: string }> {
    // For YouTube, we'd use the Google Cloud Storage + YouTube Data API flow
    // This is a simplified version — full implementation requires GCS for video staging
    const response = await axios.post(
      'https://www.googleapis.com/upload/youtube/v3/videos',
      {
        snippet: {
          title,
          description,
          tags,
          categoryId: '22', // Pets & Animals
        },
        status: {
          privacyStatus: 'public',
          selfDeclaredMadeForKids: false,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      },
    );

    return { videoId: response.data.id };
  }

  // ==================== Helpers ====================

  private async fetchVideoBuffer(url: string): Promise<Buffer> {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    return Buffer.from(response.data);
  }
}
