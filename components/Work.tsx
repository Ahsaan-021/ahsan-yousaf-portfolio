import ProjectGrid from './ProjectGrid'
import { SplitLines } from './Reveal'

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <p className="label"><span className="dot" /> Featured work</p>
          <SplitLines className="display" lines={['Websites & stores', <>I&apos;ve <em>built</em></>]} />
          <p className="lead head-note">A small selection from 400+ projects delivered. New work is added regularly.</p>
        </div>
        <ProjectGrid limit={6} compact showAllLink />
      </div>
    </section>
  )
}
