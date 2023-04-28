import React from 'react'
import styles from './SearchInput.module.css'

function SearchInput() {
  //   const movies = props

  return (
    <div className={styles.searchInput}>
      <input type="text" placeholder="Search movie . . . " />
      <button type="button">#Find</button>
    </div>
  )
}
export default SearchInput
