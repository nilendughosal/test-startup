import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Company App</h1>
      <p>Welcome to your application</p>
      
      <h2>Navigation</h2>
      <ul>
        <li><Link href="/users">Users</Link></li>
        <li><Link href="/health">Health Status</Link></li>
      </ul>
    </main>
  );
}
