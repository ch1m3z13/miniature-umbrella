import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const project = searchParams.get('project');
  const type = searchParams.get('type') || 'default';

  try {
    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0A0B0D',
            backgroundImage: 'radial-gradient(circle at 25px 25px, #1a1b1f 2%, transparent 0%), radial-gradient(circle at 75px 75px, #1a1b1f 2%, transparent 0%)',
            backgroundSize: '100px 100px',
          }}
        >
          {/* Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.15) 0%, rgba(126, 211, 33, 0.15) 100%)',
            }}
          />

          {/* Content */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              zIndex: 1,
            }}
          >
            {/* Logo/Icon */}
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '30px',
                background: 'linear-gradient(135deg, #4A90E2 0%, #7ED321 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                marginBottom: '30px',
                boxShadow: '0 20px 40px rgba(74, 144, 226, 0.3)',
              }}
            >
              📊
            </div>

            {/* Title */}
            <div
              style={{
                fontSize: project ? '56px' : '72px',
                fontWeight: 'bold',
                color: '#FFFFFF',
                marginBottom: '20px',
                textAlign: 'center',
                maxWidth: '800px',
                lineHeight: 1.2,
              }}
            >
              {project ? project : 'Bead'}
            </div>

            {/* Subtitle */}
            <div
              style={{
                fontSize: '32px',
                color: '#9CA3AF',
                textAlign: 'center',
                maxWidth: '700px',
                lineHeight: 1.4,
              }}
            >
              {type === 'project'
                ? 'AI-powered updates & insights'
                : 'Your Web3 Wingman'}
            </div>

            {/* Bottom Text */}
            <div
              style={{
                position: 'absolute',
                bottom: '40px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '24px',
                color: '#7F8C8D',
              }}
            >
              <span>Track projects</span>
              <span style={{ color: '#4A90E2' }}>•</span>
              <span>Get updates</span>
              <span style={{ color: '#7ED321' }}>•</span>
              <span>Stay ahead</span>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 800,
        headers: {
          'Cache-Control': 'public, immutable, no-transform, max-age=3600',
        },
      }
    );
  } catch (error) {
    console.error('Error generating OG image:', error);
    return new Response('Failed to generate image', { status: 500 });
  }
}