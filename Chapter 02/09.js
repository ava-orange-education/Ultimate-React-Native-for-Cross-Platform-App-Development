function multiply(multiplier, ...values) {
  return values.map(value => value * multiplier);
}
console.log(multiply(2, 1, 3, 5)); // [2, 6, 10]
