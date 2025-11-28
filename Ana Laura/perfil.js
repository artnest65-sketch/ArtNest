// ...existing code...
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// -- REEMPLAZA con tu configuración real de Firebase --
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};
// ...existing code...

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const perfilesRef = collection(db, "perfiles");

// Inicializar formulario
export function inicializarFormulario() {
  const form = document.getElementById("addProfileForm");
  const msg = document.getElementById("addProfileMsg");
  if (!form) return;

  const paginaActual = window.location.pathname || window.location.href;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const perfil = {
      nombre: document.getElementById("p-name").value.trim(),
      especialidad: document.getElementById("p-bio").value.trim(),
      miniatura: document.getElementById("p-thumb").value.trim(),
      video: document.getElementById("p-video").value.trim(),
      pagina: paginaActual
    };

    try {
      await addDoc(perfilesRef, perfil); // guarda en Firestore
      msg.style.display = "inline";
      form.reset();
      setTimeout(() => { msg.style.display = "none"; }, 3000);
    } catch (err) {
      console.error("Error guardando perfil:", err);
      alert("Error guardando perfil. Revisa la consola.");
    }
  });
}

// Mostrar perfiles filtrados por la página actual (por defecto)
export function mostrarPerfiles(contenedorId, soloEstaPagina = true) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  const paginaActual = window.location.pathname || window.location.href;
  const q = soloEstaPagina ? query(perfilesRef, where("pagina", "==", paginaActual)) : perfilesRef;

  onSnapshot(q, (snapshot) => {
    contenedor.innerHTML = "";
    snapshot.forEach(doc => {
      const p = doc.data();
      const card = document.createElement("article");
      card.innerHTML = `
        <h3>${p.nombre || ""}</h3>
        <p>${p.especialidad || ""}</p>
        ${p.video ? `<a href="${p.video}" target="_blank" rel="noopener">Ver video</a>` : ""}
        ${p.miniatura ? `<img src="${p.miniatura}" alt="Miniatura" style="max-width:100%">` : ""}
        <small>Origen: ${p.pagina || ""}</small>
      `;
      contenedor.appendChild(card);
    });
  }, err => {
    console.error("Error leyendo perfiles:", err);
  });
}
// ...existing code...