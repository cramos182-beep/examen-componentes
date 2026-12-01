// Importamos la función principal para encender Firebase
import { initializeApp } from "firebase/app";
// Importamos los tres servicios de Firebase que usaremos en el examen
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyClVVwfIyRjFq4tyGhcvxIN-PeRGfRq_-4",
  authDomain: "examen-componentes-78518.firebaseapp.com",
  projectId: "examen-componentes-78518",
  storageBucket: "examen-componentes-78518.firebasestorage.app",
  messagingSenderId: "638684885058",
  appId: "1:638684885058:web:dbc9eb9e2cda9a7266bddb"
};

// Encendemos la conexión con Firebase
const app = initializeApp(firebaseConfig);

// Exportamos cada herramienta para poder usarla en Ejercicio 2 y Ejercicio 3
export const db = getFirestore(app);       // Conecta con la Base de Datos (Ejercicio 2)
export const auth = getAuth(app);          // Conecta con el Login de usuarios (Ejercicio 3)
export const storage = getStorage(app);    // Conecta con la subida de archivos (Ejercicio 3)