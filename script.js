const btn = document.getElementById('btnCotacao');
const resultado = document.getElementById('resultado');
const historico = document.getElementById('historico');

let db = JSON.parse(localStorage.getItem('cotacoes')) || [];

async function getCotacao() {
  try {
    const response = await fetch(
      'https://economia.awesomeapi.com.br/json/last/USD-BRL'
    );
    const data = await response.json();

    const cotacao = data.USDBRL.bid;
    const hora = new Date().toLocaleString();

    resultado.innerText = `💵 1 USD = R$ ${cotacao}`;

    const registro = { moeda: 'USD', valor: cotacao, data: hora };
    db.push(registro);
    localStorage.setItem('cotacoes', JSON.stringify(db));

    atualizarHistorico();
  } catch (error) {
    resultado.innerText = 'Erro ao buscar cotação!';
    console.error(error);
  }
}

function atualizarHistorico() {
  historico.innerText = JSON.stringify(db, null, 2);
}

btn.addEventListener('click', getCotacao);

atualizarHistorico();
