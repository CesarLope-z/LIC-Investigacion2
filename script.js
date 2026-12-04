    const ejemplos = {
      codigo: { expresion: '^[0-9]{4}$', texto: '1234' },
      usuario: { expresion: '^[A-Za-z0-9_]{3,16}$', texto: 'ana_12' },
      telefono: { expresion: '^[0-9]{4}-[0-9]{4}$', texto: '7123-4567' }
    };

    const ejemplo = document.getElementById('ejemplo');
    const expresion = document.getElementById('expresion');
    const texto = document.getElementById('texto');
    const resultado = document.getElementById('resultado');

    function cargarEjemplo() {
      expresion.value = ejemplos[ejemplo.value].expresion;
      texto.value = ejemplos[ejemplo.value].texto;
      resultado.textContent = '';
    }

    ejemplo.addEventListener('change', cargarEjemplo);
    document.getElementById('formulario').addEventListener('submit', function (evento) {
      evento.preventDefault();

      if (expresion.value === '') {
        resultado.textContent = 'Escribe una expresión regular.';
        return;
      }

      try {
        const patron = new RegExp(expresion.value);
        resultado.textContent = patron.test(texto.value)
          ? 'El texto coincide.'
          : 'El texto no coincide.';
      } catch (error) {
        resultado.textContent = 'La expresión regular no es válida.';
      }
    });

    cargarEjemplo();
