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

  const handlePressKeyButtonAndInput = (event) => {
    if (event.keyCode === 13) {
      handlePressKeyFilterMovies()
    }
  }

  return (
    <div className={styles.searchInput}>
      <input
        onKeyDown={handlePressKeyButtonAndInput}
        value={search}
        onChange={handleSetSearchValue}
        type="text"
        placeholder="Search movie . . . "
      />

      <button
        onKeyDown={handlePressKeyButtonAndInput}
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
