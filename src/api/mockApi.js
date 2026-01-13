// Simple mock API that simulates network latency, occasional errors,
// and supports AbortSignal for cancellation.
export function fetchStatus({ signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));

    const latency = 400 + Math.random() * 800;
    const timeout = setTimeout(() => {
      // Simulate occasional server errors (~15%)
      if (Math.random() < 0.15) return reject(new Error('Mock server error'));

      resolve({
        timestamp: Date.now(),
        value: Math.floor(Math.random() * 100),
      });
    }, latency);

    const onAbort = () => {
      clearTimeout(timeout);
      reject(new DOMException('Aborted', 'AbortError'));
    };

    signal?.addEventListener?.('abort', onAbort);
  });
}

export default { fetchStatus };
