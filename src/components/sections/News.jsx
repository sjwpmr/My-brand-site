import React, { useRef, useState } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'

const news = [
  { type: 'personal', img: '/images/news-1.jpg' },
  { type: 'headboard', img: '/images/news-5.jpg' },
  { type: 'wooden', img: '/images/news-4.jpg' },
  { type: 'kids', img: '/images/news-3.jpg' },
  { type: 'bedding', img: '/images/news-2.jpg' },
]

const track = [...news, ...news]
const MAX_STEP = 2 // 한 번 드래그로 넘어가는 최대 칸 수

const News = () => {
  const { t } = useTranslation()
  const { goNext, goPrev, getOffset } = useLoopSlider(track.length)

  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [lastMove, setLastMove] = useState(0) // 방금 몇 칸 움직였는지 (+다음, -이전)
  const startX = useRef(null)
  const stepWidth = useRef(0) // 카드 한 칸 너비 (카드 + 간격)

  const move = (count) => {
    setLastMove(count)
    for (let i = 0; i < Math.abs(count); i++) {
      if (count > 0) goNext()
      else goPrev()
    }
  }

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    const list = e.currentTarget
    stepWidth.current = list.firstElementChild.offsetWidth + parseFloat(getComputedStyle(list).columnGap)
    startX.current = e.clientX
    list.setPointerCapture(e.pointerId)
    setIsDragging(true)
  }

  const onPointerMove = (e) => {
    if (startX.current === null) return
    const limit = stepWidth.current * MAX_STEP
    setDragX(Math.max(-limit, Math.min(limit, e.clientX - startX.current)))
  }

  const endDrag = (distance) => {
    startX.current = null
    setIsDragging(false)
    setDragX(0)

    // 40px 미만으로 움직이면 제자리
    if (Math.abs(distance) < 40) {
      setLastMove(0)
      return
    }
    const count = Math.min(MAX_STEP, Math.max(1, Math.round(Math.abs(distance) / stepWidth.current)))
    move(distance < 0 ? count : -count)
  }

  const onPointerUp = (e) => {
    if (startX.current !== null) endDrag(e.clientX - startX.current)
  }

  return (
    <section className='section news' id='news'>
      <div className="inner">
        <SectionTitle
          eyebrow="ACCESSORIES"
          title={t('news.title')}
          linkText={t('news.link')}
          linkClass="sm"
        />

        <div className="viewport">
          <ul
            className={isDragging ? 'cards dragging' : 'cards'}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => endDrag(0)}
          >
            {track.map((item, index) => {
              const offset = getOffset(index)
              // 반대편 끝으로 순간이동하는 카드는 애니메이션 끄기
              const before = offset + lastMove
              const wrapped = before > track.length / 2 || before <= -track.length / 2

              return (
                <li
                  key={index}
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px) + ${dragX}px))`,
                    transition: isDragging || wrapped ? 'none' : undefined,
                  }}
                >
                  <img src={item.img} alt={t(`news.types.${item.type}`)} draggable={false} />

                  <div className="overlay">
                    <h3>{t(`news.types.${item.type}`)}</h3>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="arrows">
            <button type="button" onClick={() => move(-1)} aria-label={t('common.prev')}>←</button>
            <button type="button" onClick={() => move(1)} aria-label={t('common.next')}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default News
