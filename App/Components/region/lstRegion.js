import { getRegions, deleteRegion } from "/Apis/region/regionApi.js"

export class LstRegion extends HTMLElement {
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
          Listado de Regiones
        </div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>País ID</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="regionTableBody">
              <tr><td colspan="4">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>     
    `

    await this.loadRegions()
  }

  async loadRegions() {
    const regions = await getRegions()
    const tbody = this.querySelector("#regionTableBody")

    if (regions && regions.length > 0) {
      tbody.innerHTML = regions
        .map(
          (region) => `
        <tr>
          <td>${region.id}</td>
          <td>${region.name}</td>
          <td>${region.countryId}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="this.getRootNode().host.deleteRegion(${region.id})">Eliminar</button>
          </td>
        </tr>
      `,
        )
        .join("")
    } else {
      tbody.innerHTML = '<tr><td colspan="4">No hay regiones registradas</td></tr>'
    }
  }

  async deleteRegion(id) {
    if (confirm("¿Está seguro de eliminar esta región?")) {
      const response = await deleteRegion(id)
      if (response.status === 200) {
        alert("Región eliminada exitosamente")
        await this.loadRegions()
      } else {
        alert("Error al eliminar la región")
      }
    }
  }
}

customElements.define("lst-region", LstRegion)
