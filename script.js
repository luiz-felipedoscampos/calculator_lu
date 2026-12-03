function calcular(operacao) {
  var texto1 = document.getElementById("numero1").value;
  var texto2 = document.getElementById("numero2").value;
  var saida = document.getElementById("resultado");

  if (texto1 === "" || texto2 === "") {
    saida.textContent = "Preencha os dois números.";
    return;
  }

  var numero1 = Number(texto1);
  var numero2 = Number(texto2);
  var resultado;

  if (operacao === "+") {
    resultado = numero1 + numero2;
  } else if (operacao === "-") {
    resultado = numero1 - numero2;
  } else if (operacao === "*") {
    resultado = numero1 * numero2;
  } else if (numero2 === 0) {
    saida.textContent = "Não dá para dividir por zero.";
    return;
  } else {
    resultado = numero1 / numero2;
  }

  saida.textContent = "Resultado: " + formatar(resultado);
}

function converter() {
  var texto = document.getElementById("valor").value;
  var tipo = document.getElementById("tipo").value;
  var saida = document.getElementById("convertido");

  if (texto === "") {
    saida.textContent = "Digite um valor.";
    return;
  }

  var valor = Number(texto);

  if (tipo === "temperatura") {
    saida.textContent = "Resultado: " + formatar(valor * 9 / 5 + 32) + " °F";
  } else if (tipo === "distancia") {
    saida.textContent = "Resultado: " + formatar(valor * 1000) + " m";
  } else {
    saida.textContent = "Resultado: " + formatar(valor * 1000) + " g";
  }
}

// mostra o número no padrão brasileiro (com vírgula)
function formatar(numero) {
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 6 });
}
