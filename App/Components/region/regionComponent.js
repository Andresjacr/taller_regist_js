import "/App/Components/region/regRegion.js"
import "/App/Components/region/lstRegion.js"

export class RegionComponent extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/region/regionStyle.css";
      </style>
      <ul class="nav nav-tabs">
        <li class="nav-item">
          <a class="nav-link active mnuregion" aria-current="page" href="#" data-verocultar='["#regRegion",["#lstRegion"]]'>Registrar Región</a>
        </li>
        <li class="nav-item">
          <a class="nav-link mnuregion" href="#" data-verocultar='["#lstRegion",["#regRegion"]]'>Listado de Regiones</a>
        </li>
      </ul>
      <div class="container" id="regRegion" style="display:block;">
          <reg-region></reg-region>
      </div>
      <div class="container" id="lstRegion" style="display:none;">
          <lst-region></lst-region>
      </div>    
    `
    this.querySelectorAll(".mnuregion").forEach((val, id) => {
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

customElements.define("region-component", RegionComponent)
