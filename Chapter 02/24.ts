class Employee extends Person {
  private role: string;

  constructor(name: string, age: number, role: string) {
    super(name, age);
    this.role = role;
  }

  public describe(): void {
    console.log(`${this.name} is a ${this.role}.`);
  }
}
