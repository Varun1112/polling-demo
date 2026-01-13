import { useEffect, useRef, useState } from 'react'
import { fetchStatus } from '../api/mockApi'

function formatTime(ts) {
  if (!ts) return '-'
  return new Date(ts).toLocaleTimeString()
}

export default function PollingDemo() {
  const [running, setRunning] = useState(true)
  const [intervalMs, setIntervalMs] = useState(2000)
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const latestAbort = useRef(null)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      latestAbort.current?.abort?.()
    }
  }, [])

  useEffect(() => {
    if (!running) return

    let id
    const doFetch = async () => {
      latestAbort.current?.abort?.()
      const controller = new AbortController()
      latestAbort.current = controller
      setStatus('fetching')
      setError(null)
      try {
        const res = await fetchStatus({ signal: controller.signal })
        if (!mounted.current) return
        setData(res)
        setStatus('ok')
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || String(err))
        setStatus('error')
      }
    }

    // immediate fetch then interval
    doFetch()
    id = setInterval(doFetch, Number(intervalMs) || 1000)

    return () => {
      clearInterval(id)
      latestAbort.current?.abort?.()
    }
  }, [running, intervalMs])

  return (
    <section style={{marginTop:16,maxWidth:760}}>
      <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <label>
          Poll interval (ms):&nbsp;
          <input
            type="number"
            value={intervalMs}
            onChange={(e) => setIntervalMs(Math.max(200, Number(e.target.value || 0)))}
            style={{width:120}}
          />
        </label>

        <button onClick={() => setRunning((r) => !r)}>
          {running ? 'Stop Polling' : 'Start Polling'}
        </button>

        <span style={{marginLeft:12}}><strong>Status:</strong> {status}</span>
      </div>

      <div style={{marginTop:16,padding:12,border:'1px solid #e6e6e6',borderRadius:6}}>
        <div style={{display:'flex',gap:24}}>
          <div>
            <div style={{color:'#666'}}>Last value</div>
            <div style={{fontSize:22,fontWeight:600}}>{data?.value ?? '—'}</div>
          </div>
          <div>
            <div style={{color:'#666'}}>Last updated</div>
            <div>{formatTime(data?.timestamp)}</div>
          </div>
          <div>
            <div style={{color:'#666'}}>Error</div>
            <div style={{color:'crimson'}}>{error ?? '—'}</div>
          </div>
        </div>
        <div style={{marginTop:12,color:'#444',fontSize:13}}>
          This demo uses a mock API that simulates latency and occasional errors.
        </div>
      </div>
    </section>
  )
}
