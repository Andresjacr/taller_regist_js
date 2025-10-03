import { getBranches, deleteBranch } from "/Apis/branch/branchApi.js"

export class LstBranch extends HTMLElement {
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
          Listado de Sucursales
        </div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Número Comercial</th>
                <th>Dirección</th>
                <th>Email</th>
                <th>Contacto</th>
                <th>Teléfono</th>
                <th>Ciudad ID</th>
                <th>Empresa ID</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="branchTableBody">
              <tr><td colspan="9">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>     
    `

    await this.loadBranches()
  }

  async loadBranches() {
    const branches = await getBranches()
    const tbody = this.querySelector("#branchTableBody")

    if (branches && branches.length > 0) {
      tbody.innerHTML = branches
        .map(
          (branch) => `
        <tr>
          <td>${branch.id}</td>
          <td>${branch.numberComercial}</td>
          <td>${branch.Address}</td>
          <td>${branch.email}</td>
          <td>${branch.contact_name}</td>
          <td>${branch.Phone}</td>
          <td>${branch.CityId}</td>
          <td>${branch.CompanyId}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="this.getRootNode().host.deleteBranch(${branch.id})">Eliminar</button>
          </td>
        </tr>
      `,
        )
        .join("")
    } else {
      tbody.innerHTML = '<tr><td colspan="9">No hay sucursales registradas</td></tr>'
    }
  }

  async deleteBranch(id) {
    if (confirm("¿Está seguro de eliminar esta sucursal?")) {
      const response = await deleteBranch(id)
      if (response.status === 200) {
        alert("Sucursal eliminada exitosamente")
        await this.loadBranches()
      } else {
        alert("Error al eliminar la sucursal")
      }
    }
  }
}

customElements.define("lst-branch", LstBranch)
