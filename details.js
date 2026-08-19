

const params = new URLSearchParams(window.location.search);

const countryName = params.get("country");

const countryDetails = document.querySelector("#country-details");
const borderCountriesContainer = document.querySelector("#border-countries");
const themeToggle = document.querySelector("#theme-toggle");


themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

const backButton = document.querySelector("#back-button");
backButton.addEventListener("click", () => {
    window.history.back();
})

console.log("Country selected:", countryName);


fetch("./data.json")
    .then(response => response.json())
    .then(data => {
        const country = data.find(
            country => country.name === countryName
        );

        console.log("Borders:", country.borders);
        
        const borderCountries = country.borders?.map(borderCode => {
            return data.find(country => country.alpha3Code === borderCode);
        });


        borderCountriesContainer.innerHTML = `
            <h3>Border Countries:</h3>
            <div class="border-buttons">
                ${borderCountries?.map(borderCountry => `
                    <button
                        class="border-button"
                        data-country="${borderCountry.name}"
                    >
                        ${borderCountry.name}
                    </button>
                `).join("") || "None"}
        </div>           
    `;

    document.querySelectorAll(".border-button").forEach(button => {
        button.addEventListener("click", () => {
            const selectedCountry = button.dataset.country;

            window.location.href = `details.html?country=${encodeURIComponent(selectedCountry)}`;
        });
    });

        countryDetails.innerHTML = `
        <img 
            class="detail-flag"
            src="${country.flags.png}" 
            alt="Flag of ${country.name}"
        >

        <div class="detail-info">
            <h2>${country.name}</h2>
            <div class="detail-columns">

                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region: </strong> ${country.region}</p>
                <p><strong>Sub Region: </strong> ${country.subregion}</p>
                <p><strong>Capital: </strong> ${country.capital} </p>
            </div>

            <div>
                <p><strong>Top Level Domain:</strong> ${country.topLevelDomain}</p>
                <p><strong>Currencies:</strong> ${country.currencies?.map(currency => currency.name).join(", ") || "N/A"}</p>
                <p><strong>Languages:</strong> ${country.languages?.map(language => language.name).join(", ") || "N/A"}</p>
            </div>
        </div>
        `;

    })
    .catch(error => {
        console.error("Error:", error);
    });