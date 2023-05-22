import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from '../../pages/movie/MoviePage.module.css'

function ReturnButton() {
  return (
    <div>
      <NavLink to="/movies">
        <button className={styles.button_return} type="button">
          &lArr;
        </button>
      </NavLink>
    </div>
  )
}

export default ReturnButton
