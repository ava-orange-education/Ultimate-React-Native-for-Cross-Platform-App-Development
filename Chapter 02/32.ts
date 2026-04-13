interface User {
  name: string;
  age: number;
}

const updateUser = (data: Partial<User>) => {
  console.log(data);
};

updateUser({ name: "Bob" });
