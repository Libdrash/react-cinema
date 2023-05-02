import PropTypes from 'prop-types'
import React from 'react'
import styles from './SearchInput.module.css'

function SearchInput(props) {
  const { search, handleSetSearchValue, handleClickFilterMovies } = props

  return (
    <div className={styles.searchInput}>
      <input
        value={search}
        onChange={handleSetSearchValue}
        type="text"
        placeholder="Search movie . . . "
      />
      <button onClick={handleClickFilterMovies} type="button">
        Find
      </button>
    </div>
  )
}
SearchInput.propTypes = {
  search: PropTypes.string.isRequired,
  handleSetSearchValue: PropTypes.func.isRequired,
  handleClickFilterMovies: PropTypes.func.isRequired,
}

export default SearchInput
