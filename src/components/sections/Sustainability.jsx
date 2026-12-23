
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'
import useInView from '../../hooks/useInView'
import './Sustainability.css'

const slides = [
  { img: '/images/new-1.jpg' },
  { img: '/images/new-2.jpg' },
  { img: '/images/new-3.jpg' },
  { img: '/images/new-4.jpg' },
  { img: '/images/new-5.jpg' },
  { img: '/images/new-6.jpg' },
]


const track = [...slides, ...slides]

const SLIDE_W = 675
const DELAY = 4000




const Sustainability = () => {
  const { current, setCurrent, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })

  const [sliderRef, inView] = useInView(0.4)
  useEffect(() => {
    if (!isPlaying || !inView) return // 아직 안 왔으면 타이머를 만들지 않음
    const timer = setInterval(goPrev, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, inView, current])

  const goTo = (index) => {
    const other = index + slides.length
    const near = Math.abs(getOffset(index, current)) <= Math.abs(getOffset(other, current)) ? index : other

    setCurrent(near)
  }

  return (
    <section className='section sustain' id="sustain">
      <div className="inner">

        <SectionTitle
          eyebrow="CRAFTSMANSHIP"
          title={t('sustain.title', { returnObjects: true })}
        />
        <div className="slider" ref={sliderRef}>
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w)), ${isCenter ? '0px' : 'var(--slide-y)'})`,
                    transition: Math.abs(offset) > 2 ? 'none' : undefined,
                  }}

                >
                  <img src={slide.img} alt={title} />
                  <a href="#" className='label'>
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className='nav-wrap'>

          <button
            type='button'
            className='nav prev'
            onClick={goPrev}
            aria-label={t('common.prev')}
          >←</button>
          <button
            type='button'
            onClick={goNext}
            className='nav next'
            aria-label={t('common.next')}
          >→</button>
          <div className="pagination">
            {slides.map((_, index) => (
              <button key={index}
                className={index === current % slides.length ? 'dot active' : 'dot'}
                type='button'
                onClick={() => goTo(index)}
                aria-label={t('sustain.goTo', { num: index + 1 })}
              />
            ))}
            <button type='button' className='pause'
              aria-label={isPlaying ? t('common.pause') : t('common.play')}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '❚❚' : '▶'}

            </button>
          </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Sustainability