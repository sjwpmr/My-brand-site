
import React, { useState, useEffect, useRef } from 'react'
import './Footer.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menuIds = ['about', 'business', 'about', 'sustain', 'projects', 'news', 'recruit']

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()
  const menus = t('footer.menus', { returnObjects: true })
  const familySites = t('footer.familySites', { returnObjects: true })
  const [showTop, setShowTop] = useState(false)

  // 스크롤 방향 감지
  useEffect(() => {
    let lastScrollY = window.scrollY

    const onScroll = () => {
      const currentScrollY = window.scrollY

      // 최상단에서는 숨김
      if (currentScrollY < 100) {
        setShowTop(false)
      }
      // 위로 스크롤하면 등장
      else if (currentScrollY < lastScrollY) {
        setShowTop(true)
      }
      // 아래로 스크롤하면 숨김
      else if (currentScrollY > lastScrollY) {
        setShowTop(false)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // TOP 버튼 클릭 시 최상단 이동
  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className='footer'>
      <div className="inner">
        <div className="top">
          <Logo />
          <div className={isOpen ? 'family open' : 'family'}>
            <button type='button' onClick={() => setIsOpen(!isOpen)}>
              FAMILY SITE <span className="arrow">⌄</span>
            </button>
            {isOpen && (
              <ul>
                {familySites.map((site) => (
                  <li key={site}>
                    <a href="#">{site}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ul className="fnb">
          {menus.map((menu, index) => (
            <li key={menu}>
              <a href={`#${menuIds[index]}`}>
                {menu}
              </a>
            </li>
          ))}
        </ul>

        <div className="bottom">
          <address>
            {t('footer.address')}
            <br />
            T. 02-000-0000 · E. contact@example.com
          </address>
          <div className="policy">
            <a href="#" className="strong">{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>
        </div>

        <p className="copy">
          {t('footer.copy')}
        </p>
      </div>

      <a
        href="#top"
        className={showTop ? 'top-btn show' : 'top-btn'}
        onClick={scrollToTop}
      >
        TOP
      </a>
    </footer>
  )
}

export default Footer
