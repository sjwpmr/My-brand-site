import React from 'react'
import './Projects.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'
const projectImage = [
  { img: '/images/designer-1.jpg' },
  { img: '/images/designer-2.jpg' }
]

function ProjectRow({ item, img, reverse, buttonText }) {
  const [ref, inView] = useInView(0.3)
  const rowClass = ['row', reverse && 'reverse', inView && 'in-view'].filter(Boolean).join(' ')
  const descList = Array.isArray(item.desc) ? item.desc : [item.desc]
  return (
    <div ref={ref} className={rowClass}>
      {/* 이미지 : 제자리에서 opacity만, 마지막(0.9초)에 */}
      <div className="photo reveal fade" style={{ '--delay': '0.9s' }}>
        <img src={img} alt={item.name} />
        <p>{item.name} <small>{item.meta}</small></p>
      </div>
      <div className="desc">
        <h3 className="reveal">{item.title}</h3>
        <div className="desc-wrap">
          {descList.map((line, i) => (
            <p key={i} className="reveal" style={{ '--delay': `${0.3 + i * 0.1}s` }}>
              {line}
            </p>
          ))}
        </div>
        {/* 버튼은 hover transition이 있어서 div로 감싸서 등장 */}
        <div className="reveal" style={{ '--delay': '0.6s' }}>
          <Button>{buttonText}</Button>
        </div>
      </div>
    </div>
  )
}
const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })
  return (
    <section className='section gray projects' id='projects'>
      <div className="inner">

        <SectionTitle
          eyebrow="PROJECTS"
          title={t('projects.title')}
          linkText={t('projects.link')}
          linkClass='sm'
        />
        {projects.map((item, index) => (
          <ProjectRow
            key={index}
            item={item}
            img={projectImage[index].img}
            reverse={index % 2 === 1}
            buttonText={t('projects.button')}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects