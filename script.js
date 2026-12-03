const $ = (id) => document.getElementById(id);

// ---------- Calculadora ----------
let atual = '0';
let anterior = null;
let operador = null;
let novoNumero = false;

function mostrar() {
  $('visor').textContent = atual.replace('.', ',');
  $('conta').textContent = operador ? `${String(anterior).replace('.', ',')} ${operador}` : '';
}

function limpar() {
  atual = '0';
  anterior = null;
  operador = null;
  novoNumero = false;
}

function digitar(tecla) {
  if (atual === 'Erro') limpar();
  if (novoNumero) {
    atual = '0';
    novoNumero = false;
  }
  if (tecla === ',') {
    if (!atual.includes('.')) atual += '.';
  } else if (atual.length < 15) {
    atual = atual === '0' ? tecla : atual + tecla;
  }
}

function resolver() {
  if (!operador) return;
  const resultado = calcular(anterior, operador, Number(atual));
  limpar();
  atual = resultado === null ? 'Erro' : String(resultado);
  novoNumero = true;
}

function escolherOperador(novo) {
  if (atual === 'Erro') return;
  if (operador && !novoNumero) resolver();
  if (atual === 'Erro') return;
  anterior = Number(atual);
  operador = novo;
  novoNumero = true;
}

function apertar(tecla) {
  if (tecla === 'C') limpar();
  else if (tecla === '⌫') {
    if (!novoNumero) atual = atual.slice(0, -1) || '0';
    if (atual === '-' || atual === 'Erro') atual = '0';
  } else if (tecla === '=') resolver();
  else if ('+-×÷'.includes(tecla)) escolherOperador(tecla);
  else digitar(tecla);
  mostrar();
}

document.querySelectorAll('#teclas button').forEach((botao) => {
  botao.addEventListener('click', () => apertar(botao.textContent));
});

// Também funciona pelo teclado do computador
const ATALHOS = { Enter: '=', Backspace: '⌫', Escape: 'C', '*': '×', '/': '÷', '.': ',' };
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, button') || e.ctrlKey || e.metaKey) return;
  const tecla = ATALHOS[e.key] || e.key;
  if (/^[0-9,+\-×÷=C⌫]$/.test(tecla)) {
    e.preventDefault();
    apertar(tecla);
  }
});

// ---------- Conversor ----------
function preencher(select, opcoes) {
  select.innerHTML = opcoes.map((o) => `<option>${o}</option>`).join('');
}

function atualizarConversao() {
  const texto = $('valor').value;
  if (texto === '') {
    $('resultado').textContent = '—';
    return;
  }
  const r = converter($('categoria').value, Number(texto), $('de').value, $('para').value);
  $('resultado').textContent = `${r.toLocaleString('pt-BR', { maximumFractionDigits: 8 })} (${$('para').value})`;
}

function trocarCategoria() {
  const unidades = Object.keys(UNIDADES[$('categoria').value]);
  preencher($('de'), unidades);
  preencher($('para'), unidades);
  $('para').selectedIndex = 1;
  atualizarConversao();
}

preencher($('categoria'), Object.keys(UNIDADES));
$('categoria').addEventListener('change', trocarCategoria);
['valor', 'de', 'para'].forEach((id) => $(id).addEventListener('input', atualizarConversao));
trocarCategoria();
mostrar();
