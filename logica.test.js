const test = require('node:test');
const assert = require('node:assert');
const { calcular, converter } = require('./logica');

test('operações básicas', () => {
  assert.strictEqual(calcular(0.1, '+', 0.2), 0.3);
  assert.strictEqual(calcular(10, '-', 4), 6);
  assert.strictEqual(calcular(6, '×', 7), 42);
  assert.strictEqual(calcular(9, '÷', 2), 4.5);
});

test('divisão por zero não quebra', () => {
  assert.strictEqual(calcular(5, '÷', 0), null);
});

test('conversões', () => {
  assert.strictEqual(converter('Comprimento', 1, 'Quilômetro', 'Metro'), 1000);
  assert.strictEqual(converter('Armazenamento', 1, 'GB', 'MB'), 1024);
  assert.strictEqual(converter('Temperatura', 100, 'Celsius', 'Fahrenheit'), 212);
  assert.strictEqual(converter('Temperatura', 273.15, 'Kelvin', 'Celsius'), 0);
});
