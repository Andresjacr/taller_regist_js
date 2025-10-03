import { postCountry } from "/Apis/country/countryApi.js"

export class RegCountry extends HTMLElement {
  constructor() {
    super()
    this.render()
  }

  render() {
    this.innerHTML = /* html */ `
      <style rel="stylesheet">
        @import "./App/Components/country/countryStyle.css";
      </style>
      <div class="card mt-3">
        <div class="card-header">
          Registro de País
        </div>
        <div class="card-body">
          <form id="formCountry">
            <div class="mb-3">
              <label for="countryName" class="form-label">Nombre del País</label>
              <input type="text" class="form-control" id="countryName" name="name" required>
            </div>
            <button type="submit" class="btn btn-primary">Guardar</button>
          </form>
        </div>
      </div>     
    `

    this.querySelector("#formCountry").addEventListener("submit", async (e) => {
      e.preventDefault()
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)

      const response = await postCountry(data)
      if (response.status === 201) {
        alert("País registrado exitosamente")
        e.target.reset()
      } else {
        alert("Error al registrar el país")
      }
    })
  }
}

customElements.define("reg-country", RegCountry)
