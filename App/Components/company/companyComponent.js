import "/App/Components/company/regCompany.js"
import "/App/Components/company/lstCompany.js"

export class CompanyComponent extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/company/companyStyle.css";
      </style>
      <ul class="nav nav-tabs">
        <li class="nav-item">
          <a class="nav-link active mnucompany" aria-current="page" href="#" data-verocultar='["#regCompany",["#lstCompany"]]'>Registrar Empresa</a>
        </li>
        <li class="nav-item">
          <a class="nav-link mnucompany" href="#" data-verocultar='["#lstCompany",["#regCompany"]]'>Listado de Empresas</a>
        </li>
      </ul>
      <div class="container" id="regCompany" style="display:block;">
          <reg-company></reg-company>
      </div>
      <div class="container" id="lstCompany" style="display:none;">
          <lst-company></lst-company>
      </div>    
    `
    this.querySelectorAll(".mnucompany").forEach((val, id) => {
      val.addEventListener("click", (e) => {
        const data = JSON.parse(e.target.dataset.verocultar)
        const cardVer = document.querySelector(data[0])
        cardVer.style.display = "block"
        data[1].forEach((card) => {
          const cardActual = document.querySelector(card)
          cardActual.style.display = "none"
        })
        e.stopImmediatePropagation()
        e.preventDefault()
      })
    })
  }
}

customElements.define("company-component", CompanyComponent)
