import { postCompany } from "/Apis/company/companyApi.js"
import { getCities } from "/Apis/city/cityApi.js"

export class RegCompany extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  async render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/company/companyStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Registro de Empresa
        </div>
        <div class="card-body">
          <form id="formCompany">
            <div class="mb-3">
              <label for="companyName" class="form-label">Nombre de la Empresa</label>
              <input type="text" class="form-control" id="companyName" name="name" required>
            </div>
            <div class="mb-3">
              <label for="uniu" class="form-label">UNiu</label>
              <input type="text" class="form-control" id="uniu" name="UNiu" required>
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">Dirección</label>
              <input type="text" class="form-control" id="address" name="Address" required>
            </div>
            <div class="mb-3">
              <label for="cityId" class="form-label">Ciudad</label>
              <select class="form-control" id="cityId" name="CityId" required>
                <option value="">Seleccione una ciudad</option>
              </select>
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" name="email" required>
            </div>
            <button type="submit" class="btn btn-primary">Guardar</button>
          </form>
        </div>
      </div>     
    `

    await this.loadCities()

    this.querySelector("#formCompany").addEventListener("submit", async (e) => {
      e.preventDefault()
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)

      const response = await postCompany(data)
      if (response.status === 201) {
        alert("Empresa registrada exitosamente")
        e.target.reset()
      } else {
        alert("Error al registrar la empresa")
      }
    })
  }

  async loadCities() {
    const cities = await getCities()
    const select = this.querySelector("#cityId")

    if (cities && cities.length > 0) {
      cities.forEach((city) => {
        const option = document.createElement("option")
        option.value = city.id
        option.textContent = city.name
        select.appendChild(option)
      })
    }
  }
}

customElements.define("reg-company", RegCompany)
