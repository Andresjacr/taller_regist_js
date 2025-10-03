import { getCities, deleteCity } from "/Apis/city/cityApi.js"

export class LstCity extends HTMLElement {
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
          Listado de Ciudades
        </div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Región ID</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cityTableBody">
              <tr><td colspan="4">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>     
    `

    await this.loadCities()
  }

  async loadCities() {
    const cities = await getCities()
    const tbody = this.querySelector("#cityTableBody")

    if (cities && cities.length > 0) {
      tbody.innerHTML = cities
        .map(
          (city) => `
        <tr>
          <td>${city.id}</td>
          <td>${city.name}</td>
          <td>${city.RegionId}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="this.getRootNode().host.deleteCity(${city.id})">Eliminar</button>
          </td>
        </tr>
      `,
        )
        .join("")
    } else {
      tbody.innerHTML = '<tr><td colspan="4">No hay ciudades registradas</td></tr>'
    }
  }

  async deleteCity(id) {
    if (confirm("¿Está seguro de eliminar esta ciudad?")) {
      const response = await deleteCity(id)
      if (response.status === 200) {
        alert("Ciudad eliminada exitosamente")
        await this.loadCities()
      } else {
        alert("Error al eliminar la ciudad")
      }
    }
  }
}

customElements.define("lst-city", LstCity)
