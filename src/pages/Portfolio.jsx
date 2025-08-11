import { useMemo, useState } from 'react'
import Lightbox from '../components/Lightbox'

const CATEGORIES = ['All','Web','AI','Data/BI','Other']
const ITEMS = [
  { id:1, src:'/projects/p1.jpg', title:'News App', cat:'AI' },
  { id:2, src:'/projects/p2.jpg', title:'Sentiment Analyzer', cat:'AI' },
  { id:3, src:'/projects/p3.jpg', title:'Weather App', cat:'AI' },
  { id:4, src:'/projects/p4.jpg', title:'Car rental App', cat:'AI' },
  { id:5, src:'/projects/p5.jpg', title:'Alternate-credit-evaluation-tool-for-farmers', cat:'Web' },
]

export default function Portfolio(){
  const [active, setActive] = useState('All')
  const [light, setLight] = useState(null)
  const filtered = useMemo(() => active==='All' ? ITEMS : ITEMS.filter(i=>i.cat===active), [active])

  return (
    <section className="portfolio">
      <div className="container">
        <div className="section-head">
          <h2>Portfolio</h2>
          <p className="muted">Curated projects and visuals.</p>
        </div>

        <div className="tabs">
          {CATEGORIES.map(c=>(
            <button key={c} className={`tab ${c===active?'active':''}`} onClick={()=>setActive(c)}>{c}</button>
          ))}
        </div>

        <div className="masonry">
          {filtered.map(i=>(
            <figure key={i.id} className="card" onClick={()=>setLight(i)}>
              <img src={i.src} alt={i.title} loading="lazy" />
              <figcaption>{i.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {light && (
        <div className="lightbox" onClick={()=>setLight(null)}>
          <img src={light.src} alt={light.title} onClick={e=>e.stopPropagation()} />
          <button className="lightbox-close" onClick={()=>setLight(null)} aria-label="Close">×</button>
        </div>
      )}
    </section>
  )
}
