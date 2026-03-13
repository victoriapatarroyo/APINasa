document.addEventListener("DOMContentLoaded", () => {
  flatpickr("#calendario", {
    dateFormat: "Y-m-d",
    maxDate: "today",
    defaultDate: "today",
    onChange: function (selectedDates, dateStr) {
      cargarAPOD(dateStr);
    },
  });

  cargarAPOD();
  actualizarListaFavoritos();
});

const apiKey = "Vaqi7NS9GFoC4pvgD4dsjBxhPctg7zrO1TkXwuE6";

let imagenSeleccionada = null;

// ─────────────────────────────────────────────────
// Cargar APOD
// ─────────────────────────────────────────────────
function cargarAPOD(fecha = "") {
  let url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
  if (fecha) url += `&date=${fecha}`;

  const mediaDiv = document.getElementById("media");
  mediaDiv.innerHTML = `
        <div class="media-placeholder">
            <span class="loading-star">✦</span>
            <p>Cargando imagen...</p>
        </div>`;

  fetch(url)
    .then((resp) => resp.json())
    .then((data) => {
      document.getElementById("title").textContent = data.title;
      document.getElementById("date").textContent = data.date;
      document.getElementById("explanation").textContent = data.explanation;

      if (data.media_type === "image") {
        mediaDiv.innerHTML = `<img src="${data.url}" alt="${data.title}">`;
      } else if (data.media_type === "video") {
        mediaDiv.innerHTML = `
                    <iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`;
      }

      imagenSeleccionada = {
        title: data.title,
        date: data.date,
        explanation: data.explanation,
        img: data.media_type === "image" ? data.url : data.thumbnail_url || "",
      };
    })
    .catch((err) => {
      console.error("Error APOD:", err);
      mediaDiv.innerHTML = `<div class="media-placeholder"><span>✦</span><p>Error al cargar</p></div>`;
    });
}

// ─────────────────────────────────────────────────
// Guardar favorito
// ─────────────────────────────────────────────────
function guardarFavorito() {
  if (!imagenSeleccionada) {
    alert("Selecciona una imagen primero.");
    return;
  }

  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  if (favoritos.some((p) => p.date === imagenSeleccionada.date)) {
    alert("Esta imagen ya está en favoritos.");
    return;
  }

  favoritos.push(imagenSeleccionada);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  actualizarListaFavoritos();

  // Feedback visual en el botón
  const btn = document.querySelector(".btn-save");
  btn.textContent = "★ Guardado";
  setTimeout(() => {
    btn.innerHTML = "<span>☆</span> Guardar en Favoritos";
  }, 2000);
}

// ─────────────────────────────────────────────────
// Actualizar lista de favoritos
// ─────────────────────────────────────────────────
function actualizarListaFavoritos() {
  const lista = JSON.parse(localStorage.getItem("favoritos")) || [];
  const cont = document.getElementById("favoritos");
  const emptyState = document.getElementById("empty-state");

  cont.innerHTML = "";

  if (lista.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  lista.forEach((p) => {
    const div = document.createElement("div");
    div.className = "fav-card";

    const imgSrc = p.img
      ? `<img src="${p.img}" class="fav-card-img" alt="${p.title}" onerror="this.style.display='none'">`
      : `<div class="fav-card-img" style="background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--text-muted);font-size:2rem;">✦</div>`;

    div.innerHTML = `
            ${imgSrc}
            <div class="fav-card-body">
                <p class="fav-card-date">${p.date}</p>
                <h6 class="fav-card-title">${p.title}</h6>
                <button class="btn-delete" onclick="eliminarImagen('${p.date}')">✕ Eliminar</button>
            </div>
        `;

    cont.appendChild(div);
  });
}

// ─────────────────────────────────────────────────
// Eliminar favorito
// ─────────────────────────────────────────────────
function eliminarImagen(fecha) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  favoritos = favoritos.filter((p) => p.date !== fecha);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  actualizarListaFavoritos();
}
