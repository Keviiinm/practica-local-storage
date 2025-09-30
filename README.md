Gestor de Cursos - Proyecto LocalStorage

Descripción del Proyecto

Esta aplicación web permite gestionar información de cursos académicos de manera simple y eficiente. Los usuarios pueden crear, visualizar y eliminar cursos utilizando el almacenamiento local del navegador para mantener la información persistente entre sesiones.

Funcionalidades Principales -Gestión de Cursos

Crear nuevos cursos con información completa: nombre del curso, profesor, precio, ciudad y cupo disponible
Validación automática de campos obligatorios para garantizar datos completos
Visualización formateada de la información del curso con presentación clara
Eliminación simple de cursos almacenados
Persistencia de Datos
Almacenamiento seguro en LocalStorage del navegador
Carga automática de datos al iniciar la aplicación
Mantenimiento de la información entre sesiones sin necesidad de base de datos externa
Eliminación completa de datos cuando se requiere

Tecnologías Utilizadas

HTML5 para la estructura semántica de la aplicación.
CSS3 para los estilos y diseño visual.
JavaScript ES6+ para la lógica de programación.
LocalStorage API para el almacenamiento persistente.
JSON para el formato de intercambio de datos.

Instrucciones de Uso
Agregar un Curso
Complete el formulario con todos los campos solicitados: nombre del curso, profesor encargado, precio del curso, ciudad donde se imparte y cupo máximo de estudiantes. Presione enviar para guardar la información.
Visualizar Curso Guardado
Al recargar la página, el curso almacenado se cargará automáticamente y se mostrará en la sección designada con un formato legible y organizado.

Eliminar Curso Existente
Utilice el botón de borrado para eliminar permanentemente el curso almacenado, limpiando tanto el almacenamiento local como la visualización en pantalla.
Características Técnicas
Validación completa de formularios con verificación de campos obligatorios
Persistencia de datos mediante LocalStorage del navegador
Manejo de eventos para interacción del usuario
Manipulación dinámica del DOM para actualización de contenido

Formateo especial de texto para presentación clara de información

Estructura del Proyecto
El proyecto está compuesto por tres archivos principales: el archivo HTML con la estructura de la aplicación, el archivo CSS con los estilos visuales y el archivo JavaScript con la lógica funcional que incluye el manejo del LocalStorage y la interacción con el usuario.
