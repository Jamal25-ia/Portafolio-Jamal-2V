const proyectos = [
  {
    id: "Horario",
    titulo: "Sistema de horarios con Mapa de salones UGMA",
    portada: "static/Portadas/GestorHorario.png",
    tipoPortada: "imagen", // "imagen" o "video"
    descripcionCorta: "Sistema de horarios con Mapa de salones para Los alumnos de la Universidad Gran Mariscal De Ayacucho.",
    tags: ["Web", "Bootstrap", "Js", "HTML", "Flask", "Python", "MySQL", "Expoferia"],
    repoUrl: "", // Pon aquí el link si lo tienes, o déjalo vacío ""
    bloques: [
      {
        tipo: "texto",
        contenido: "Aplicación web desarrollada con Flask, Python y MySQL para consultar horarios académicos y ubicar salones dentro de la UGMA."
      },
      {
        tipo: "imagen",
        src: "static/Portadas/GestorHorario.png",
        caption: "Vista general del sistema de horarios y ubicación"
      },
      {
        tipo: "texto",
        contenido: "Proyecto presentado en Expoferia, enfocado en resolver la consulta rápida de materias y espacios en el campus."
      }
    ]
  },
  {
    id: "GestUgma",
    titulo: "Inventario de equipos para la UGMA",
    portada: "static/Portadas/Gestor_De_Equipos.png",
    tipoPortada: "imagen",
    descripcionCorta: "Inventario de equipos para la Universidad Gran Mariscal de Ayacucho (UGMA).",
    tags: ["Escritorio", "Python", "SqLite", "PySide2", "Tkinter"],
    repoUrl: "",
    bloques: [
      {
        tipo: "texto",
        contenido: "Aplicación de escritorio construida con Python, PySide2, Tkinter y SQLite para gestionar equipos y estimar próximos mantenimientos."
      },
      {
        tipo: "imagen",
        src: "static/Portadas/Gestor_De_Equipos.png",
        caption: "Interfaz del inventario y control de equipos"
      }
    ]
  }
];

document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("proyectos-container");
  const filtro = document.getElementById("filtroProyectos");
  const modalEl = document.getElementById("modalProyecto");
  const modalTitulo = document.getElementById("modalProyectoTitulo");
  const modalCuerpo = document.getElementById("modalProyectoCuerpo");
  const modalFooter = document.getElementById("modalProyectoFooter");

  if (!contenedor || !modalEl) return;

  const bsModal = new bootstrap.Modal(modalEl);

    function renderPortada(proyecto) {
    if (proyecto.tipoPortada === "video") {
        return `
        <video class="img-fluid fixed-size-Video" autoplay loop muted playsinline>
            <source src="${proyecto.portada}" type="video/mp4">
            Tu navegador no soporta el elemento de video.
        </video>
        `;
    }
    return `
        <img loading="lazy" src="${proyecto.portada}" alt="Imagen pequeña" class="img-fluid fixed-size-img">
    `;
    }

  function renderProyectos(lista) {
    contenedor.innerHTML = "";

    lista.forEach((proyecto) => {
      const col = document.createElement("div");
      col.className = "col-md-auto mb-4 proyecto-item";
      col.dataset.tags = proyecto.tags.join(" ");

      const badgesHtml = proyecto.tags
        .map((tag) => `<span class="badge bg-dark text-info me-1 mb-1">${tag}</span>`)
        .join("");

      col.innerHTML = `
        <div class="bg-celeste p-15 rounded text-center" style="max-width: 370px;">
            <a href="#" class="project-link" data-proyecto-id="${proyecto.id}">
            ${renderPortada(proyecto)}
            <p style="margin-top: 10px; color: #fff;">${proyecto.descripcionCorta}</p>
            <div class="mt-2">${badgesHtml}</div>
            <br>
            </a>
        </div>
        `;

      col.querySelector(".project-link").addEventListener("click", function (e) {
        e.preventDefault();
        abrirModalProyecto(proyecto.id);
      });

      contenedor.appendChild(col);
    });
  }

  function abrirModalProyecto(id) {
    const proyecto = proyectos.find((p) => p.id === id);
    if (!proyecto) return;

    modalTitulo.textContent = proyecto.titulo;
    modalCuerpo.innerHTML = "";

    proyecto.bloques.forEach((bloque) => {
      if (bloque.tipo === "texto") {
        const p = document.createElement("p");
        p.textContent = bloque.contenido;
        modalCuerpo.appendChild(p);
      } else if (bloque.tipo === "imagen") {
        const figura = document.createElement("figure");
        figura.className = "my-3 text-center";

        const img = document.createElement("img");
        img.src = bloque.src;
        img.alt = bloque.caption || proyecto.titulo;
        img.className = "img-fluid rounded shadow-sm d-block mx-auto";
        img.style.maxHeight = "360px";
        img.style.objectFit = "contain";
        figura.appendChild(img);

        if (bloque.caption) {
          const cap = document.createElement("figcaption");
          cap.className = "small text-secondary mt-2";
          cap.textContent = bloque.caption;
          figura.appendChild(cap);
        }

        modalCuerpo.appendChild(figura);
      }
    });

    // Botón de GitHub si tiene URL
    const btnRepoExistente = modalFooter.querySelector(".btn-repo-dinamico");
    if (btnRepoExistente) btnRepoExistente.remove();

    if (proyecto.repoUrl) {
      const link = document.createElement("a");
      link.href = proyecto.repoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "btn btn-primary btn-repo-dinamico";
      link.textContent = "Ver en GitHub";
      modalFooter.prepend(link);
    }

    bsModal.show();
  }

  if (filtro) {
    filtro.addEventListener("change", function () {
      const seleccion = this.value;
      const items = contenedor.querySelectorAll(".proyecto-item");

      items.forEach((item) => {
        const tags = (item.dataset.tags || "").split(" ");
        const coincide = seleccion === "todos" || tags.includes(seleccion);
        item.style.display = coincide ? "" : "none";
      });
    });
  }

  renderProyectos(proyectos);
});