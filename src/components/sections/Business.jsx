import React, { useState } from 'react'
import './Business.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
const businesses = [
  { en: 'Horsehair', img: '/images/biz-1.png' },
  { en: 'Cotton', img: '/images/biz-2.png' },
  { en: 'Wool', img: '/images/biz-4.png' },
  { en: 'Flax', img: '/images/biz-3.png' },
  { en: 'Pine', img: '/images/biz-5.png' },
]

const Business = () => {
  const { t } = useTranslation()
  const texts = t('business.items', { returnObjects: true })
  const [activeIndex,setActiveIndex]=useState(1)
  return (
    <section className='section gray business' id='business'>
      <div className="inner">

        <SectionTitle
          eyebrow="BUSINESS"
          title={t('business.title')}
          linkText={t('business.link')}
          linkClass='sm'
        />
        <ul className="cards">
          {businesses.map((item, index) => (
            <li 
            className={index==activeIndex? 'active':''}
            onMouseEnter={()=>setActiveIndex(index)}
            key={item.en}>
              
              <img src={item.img} alt={item.en} />
              <span className="num">
                {String(index+1).padStart(2,'0')}
              </span>
              <span className='icon'/>
              <div className="text">
                <p>{item.en}</p>
                <h3>{texts[index].name}</h3>
                <p className="desc">
                  {texts[index].desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business