const NASA_API_KEY = 'DEMO_KEY';

async function buscarFotoNASA(data) {

  let url = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;

  if (data) {
    url += `&date=${data}`;
  }
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error(`Erro da NASA: ${resposta.status}`);
  }

  const dados = await resposta.json();

  return dados;
}