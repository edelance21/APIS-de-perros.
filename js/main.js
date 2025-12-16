const razasContainer = document.getElementById('razas');
const imagenesContainer = document.getElementById('imagenes');
const loader = document.getElementById('loader');

// 1. Obtener y mostrar razas
async function obtenerRazas() {
  try {
    const res = await fetch('https://dog.ceo/api/breeds/list/all');
    const data = await res.json();

    const razas = Object.keys(data.message);

    razas.forEach(raza => {
      const button = document.createElement('button');
      button.textContent = raza;

      button.addEventListener('click', () => {
        obtenerImagenesPorRaza(raza);
      });

      razasContainer.appendChild(button);
    });

  } catch (error) {
    console.error('Error al cargar las razas', error);
  }
}

// 2. Obtener imágenes por raza
async function obtenerImagenesPorRaza(raza) {
  try {
    loader.classList.remove('hidden');
    imagenesContainer.innerHTML = '';

    const res = await fetch(`https://dog.ceo/api/breed/${raza}/images/random/6`);
    const data = await res.json();

    data.message.forEach(url => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = raza;
      imagenesContainer.appendChild(img);
    });

  } catch (error) {
    console.error('Error al cargar imágenes', error);
  } finally {
    loader.classList.add('hidden');
  }
}

obtenerRazas();
