import './index.css'

const VisitedCountryCard = props => {
  const {countryDetails, onClickRemove} = props
  const {name, imageUrl} = countryDetails

  const onClickRemoveButton = () => onClickRemove(countryDetails)

  return (
    <li className="visited-country-list-item">
      <div className="country-flag-image-container">
        <img src={imageUrl} alt="thumbnail" />
      </div>
      <div className="country-name-and-button-container">
        <p className="country-name">{name}</p>
        <button
          type="button"
          className="remove-country-button"
          onClick={onClickRemoveButton}
        >
          Remove
        </button>
      </div>
    </li>
  )
}

export default VisitedCountryCard
