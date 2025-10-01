import {Component} from 'react'

import CountryCard from '../CountryCard'
import VisitedCountryCard from '../VisitedCountryCard'

import './index.css'

class CountriesList extends Component {
  state = {countriesList: []}

  componentDidMount() {
    const {initialCountriesList} = this.props
    this.setState({countriesList: initialCountriesList})
  }

  onClickVisit = countryDetails => {
    const {countriesList} = this.state
    const newCountriesList = countriesList.map(country => {
      if (country.id === countryDetails.id) {
        return {...countryDetails, isVisited: true}
      }
      return country
    })

    this.setState({
      countriesList: newCountriesList,
    })
  }

  renderCountriesList = () => {
    const {countriesList} = this.state

    return (
      <ul className="countries-list-container">
        <h1 className="countries-list-heading">Countries</h1>
        {countriesList.map(eachCountry =>
          eachCountry.isVisited === false ? (
            <CountryCard
              key={eachCountry.id}
              countryDetails={eachCountry}
              onClickVisit={this.onClickVisit}
            />
          ) : (
            <CountryCard
              key={eachCountry.id}
              countryDetails={eachCountry}
              onClickVisit={this.onClickVisit}
            />
          ),
        )}
      </ul>
    )
  }

  onClickRemove = removedCountry => {
    const {countriesList} = this.state

    const newCountriesList = countriesList.map(country => {
      if (removedCountry.id === country.id) {
        return {...country, isVisited: false}
      }
      return country
    })

    this.setState({
      countriesList: newCountriesList,
    })
  }

  renderVisitedCountriesList = () => {
    const {countriesList} = this.state
    return (
      <>
        <h1 className="visited-country-list-heading">Visited Countries</h1>
        <ul className="visited-countries-list-container">
          {countriesList.some(country => country.isVisited === true) ? (
            countriesList.map(
              country =>
                country.isVisited === true && (
                  <VisitedCountryCard
                    onClickRemove={this.onClickRemove}
                    countryDetails={country}
                    key={country.id}
                  />
                ),
            )
          ) : (
            <p>No Countries Visited Yet</p>
          )}
          {}
        </ul>
      </>
    )
  }

  render() {
    return (
      <div className="bg-container">
        <div className="inner-container">
          {this.renderCountriesList()}
          {this.renderVisitedCountriesList()}
        </div>
      </div>
    )
  }
}

export default CountriesList
