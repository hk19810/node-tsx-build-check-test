import axios from 'axios';
import { useEffect, useState } from 'react';

export function Status() {
  const [status, setStatus] = useState('…');
  useEffect(() => {
    axios.get<{ ok: boolean }>('/api/health').then((res) => setStatus(res.data.ok ? 'up' : 'down'));
  }, []);
  return <p>API: {status}</p>;
}
