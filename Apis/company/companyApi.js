const URL_API = "http://localhost:3001"
const myHeaders = new Headers({
  "Content-Type": "application/json",
})

const getCompanies = async () => {
  try {
    const respuesta = await fetch(`${URL_API}/companies`)
    if (respuesta.status === 200) {
      const datos = await respuesta.json()
      return datos
    } else if (respuesta.status === 401) {
      console.log("La url no es correcta")
    } else if (respuesta.status === 404) {
      console.log("La empresa no existe")
    } else {
      console.log("Se presento un error en la peticion consulte al Administrador")
    }
  } catch (error) {
    console.log(error)
  }
}

const postCompany = async (datos) => {
  try {
    return await fetch(`${URL_API}/companies`, {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(datos),
    })
  } catch (error) {
    console.error("Error en la solicitud POST:", error.message)
  }
}

const patchCompany = async (datos, id) => {
  try {
    return await fetch(`${URL_API}/companies/${id}`, {
      method: "PATCH",
      headers: myHeaders,
      body: JSON.stringify(datos),
    })
  } catch (error) {
    console.error("Error en la solicitud PATCH:", error.message)
  }
}

const deleteCompany = async (id) => {
  try {
    return await fetch(`${URL_API}/companies/${id}`, {
      method: "DELETE",
      headers: myHeaders,
    })
  } catch (error) {
    console.error("Error en la solicitud DELETE:", error.message)
  }
}

export { getCompanies, postCompany, patchCompany, deleteCompany }
