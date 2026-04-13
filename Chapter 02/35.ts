type UserWithoutAge = Omit<User, "age">;

const u2: UserWithoutAge = { name: "Bob" };
