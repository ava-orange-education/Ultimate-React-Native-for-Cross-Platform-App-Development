function logLength<T extends { length: number }>(item: T): void {
  console.log(item.length);
}

logLength("Hello"); // valid
logLength([1, 2, 3]); // valid
// logLength(42);         // error: number does not have 'length'
