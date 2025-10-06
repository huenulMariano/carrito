const botonSumar   = document.getElementById("botonSumar");
    const botonRestar  = document.getElementById("botonRestar");
    const numeroActual = document.getElementById("numeroActual");
    const precioUnidadTexto = document.getElementById("precioUnidad");
    const totalPesosTexto   = document.getElementById("totalPesos");
 let  cantidad = 1;
 const precioPorUnidadCLP = 100000;
 function formatearCLP(valor) {
      return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0
      }).format(valor);
    }
    function actualizarPantalla() {
      numeroActual.textContent = cantidad;

      const total = cantidad * precioPorUnidadCLP; // aquí está la multiplicación clave
      totalPesosTexto.textContent = formatearCLP(total);
    }
 botonSumar.addEventListener("click", function() {
      cantidad = cantidad + 1;
      actualizarPantalla();
    });
        precioUnidadTexto.textContent = formatearCLP(precioPorUnidadCLP);

botonRestar.addEventListener("click", function() {
      if (cantidad > 1) {
        cantidad = cantidad - 1;
        actualizarPantalla();
      }
    });
     actualizarPantalla();