import ScrollExpand from './ScrollExpand'
import { useMedia } from '../hooks'

/**
 * The scroll-to-full-screen photo used under the page heading on every
 * page except home: a small rounded frame with a title that opens to the
 * full screen as you scroll, then shows a short line over the photo.
 */
export default function PageExpand({ src, alt = '', title, kicker, line }) {
  // On phones a 46% frame is a thin strip, so start wider and shorter there.
  const narrow = useMedia('(max-width: 700px)')
  return (
    <section className="exp-expand">
      <ScrollExpand
        src={src}
        alt={alt}
        title={title}
        scrollHint="Scroll"
        startWidth={narrow ? 86 : 46}
        startHeight={narrow ? 60 : 56}
        startRadius={8}
        endRadius={0}
        mediaZoom={1.3}
        scrollDistance={narrow ? 0.7 : 1.1}
        holdDistance={narrow ? 0.12 : 0.3}
        smoothing={0}
        overlayScrim={0.55}
        useWindowScroll
      >
        {kicker && <p className="exp-expand-kicker">{kicker}</p>}
        {line && <p className="exp-expand-line">{line}</p>}
      </ScrollExpand>
    </section>
  )
}
