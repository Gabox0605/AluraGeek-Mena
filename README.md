# 🎮 AluraGeek - Challenge Alura Latam

¡Bienvenido a **AluraGeek**! Este es un proyecto desarrollado como parte del desafío de Alura Latam. Es una aplicación E-commerce funcional que permite gestionar productos (Agregar, Visualizar y Eliminar) conectándose a una API simulada.

## 🚀 Características

- **Visualización Dinámica:** Los productos se cargan directamente desde una base de datos local (`db.json`).
- **Gestión de Productos:** Puedes agregar nuevos productos mediante un formulario y eliminarlos en tiempo real.
- **Diseño Responsivo:** Adaptado para dispositivos móviles y escritorio.
- **Interfaz Gamer:** Estética inspirada en el mundo geek con fuentes retro y colores vibrantes.

## 🛠️ Tecnologías Utilizadas

* **HTML5** - Estructura del sitio.
* **CSS3** - Estilos personalizados con variables y Flexbox/Grid.
* **JavaScript (ES6+)** - Lógica de manipulación del DOM y consumo de API (Fetch).
* **JSON Server** - Simulación de una API REST para persistencia de datos.

## 📦 Instalación y Uso

Para ejecutar este proyecto localmente, sigue estos pasos:

1.  **Clona el repositorio:**
    ```bash
    git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO.git](https://github.com/TU_USUARIO/TU_REPOSITORIO.git)
    ```

2.  **Instala las dependencias (si aplica):**
    ```bash
    npm install
    ```

3.  **Inicia el Servidor de la API:**
    Asegúrate de tener instalado [JSON Server](https://www.npmjs.com/package/json-server). Ejecuta el siguiente comando en tu terminal:
    ```bash
    npx json-server --watch db.json --port 3001
    ```

4.  **Abre el proyecto:**
    Usa la extensión **Live Server** en VS Code para abrir el archivo `index.html`.

## 🎨 Paleta de Colores
- **Primario:** `#5D04D9` (Morado AluraGeek)
- **Hover:** `#9303A6`
- **Fondo:** `#E5E5E5`

## 🛠️ Próximas Mejoras
- [ ] Implementar un sistema de autenticación real (Login/Registro).
- [ ] Añadir un Modal para la confirmación de eliminación de productos.
- [ ] Integrar una barra de búsqueda para filtrar productos por nombre.

## ✒️ Autor

Desarrollado por **Juan Gabriel Mena** - *2026 Alura Latam*