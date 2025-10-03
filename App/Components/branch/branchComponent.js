import "/App/Components/branch/regBranch.js"
import "/App/Components/branch/lstBranch.js"

export class BranchComponent extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/branch/branchStyle.css";
      </style>
      <ul class="nav nav-tabs">
        <li class="nav-item">
          <a class="nav-link active mnubranch" aria-current="page" href="#" data-verocultar='["#regBranch",["#lstBranch"]]'>Registrar Sucursal</a>
        </li>
        <li class="nav-item">
          <a class="nav-link mnubranch" href="#" data-verocultar='["#lstBranch",["#regBranch"]]'>Listado de Sucursales</a>
        </li>
      </ul>
      <div class="container" id="regBranch" style="display:block;">
          <reg-branch></reg-branch>
      </div>
      <div class="container" id="lstBranch" style="display:none;">
          <lst-branch></lst-branch>
      </div>    
    `
    this.querySelectorAll(".mnubranch").forEach((val, id) => {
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

customElements.define("branch-component", BranchComponent)
