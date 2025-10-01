import './index.css'

const CountryCard = props => {
  const {countryDetails, onClickVisit} = props
  const {name, isVisited} = countryDetails

  const onClickVisitButton = () => onClickVisit(countryDetails)

  return (
    <li className="country-list-item">
      <p>{name}</p>
      {isVisited ? (
        <p className="visited-paragraph">Visited</p>
      ) : (
        <button
          type="button"
          className="visit-button"
          onClick={onClickVisitButton}
        >
          Visit
        </button>
      )}
    </li>
  )
}

export default CountryCard
