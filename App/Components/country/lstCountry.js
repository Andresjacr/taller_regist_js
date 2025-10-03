import { getCountries, deleteCountry } from "/Apis/country/countryApi.js"

export class LstCountry extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  async render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/country/countryStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Listado de Países
        </div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="countryTableBody">
              <tr><td colspan="3">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>     
    `

    await this.loadCountries()
  }

  async loadCountries() {
    const countries = await getCountries()
    const tbody = this.querySelector("#countryTableBody")

    if (countries && countries.length > 0) {
      tbody.innerHTML = countries
        .map(
          (country) => `
        <tr>
          <td>${country.id}</td>
          <td>${country.name}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="this.getRootNode().host.deleteCountry(${country.id})">Eliminar</button>
          </td>
        </tr>
      `,
        )
        .join("")
    } else {
      tbody.innerHTML = '<tr><td colspan="3">No hay países registrados</td></tr>'
    }
  }

  async deleteCountry(id) {
    if (confirm("¿Está seguro de eliminar este país?")) {
      const response = await deleteCountry(id)
      if (response.status === 200) {
        alert("País eliminado exitosamente")
        await this.loadCountries()
      } else {
        alert("Error al eliminar el país")
      }
    }
  }
}

customElements.define("lst-country", LstCountry)
