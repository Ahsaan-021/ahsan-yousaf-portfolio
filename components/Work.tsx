import ProjectGrid from './ProjectGrid'
import { PROJECTS } from '@/lib/data'
import { SplitLines } from './Reveal'

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <p className="label"><span className="dot" /> Selected work</p>
          <SplitLines className="display" lines={['Websites & stores', <>I&apos;ve <em>built</em> <sup className="sup">({PROJECTS.length})</sup></>]} />
        </div>
        <ProjectGrid limit={6} showAllLink />
      </div>
    </section>
  )
}
