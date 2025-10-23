document.addEventListener("DOMContentLoaded", function() {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", function() {
    const textoBusqueda = inputBuscar.value.trim();

    // Si la búsqueda está vacía que de alerta
    if (textoBusqueda === "") {
      contenedor.innerHTML = "<p style='color:red; text-align:center;'>Por favor, ingresa tu búsqueda.</p>";
      return;
    }

    // Mensaje antes de mostrar las imágenes
    contenedor.innerHTML = `<p style='text-align:center;'>Buscando imágenes relacionado a ${textoBusqueda}...</p>`;

    const url = `https://images-api.nasa.gov/search?q=${textoBusqueda}`;

    fetch(url).then((respuesta => respuesta.json())).then(datos => {
        const resultados = datos.collection.items;

        // Si no hay resultados
        if (resultados.length === 0) {
          contenedor.innerHTML = `<p style='text-align:center;'>No se encontraron resultados para ${textoBusqueda}.</p>`;
          return;
        }

        contenedor.innerHTML = "";

        resultados.forEach(item => {
          /*desestructuro*/
          const {title: titulo, description: descripcion, date_created: fecha} = item.data[0];
          const {href: imagen} = item.links[0];
          // Tomo los primeros 10 dígitos de las fechas, las separa por partes y le pongo / de separador
          let fechaRecortada = "";
          if (fecha) {
            const partes = fecha.slice(0, 10).split("-");
            fechaRecortada = partes[2] + "/" + partes[1] + "/" + partes[0];
          }

          // Creo las tarjetas
          const tarjeta = `
          <div class="card" style="width: 250px; height: 600px; display: flex;">
          <img src="${imagen}" class="card-img-top" alt="${titulo}">
          <div class="card-body" style="flex: 1; overflow-y: auto; margin-top: 10px;">
          <h3 class="card-title">${titulo}</h3>
          <p class="card-text">${descripcion}</p>
          <small>Fecha: ${fechaRecortada}</small>
          </div>
          </div>
          `;

          contenedor.innerHTML += tarjeta;
        });
      })
      .catch(function(error) {
        console.log("Error con los datos:", error);
        contenedor.innerHTML = "<p style='color:red; text-align:center;'>Ocurrió un error en la búsqueda.</p>";
      });
  });
});
