import { postCity } from "/Apis/city/cityApi.js"
import { getRegions } from "/Apis/region/regionApi.js"

export class RegCity extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  async render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/city/cityStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Registro de Ciudad
        </div>
        <div class="card-body">
          <form id="formCity">
            <div class="mb-3">
              <label for="cityName" class="form-label">Nombre de la Ciudad</label>
              <input type="text" class="form-control" id="cityName" name="name" required>
            </div>
            <div class="mb-3">
              <label for="regionId" class="form-label">Región</label>
              <select class="form-control" id="regionId" name="RegionId" required>
                <option value="">Seleccione una región</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Guardar</button>
          </form>
        </div>
      </div>     
    `

    await this.loadRegions()

    this.querySelector("#formCity").addEventListener("submit", async (e) => {
      e.preventDefault()
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)

      const response = await postCity(data)
      if (response.status === 201) {
        alert("Ciudad registrada exitosamente")
        e.target.reset()
      } else {
        alert("Error al registrar la ciudad")
      }
    })
  }

  async loadRegions() {
    const regions = await getRegions()
    const select = this.querySelector("#regionId")

    if (regions && regions.length > 0) {
      regions.forEach((region) => {
        const option = document.createElement("option")
        option.value = region.id
        option.textContent = region.name
        select.appendChild(option)
      })
    }
  }
}

customElements.define("reg-city", RegCity)
