import ProjectGrid from './ProjectGrid'
import { SplitLines } from './Reveal'
import SecBar from './SecBar'

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <SecBar n="01" name="Work" right="Featured projects" />
          <SplitLines className="display" lines={['Websites & stores', 'I\u2019ve built']} />
          <p className="lead head-note">A small selection from 400+ projects delivered. New work is added regularly.</p>
        </div>
        <ProjectGrid limit={6} compact showAllLink />
      </div>
    </section>
  )
}
