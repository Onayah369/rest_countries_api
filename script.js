//https://api.restcountries.com/countries/v5?limit=25

const countriesContainer = document.querySelector("#countries-container");
const searchInput = document.querySelector("#country-search");
const regionFilter = document.querySelector("#region-filter");
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

console.log("JavaScript is running!");

fetch("./data.json") 
    .then(response => {
        console.log("Response received:", response);
        return response.json();
    })
    .then(data => {
            console.log(data);
            
            const countries = data;

            function displayCountries(countryList) {
                countriesContainer.innerHTML = "";
                countryList.forEach(country => {

                    const card = document.createElement("article");

                    card.addEventListener("click", () => {
                        window.location.href = `details.html?country=${encodeURIComponent(country.name)}`;
                    });

                card.classList.add("country-card");

                card.innerHTML = `
                    <img src="${country.flags.png}" alt=Flag of ${country.name}">

                    <div class="country-info">
                        <h2>${country.name}</h2>
                        <p>Population: ${country.population.toLocaleString()}</p>
                        <p>Region: ${country.region}</p>
                        <p>Capital: ${country.capital}</p>
                    </div>    
                `;

                countriesContainer.appendChild(card);

                    });
                }

                displayCountries(countries);

                function filterCountries() {
                    const searchTerm = searchInput.value.toLowerCase();
                    const selectedRegion = regionFilter.value;

                    const filteredCountries = countries.filter(country => {
                        const matchesSearch = country.name.toLowerCase().includes(searchTerm);
                        const matchesRegion = selectedRegion === "all" || country.region === selectedRegion;

                        return matchesSearch && matchesRegion;
                    });
                    displayCountries(filteredCountries);
                }

                searchInput.addEventListener("input", filterCountries);
                regionFilter.addEventListener("change", filterCountries);

    })
    .catch(error => {
        console.error("Error:", error);
    });