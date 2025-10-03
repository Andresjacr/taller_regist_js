# 📒 Agenda de Contactos

Este proyecto es una aplicación web sencilla para gestionar **compañías** y sus **sucursales**, utilizando `json-server` como API falsa para persistir la información.

---

## 🚀 Tecnologías usadas

- **HTML5**
- **CSS3**
- **JavaScript (ES Modules)**
- **json-server** (para simular una API REST)

---

## 📂 Estructura del proyecto

agendacontactos/
│── index.html # Página principal
│
├── css/
│ └── style.css # Estilos de la aplicación
│
├── js/
│ ├── app.js # Lógica principal
│ ├── apis/
│ │ └── dataApi.js # Manejo de datos (API / mock)
│ └── components/
│ └── companyComponent.js # Renderizado de compañías
│
└── db.json # Base de datos para json-server

yaml
Copiar código

---

## ⚙️ Instalación y uso

1. Clona este repositorio o descomprime el `.zip`:

```bash
git clone https://github.com/tuusuario/agendacontactos.git
cd agendacontactos
Instala json-server si aún no lo tienes:

bash
Copiar código
npm install -g json-server
Inicia el servidor con el archivo db.json:

bash
Copiar código
json-server --watch db.json --port 3000
Esto levantará un servidor en:

arduino
Copiar código
http://localhost:3000
Abre index.html en tu navegador para interactuar con la aplicación.

🛠️ Funcionalidades
Seleccionar País → Región → Ciudad con selects dependientes.

Crear nuevas compañías.

Agregar sucursales a las compañías.

Listado dinámico de compañías y sus sucursales.

📌 Próximas mejoras
Editar y eliminar compañías / sucursales.

Validaciones en formularios.

Mejor diseño y experiencia de usuario.

Conexión a una API real.
