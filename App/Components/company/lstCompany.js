import { getCompanies, deleteCompany } from "/Apis/company/companyApi.js"

export class LstCompany extends HTMLElement {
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
          Listado de Empresas
        </div>
        <div class="card-body">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>UNiu</th>
                <th>Dirección</th>
                <th>Ciudad ID</th>
                <th>Email</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="companyTableBody">
              <tr><td colspan="7">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>     
    `

    await this.loadCompanies()
  }

  async loadCompanies() {
    const companies = await getCompanies()
    const tbody = this.querySelector("#companyTableBody")

    if (companies && companies.length > 0) {
      tbody.innerHTML = companies
        .map(
          (company) => `
        <tr>
          <td>${company.id}</td>
          <td>${company.name}</td>
          <td>${company.UNiu}</td>
          <td>${company.Address}</td>
          <td>${company.CityId}</td>
          <td>${company.email}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="this.getRootNode().host.deleteCompany(${company.id})">Eliminar</button>
          </td>
        </tr>
      `,
        )
        .join("")
    } else {
      tbody.innerHTML = '<tr><td colspan="7">No hay empresas registradas</td></tr>'
    }
  }

  async deleteCompany(id) {
    if (confirm("¿Está seguro de eliminar esta empresa?")) {
      const response = await deleteCompany(id)
      if (response.status === 200) {
        alert("Empresa eliminada exitosamente")
        await this.loadCompanies()
      } else {
        alert("Error al eliminar la empresa")
      }
    }
  }
}

customElements.define("lst-company", LstCompany)
