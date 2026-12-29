import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/graphql';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    });

    const data = await response.text();
    
    return new NextResponse(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch {
    return NextResponse.json(
      { errors: [{ message: 'Failed to connect to GraphQL server' }] },
      { status: 502 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: 'GraphQL endpoint only accepts POST requests' }, { status: 405 });
}
