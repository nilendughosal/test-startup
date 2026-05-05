import { API_BASE_URL, HealthResponse } from 'shared';

export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { cache: 'no-store' });
    const data: HealthResponse = await res.json();
    
    return Response.json({
      status: 'ok',
      backendHealth: data.status,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return Response.json(
      { error: 'Backend unavailable' },
      { status: 500 }
    );
  }
}
