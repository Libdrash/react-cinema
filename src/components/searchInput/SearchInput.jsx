/* eslint-disable import/no-unresolved */
import PropTypes from 'prop-types'
import React from 'react'
import styles from './SearchInput.module.css'

function SearchInput(props) {
  const {
    search,
    onSetSearchValue,
    onClickFilterMovies,
    onPressKeyFilterMovies,
  } = props

  return (
    <div className={styles.searchInput}>
      <input
        onKeyDown={onPressKeyFilterMovies}
        value={search}
        onChange={onSetSearchValue}
        type="text"
        placeholder="Search movie . . . "
      />

      <button
        onKeyDown={onPressKeyFilterMovies}
        onClick={onClickFilterMovies}
        type="button"
      >
        Find
      </button>
    </div>
  )
}
SearchInput.propTypes = {
  search: PropTypes.string.isRequired,
  onSetSearchValue: PropTypes.func.isRequired,
  onClickFilterMovies: PropTypes.func.isRequired,
  onPressKeyFilterMovies: PropTypes.func.isRequired,
}

export default SearchInput
