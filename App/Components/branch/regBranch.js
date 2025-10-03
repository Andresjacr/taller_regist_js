import { postBranch } from "/Apis/branch/branchApi.js"
import { getCities } from "/Apis/city/cityApi.js"
import { getCompanies } from "/Apis/company/companyApi.js"

export class RegBranch extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  async render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/branch/branchStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Registro de Sucursal
        </div>
        <div class="card-body">
          <form id="formBranch">
            <div class="mb-3">
              <label for="numberComercial" class="form-label">Número Comercial</label>
              <input type="text" class="form-control" id="numberComercial" name="numberComercial" required>
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">Dirección</label>
              <input type="text" class="form-control" id="address" name="Address" required>
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" name="email" required>
            </div>
            <div class="mb-3">
              <label for="contactName" class="form-label">Nombre de Contacto</label>
              <input type="text" class="form-control" id="contactName" name="contact_name" required>
            </div>
            <div class="mb-3">
              <label for="phone" class="form-label">Teléfono</label>
              <input type="tel" class="form-control" id="phone" name="Phone" required>
            </div>
            <div class="mb-3">
              <label for="cityId" class="form-label">Ciudad</label>
              <select class="form-control" id="cityId" name="CityId" required>
                <option value="">Seleccione una ciudad</option>
              </select>
            </div>
            <div class="mb-3">
              <label for="companyId" class="form-label">Empresa</label>
              <select class="form-control" id="companyId" name="CompanyId" required>
                <option value="">Seleccione una empresa</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Guardar</button>
          </form>
        </div>
      </div>     
    `

    await this.loadCities()
    await this.loadCompanies()

    this.querySelector("#formBranch").addEventListener("submit", async (e) => {
      e.preventDefault()
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)

      const response = await postBranch(data)
      if (response.status === 201) {
        alert("Sucursal registrada exitosamente")
        e.target.reset()
      } else {
        alert("Error al registrar la sucursal")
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

  async loadCompanies() {
    const companies = await getCompanies()
    const select = this.querySelector("#companyId")

    if (companies && companies.length > 0) {
      companies.forEach((company) => {
        const option = document.createElement("option")
        option.value = company.id
        option.textContent = company.name
        select.appendChild(option)
      })
    }
  }
}

customElements.define("reg-branch", RegBranch)
