async function getPokemonData(pokemonName) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
  const data = await response.json();

  document.getElementById('name').innerText = data.name;
}

async function getPokemonData1(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/berry/${id}/`);
  const data = await response.json();

  document.getElementById('kinomi').innerText = data.name;
}

async function getWeatherData(id) {
  const response = await fetch(`https://weather.tsukumijima.net/api/forecast/city/${id}`);
  const data = await response.json();

  document.getElementById('tennki').innerText = data.description.text;
}
