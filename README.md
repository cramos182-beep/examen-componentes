# Examen Programación de Componentes - React & Cordova

**Autor:** César Ramos  
**Asignatura:** Programación de Componentes  

## Descripción del Proyecto
Aplicación web progresiva y móvil desarrollada con **React**, **React Bootstrap**, **Firebase** y empaquetada para Android mediante **Apache Cordova**. Integra tres módulos navegables desde una barra superior responsiva:

1. **Ejercicio 1 (Tienda y Carrito de Compras):** Implementación de componentes Padre e Hijo con comunicación mediante `props`, funciones *callback*, renderizado dinámico de listas con `.map()` y actualización de estado con `this.setState`.
2. **Ejercicio 2 (Formulario con Validación y Firestore):** Formulario controlado validado en tiempo real con `simple-react-validator` y almacenamiento persistente en la base de datos en la nube **Cloud Firestore**.
3. **Ejercicio 3 (Autenticación y Almacenamiento):** Registro e inicio de sesión de usuarios con **Firebase Authentication** (correo y contraseña) y módulo de carga de archivos con barra de progreso mediante **Firebase Storage**.

## Requisitos Previos
* **Node.js** (v18 o superior) y **npm**
* **Java JDK 17**, **Gradle** y **Android SDK / Android Studio** (para compilación móvil)
* **Apache Cordova** (`npm install -g cordova`)

## Instalación y Ejecución en Local (Web)
1. Clonar o descomprimir el proyecto y abrir la carpeta `examen-componentes` en una terminal.
2. Instalar las dependencias del proyecto:
   ```bash
   npm install

## Enlaces de Entrega
* **Repositorio GitHub:** https://github.com/cramos182-beep/examen-componentes
* **Aplicación Web en Vivo (Netlify):** https://cesarramosexprogcomp.netlify.app