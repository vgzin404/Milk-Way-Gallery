const inputData    = document.getElementById('data-input');
const btnBuscar    = document.getElementById('btn-buscar');
const divLoading   = document.getElementById('loading');
const divErro      = document.getElementById('erro');
const divCard      = document.getElementById('card-apod');
const elTitulo     = document.getElementById('titulo-apod');
const elData       = document.getElementById('data-apod');
const elMidia      = document.getElementById('midia-apod');
const elExplicacao = document.getElementById('explicacao-apod');
const elCredito    = document.getElementById('credito-apod');
const elMsgErro    = document.getElementById('mensagem-erro');

const hoje = new Date().toISOString().split('T')[0];
inputData.max = hoje;
inputData.value = hoje;


function mostrarLoading() {
  divLoading.classList.remove('hidden'); 
  divErro.classList.add('hidden');  
  divCard.classList.add('hidden');
}

function mostrarErro(mensagem) {
  divErro.classList.remove('hidden');
  divLoading.classList.add('hidden');
  divCard.classList.add('hidden');
  elMsgErro.textContent = `⚠️ ${mensagem}`;
}

function mostrarCard() {
  divCard.classList.remove('hidden');
  divLoading.classList.add('hidden');
  divErro.classList.add('hidden');
}

async function exibirFoto(data) {
  mostrarLoading();

  try {
    const dados = await buscarFotoNASA(data);

    elTitulo.textContent = dados.title;
    elData.textContent   = `${dados.date}`;
    elExplicacao.textContent = dados.explanation;

    elCredito.textContent = dados.copyright
      ? `📷 Crédito: ${dados.copyright}`
      : '';

    elMidia.innerHTML = '';

    if (dados.media_type === 'image') {
      const img = document.createElement('img');
      img.src = dados.hdurl || dados.url;
      img.alt = dados.title;
      elMidia.appendChild(img);

    } else if (dados.media_type === 'video') {
  const ehYouTube = dados.url.includes('youtube.com') || dados.url.includes('youtu.be');

  if (ehYouTube) {
    const iframe = document.createElement('iframe');
    iframe.src = dados.url;
    iframe.allowFullscreen = true;
    elMidia.appendChild(iframe);
  } else {
    const aviso = document.createElement('div');
    aviso.style.cssText = `
      padding: 24px;
      background: rgba(226,185,111,0.1);
      border: 1px solid rgba(226,185,111,0.3);
      border-radius: 8px;
      text-align: center;
      margin-bottom: 20px;
    `;
    aviso.innerHTML = `
      <p style="font-size: 1.1rem; margin-bottom: 12px;">🎬 Esta entrada é um vídeo</p>
      <a href="${dados.url}" target="_blank" style="
        color: #e2b96f;
        font-weight: bold;
        text-decoration: underline;
        font-size: 1rem;
      ">▶ Assistir o vídeo da NASA</a>
    `;
    elMidia.appendChild(aviso);
  }
}

    mostrarCard();

  } catch (erro) {
    mostrarErro(erro.message);
    console.error('Erro detalhado:', erro);
  }
}

btnBuscar.addEventListener('click', function() {
  const dataSelecionada = inputData.value;

  if (!dataSelecionada) {
    mostrarErro('Selecione uma data para buscar.');
    return;
  }

  exibirFoto(dataSelecionada);
});

document.addEventListener('DOMContentLoaded', function() {
  exibirFoto(hoje);
});