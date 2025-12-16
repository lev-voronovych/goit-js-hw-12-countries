import fetchCountries from './fetchCountries';
  const inputEl = document.querySelector(".input")
const countryListEl = document.querySelector(".country-list")
const infoEl = document.querySelector(".country-info")

inputEl.addEventListener('input', onSearch);

function clearMarkup() {
     countryListEl.innerHTML = '';
     infoEl.innerHTML = '';
}

function onSearch(e){
    let countryName = inputEl.value.trim()
        
        if(!countryName) {
            clearMarkup();
            return;
    }
     

    fetchCountries(countryName)
    .then(countries => {
        if (!countries) {
            return;
        }
        if (countries.length === 1) {
            renderCountryInfo(countries[0]);
        }
        else {
            renderCountriesList(countries);
        }
    })
        .catch(err => {
            clearMarkup();
            console.error(err)
    })
}


function renderCountriesList(countries) {
    console.log("renderCountriesList");
}

function renderCountryInfo(countries) {
  console.log('renderCountryInfo');
}




// countries = fetchCountries('ukraine');