function identity<T>(value: T): T {
  return value;
}

const a = identity<string>("hello");
const b = identity<number>(42);
