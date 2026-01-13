import './App.css'
import PollingDemo from './components/PollingDemo'

function App() {
  return (
    <main style={{padding:24,fontFamily:'Inter,system-ui,Arial'}}>
      <h1>Client-side Polling Demo</h1>
      <p style={{maxWidth:720,lineHeight:1.4}}>
        This small demo repeatedly fetches from a mock API at a fixed interval
        and updates the UI. Use the controls to start/stop polling and change
        the interval.
      </p>
      <PollingDemo />
    </main>
  )
}

export default App
