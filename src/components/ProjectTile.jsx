import { Link } from 'react-router-dom'
import { FadeUp, Picture } from './Motion'

export default function ProjectTile({ p, ratio = '4 / 5', delay = 0 }) {
  return (
    <FadeUp className="tile" delay={delay}>
      <Link to={`/work/${p.slug}`} className="tile-link">
        <div className="tile-media">
          <Picture src={p.image} alt="" ratio={ratio} parallax={0.08} />
        </div>
        <div className="tile-meta">
          <h3 className="tile-title">{p.title}</h3>
          <span className="tile-num">{p.num}</span>
        </div>
        <p className="tile-sub">{p.area}</p>
      </Link>
    </FadeUp>
  )
}
