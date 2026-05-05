import { API_BASE_URL, ApiResponse, User } from 'shared';

export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/users`, { cache: 'no-store' });
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json(
      { data: [], error: 'Failed to fetch users', timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}
