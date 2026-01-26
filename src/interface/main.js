import { Country } from "../domain/country.js";
import { CountryList } from "../domain/countrylist.js";

const btnAdd = document.getElementById("btn-add");
const inpName = document.getElementById("inp-name");
const inpCapital = document.getElementById("inp-capital");

const mainCountryList = new CountryList();

if (btnAdd) {
  btnAdd.addEventListener("click", () => {
    const countriesErrorContainer = document.getElementById(
      "add-countries-error",
    );
    const countriesError = document.getElementById("add-countries-error-msg");

    const nombre = inpName.value.trim();
    const detalle = inpCapital.value.trim();

    const newCountry = new Country(nombre);
    newCountry.setCapital(detalle);

    try {
      mainCountryList.add(newCountry);

      clearInputs();
      countriesErrorContainer.classList.add("d-none");
      renderCountryList();
      appendAlert(
        `${newCountry.getNombre()} agregado correctamente a la simulación.`,
        "success",
      );

      window.location.href = "trade.html";
    } catch (error) {
      countriesErrorContainer.classList.remove("d-none");
      countriesError.innerText = error.message || error;
    }
  });
}

function clearInputs() {
  if (inpName) inpName.value = "";
  if (inpCapital) inpCapital.value = "";
  if (inpName) inpName.focus();
}

function renderCountryList() {
  const countriesList = document.getElementById("countries-list");
  const countriesContainer = document.getElementById("countries");
  const emptyList = document.getElementById("empty-list");

  const allCountries = mainCountryList.getCountries();

  countriesList.innerHTML = "";

  if (allCountries.length === 0) {
    emptyList.classList.remove("d-none");
    countriesContainer.classList.add("d-none");
    return;
  }

  emptyList.classList.add("d-none");
  countriesContainer.classList.remove("d-none");

  allCountries.forEach((country) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.innerText = country.toString();
    countriesList.appendChild(li);
  });
}

if (inpCapital && btnAdd) {
  inpCapital.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      btnAdd.click();
    }
  });
}

const alertPlaceholder = document.getElementById("alerts");

function appendAlert(message, type) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible pe-4" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>",
  ].join("");

  if (alertPlaceholder) {
    alertPlaceholder.append(wrapper);
  } else {
    console.log(type.toUpperCase() + ": " + message);
  }
}

const btnResetSimulator = document.getElementById("btn-reset-simulator");

if (btnResetSimulator) {
  btnResetSimulator.addEventListener("click", () => {
    // eslint-disable-next-line no-alert
    const confirmar = window.confirm(
      "¿Seguro que querés reiniciar el simulador? Se perderán saldo, posiciones e historial.",
    );
    if (!confirmar) return;

    localStorage.removeItem("simAccount");
    localStorage.removeItem("initialSimBalance");
    localStorage.removeItem("orderRequest");
    localStorage.removeItem("selectedInstrument");

    localStorage.removeItem("user");
    localStorage.removeItem("preRegName");

    window.location.reload();
  });
}
