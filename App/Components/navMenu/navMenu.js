export class NavMenu extends HTMLElement {
  constructor() {
    super()
    this.render()
  }
  render() {
    this.innerHTML = /* html */ `
        <style rel="stylesheet">
          @import "./App/Components/navMenu/menuStyle.css";
        </style>
          <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
              <a class="navbar-brand" href="#">Sistema de Gestión</a>
              <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["country"]'>Países</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["region"]'>Regiones</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["city"]'>Ciudades</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["company"]'>Empresas</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["branch"]'>Sucursales</a>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link" href="#" data-verocultar='["c"]'>Contactos</a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>        
        `
    this.querySelectorAll(".nav-link").forEach((val, id) => {
      val.addEventListener("click", (e) => {
        const data = JSON.parse(e.target.dataset.verocultar)
        const mainContent = document.querySelector("#mainContent")
        mainContent.innerHTML = ""
        switch (data[0]) {
          case "country":
            mainContent.innerHTML = "<country-component></country-component>"
            break
          case "region":
            mainContent.innerHTML = "<region-component></region-component>"
            break
          case "city":
            mainContent.innerHTML = "<city-component></city-component>"
            break
          case "company":
            mainContent.innerHTML = "<company-component></company-component>"
            break
          case "branch":
            mainContent.innerHTML = "<branch-component></branch-component>"
            break
          case "c":
            mainContent.innerHTML = "<contacto-component></contacto-component>"
            break
        }
        e.stopImmediatePropagation()
        e.preventDefault()
      })
    })
  }
}
customElements.define("nav-menu", NavMenu)
