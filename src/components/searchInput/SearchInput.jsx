import PropTypes from 'prop-types'
import React from 'react'
import styles from './SearchInput.module.css'

function SearchInput(props) {
  const {
    search,
    handleSetSearchValue,
    handleClickFilterMovies,
    handlePressKeyFilterMovies,
  } = props

  return (
    <div className={styles.searchInput}>
      <input
        onKeyDown={handlePressKeyFilterMovies}
        value={search}
        onChange={handleSetSearchValue}
        type="text"
        placeholder="Search movie . . . "
      />

      <button
        onKeyDown={handlePressKeyFilterMovies}
        onClick={handleClickFilterMovies}
        type="button"
      >
        Find
      </button>
    </div>
  )
}
SearchInput.propTypes = {
  search: PropTypes.string.isRequired,
  handleSetSearchValue: PropTypes.func.isRequired,
  handleClickFilterMovies: PropTypes.func.isRequired,
  handlePressKeyFilterMovies: PropTypes.func.isRequired,
}

export default SearchInput
