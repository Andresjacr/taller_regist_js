import { postRegion } from "/Apis/region/regionApi.js"
import { getCountries } from "/Apis/country/countryApi.js"

export class RegRegion extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  async render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/region/regionStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Registro de Región
        </div>
        <div class="card-body">
          <form id="formRegion">
            <div class="mb-3">
              <label for="regionName" class="form-label">Nombre de la Región</label>
              <input type="text" class="form-control" id="regionName" name="name" required>
            </div>
            <div class="mb-3">
              <label for="countryId" class="form-label">País</label>
              <select class="form-control" id="countryId" name="countryId" required>
                <option value="">Seleccione un país</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Guardar</button>
          </form>
        </div>
      </div>     
    `

    await this.loadCountries()

    this.querySelector("#formRegion").addEventListener("submit", async (e) => {
      e.preventDefault()
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)

      const response = await postRegion(data)
      if (response.status === 201) {
        alert("Región registrada exitosamente")
        e.target.reset()
      } else {
        alert("Error al registrar la región")
      }
    })
  }

  async loadCountries() {
    const countries = await getCountries()
    const select = this.querySelector("#countryId")

    if (countries && countries.length > 0) {
      countries.forEach((country) => {
        const option = document.createElement("option")
        option.value = country.id
        option.textContent = country.name
        select.appendChild(option)
      })
    }
  }
}

customElements.define("reg-region", RegRegion)
