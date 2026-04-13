interface User {
  name: string;
  age: number;
  isAdmin?: boolean; // optional property
}

const user1: User = {
  name: "Bob",
  age: 28,
};
