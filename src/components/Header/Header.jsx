import React from 'react'
import { NavLink } from 'react-router-dom'
import PropTypes from 'prop-types'
import SearchInput from '../searchInput/SearchInput'

function Header(props) {
  const {
    onClickHeader,
    onSetSearchValue,
    onPressKeyFilterMovies,
    onClickFilterMovies,
    search,
  } = props
  return (
    <header className="header">
      <NavLink onClick={onClickHeader} to="/movies">
        <h1>LOCinema</h1>
      </NavLink>
      <SearchInput
        onClickHeader={onClickHeader}
        onClickFilterMovies={onClickFilterMovies}
        search={search}
        onSetSearchValue={onSetSearchValue}
        onPressKeyFilterMovies={onPressKeyFilterMovies}
      />
    </header>
  )
}
Header.propTypes = {
  search: PropTypes.string.isRequired,
  onSetSearchValue: PropTypes.func.isRequired,
  onClickFilterMovies: PropTypes.func.isRequired,
  onPressKeyFilterMovies: PropTypes.func.isRequired,
  onClickHeader: PropTypes.func.isRequired,
}
export default Header
