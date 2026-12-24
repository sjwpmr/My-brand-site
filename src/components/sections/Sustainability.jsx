import React, { useEffect, useRef, useState } from 'react'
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
const DELAY = 4000

const Sustainability = () => {
  const { current, setCurrent, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })
  const [sliderRef, inView] = useInView(0.4)

  // 드래그
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const startX = useRef(null)

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('a')) return
    startX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
  }

  const onPointerMove = (e) => {
    if (startX.current === null) return
    setDragX(e.clientX - startX.current)
  }

  const endDrag = (distance) => {
    startX.current = null
    setIsDragging(false)
    setDragX(0)
    if (distance < -50) goNext()
    else if (distance > 50) goPrev()
  }

  const onPointerUp = (e) => {
    if (startX.current !== null) endDrag(e.clientX - startX.current)
  }

  useEffect(() => {
    if (!isPlaying || !inView || isDragging) return // 안 보이거나 드래그 중이면 타이머를 만들지 않음
    const timer = setInterval(goPrev, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, inView, current, isDragging])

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
          <ul
            className="slides"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => endDrag(0)}
          >
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w) + ${dragX}px), ${isCenter ? '0px' : 'var(--slide-y)'})`,
                    transition: isDragging || Math.abs(offset) > 2 ? 'none' : undefined,
                  }}
                >
                  <img src={slide.img} alt={title} draggable={false} />
                  <a href="#" className='label'>
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className='nav-wrap'>
            <button type='button' className='nav prev' onClick={goPrev} aria-label={t('common.prev')}>←</button>
            <button type='button' className='nav next' onClick={goNext} aria-label={t('common.next')}>→</button>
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
