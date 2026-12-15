import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'
import CanvasFallback from './components/CanvasFallback'

// No titles, captions, counts or controls on screen: the sentences are the only text.
// (Press R to replay the growth.)
export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [error, setError] = useState(null)
  const [status, setStatus] = useState('Loading the lettering…')
  const small = Math.min(window.innerWidth, window.innerHeight) < 700

  useEffect(() => {
    let cancelled = false
    const initialize = async () => {
      try {
        const fontKeys = [...new Set(languages.map((phrase) => phrase.font))]
        const stacks = await loadFonts(fontKeys)
        if (cancelled) return
        setStatus('Growing the flower…')
        await new Promise((resolve) => requestAnimationFrame(resolve))
        const atlas = buildAtlas(languages, stacks)
        const t0 = performance.now()
        const flower = buildFlower(atlas.entries, { density: small ? 0.4 : 1 })
        console.info(`[flower] ${flower.count} sentences · ${flower.languages} languages · ${(performance.now() - t0) | 0} ms`)
        if (!cancelled) setData({ atlas, flower })
      } catch (cause) {
        console.error('[flower] failed to initialize', cause)
        if (!cancelled) setError(cause instanceof Error ? cause.message : String(cause))
      }
    }
    initialize()
    const onKey = (e) => (e.key === 'r' || e.key === 'R') && setPlayId((n) => n + 1)
    window.addEventListener('keydown', onKey)
    return () => {
      cancelled = true
      window.removeEventListener('keydown', onKey)
    }
  }, [small])

  return (
    <>
      {!data && (
        <div className="status" role={error ? 'alert' : 'status'}>
          {error ? 'The flower could not load. Please refresh and try a browser with WebGL support.' : status}
        </div>
      )}
      <Canvas
        fallback={<CanvasFallback />}
        dpr={small ? [1, 1.5] : [1, 2]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
      >
        {data && <Experience key={playId} atlas={data.atlas} flower={data.flower} playId={playId} />}
      </Canvas>
    </>
  )
}
