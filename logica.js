// Regras da calculadora e do conversor (sem mexer na tela, para poder testar)

function calcular(a, operador, b) {
  if (operador === '+') return arredondar(a + b);
  if (operador === '-') return arredondar(a - b);
  if (operador === '×') return arredondar(a * b);
  if (operador === '÷') return b === 0 ? null : arredondar(a / b);
  return null;
}

// Evita resultados como 0.1 + 0.2 = 0.30000000000000004
function arredondar(n) {
  return Number(n.toPrecision(12));
}

// Cada número diz quanto a unidade vale em relação à unidade base
const UNIDADES = {
  Comprimento: { Metro: 1, Quilômetro: 1000, Centímetro: 0.01, Polegada: 0.0254 },
  Peso: { Quilograma: 1, Grama: 0.001, Libra: 0.45359237 },
  Armazenamento: { MB: 1, KB: 1 / 1024, GB: 1024, TB: 1024 * 1024 },
  Temperatura: { Celsius: null, Fahrenheit: null, Kelvin: null },
};

function converter(categoria, valor, de, para) {
  if (categoria === 'Temperatura') {
    let celsius = valor;
    if (de === 'Fahrenheit') celsius = (valor - 32) * 5 / 9;
    if (de === 'Kelvin') celsius = valor - 273.15;
    if (para === 'Fahrenheit') return arredondar(celsius * 9 / 5 + 32);
    if (para === 'Kelvin') return arredondar(celsius + 273.15);
    return arredondar(celsius);
  }
  const tabela = UNIDADES[categoria];
  return arredondar(valor * tabela[de] / tabela[para]);
}

// Permite usar este arquivo nos testes com o Node
if (typeof module !== 'undefined') module.exports = { calcular, converter, UNIDADES };
