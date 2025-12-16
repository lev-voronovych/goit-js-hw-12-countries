const BASE_URL = "https://restcountries.com/v3.1/name/";


const fetchCountries = (searchQuery) => {
    fetch(BASE_URL + searchQuery)
      .then(response => {
        if (!response.ok) {
          throw new Error(response.status);
        }
        return response.json();
      })
      .then(data => {
          console.log(data);
          return data
      });
}

export default fetchCountries;

