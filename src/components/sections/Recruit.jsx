
import React from 'react'
import Button from '../common/Button'
import { useTranslation } from 'react-i18next'
import './Recruit.css'

const Recruit = () => {
  const { t } = useTranslation()

  return (
    <section className='section recruit' id='recruit'>
      <div className="recruit-bg">
        <img
          src="/images/Recruit-1.jpg"
          alt="Hästens craftsmanship"
        />
      </div>

      <div className="inner recruit-content">
        <h2>{t('recruit.title')}</h2>
        <p>{t('recruit.desc')}</p>

        <div className="buttons">
          <Button className='white'>
            {t('recruit.careers')}
          </Button>
          <Button className="line">
            {t('recruit.contact')}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Recruit
