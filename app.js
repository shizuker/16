// ========== Задача 1. Базовый класс ==========
class Figure {
  getArea() {
    return 0;
  }
}

class Circle extends Figure {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

// ========== Задача 2. Транспортные средства ==========
class Transport {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Transport {
  constructor(brand, year, doors) {
    super(brand, year);
    this.doors = doors;
  }
}

class Bike extends Transport {
  constructor(brand, year, hasBasket) {
    super(brand, year);
    this.hasBasket = hasBasket;
  }
}

// ========== Задача 3. Работники ==========
class Employee {
  calculateSalary() {
    return 0;
  }
}

class Manager extends Employee {
  constructor(baseSalary, bonus) {
    super();
    this.baseSalary = baseSalary;
    this.bonus = bonus;
  }

  calculateSalary() {
    return this.baseSalary + this.bonus;
  }
}

class Developer extends Employee {
  constructor(hourlyRate, hoursWorked) {
    super();
    this.hourlyRate = hourlyRate;
    this.hoursWorked = hoursWorked;
  }

  calculateSalary() {
    return this.hourlyRate * this.hoursWorked;
  }
}

// ========== Задача 4. Животные ==========
class Animal {
  sound() {
    return "Some sound";
  }
}

class Cat extends Animal {
  sound() {
    return "Meow";
  }
}

class Dog extends Animal {
  sound() {
    return "Woof";
  }
}

class Cow extends Animal {
  sound() {
    return "Moo";
  }
}

// ========== Задача 5. Геометрические фигуры ==========
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}

// ========== Задача 6. Библиотека ==========
class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }
}

class Fiction extends Book {
  constructor(title, author, genre) {
    super(title, author);
    this.genre = genre;
  }
}

class NonFiction extends Book {
  constructor(title, author, topic) {
    super(title, author);
    this.topic = topic;
  }
}

// ========== Задача 7. Магазин ==========
class Product {
  constructor(price) {
    this.price = price;
  }

  getPrice() {
    return this.price;
  }
}

class DiscountedProduct extends Product {
  constructor(price, discountPercent) {
    super(price);
    this.discountPercent = discountPercent;
  }

  getPrice() {
    return this.price * (1 - this.discountPercent / 100);
  }
}

class PremiumProduct extends Product {
  constructor(price, premiumFee) {
    super(price);
    this.premiumFee = premiumFee;
  }

  getPrice() {
    return this.price + this.premiumFee;
  }
}

// ========== Задача 8. Учебные заведения ==========
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    return `${this.name} is studying`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  teach() {
    return `${this.name} is teaching ${this.subject}`;
  }
}

// ========== Задача 9. Многоуровневое наследование ==========
class Animal2 {
  breathe() {
    return "Breathing";
  }
}

class Mammal extends Animal2 {
  feedMilk() {
    return "Feeding milk";
  }
}

class Dog2 extends Mammal {
  bark() {
    return "Woof!";
  }
}

// ========== Задача 10. Абстрактный класс (имитация) ==========
class Shape {
  getArea() {
    throw new Error("Method getArea() must be implemented");
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return (this.base * this.height) / 2;
  }
}

class Rectangle2 extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

// ========== ТЕСТИРОВАНИЕ ВСЕХ ЗАДАЧ ==========
console.log("=".repeat(60));
console.log("ТЕСТИРОВАНИЕ ЗАДАЧ ПО НАСЛЕДОВАНИЮ");
console.log("=".repeat(60));

// Задача 1
console.log("\n--- Задача 1: Фигуры ---");
const circle = new Circle(5);
console.log(`Площадь круга (r=5): ${circle.getArea().toFixed(2)}`);

// Задача 2
console.log("\n--- Задача 2: Транспорт ---");
const car = new Car("Toyota", 2020, 4);
const bike = new Bike("Giant", 2022, true);
console.log(`Автомобиль: ${car.brand}, ${car.year}, ${car.doors} двери`);
console.log(`Велосипед: ${bike.brand}, ${bike.year}, корзина: ${bike.hasBasket}`);

// Задача 3
console.log("\n--- Задача 3: Работники ---");
const manager = new Manager(3000, 1000);
const developer = new Developer(50, 160);
console.log(`Зарплата менеджера: ${manager.calculateSalary()} руб`);
console.log(`Зарплата разработчика: ${developer.calculateSalary()} руб`);

// Задача 4
console.log("\n--- Задача 4: Животные ---");
const cat = new Cat();
const dog = new Dog();
const cow = new Cow();
console.log(`Кошка: ${cat.sound()}, Собака: ${dog.sound()}, Корова: ${cow.sound()}`);

// Задача 5
console.log("\n--- Задача 5: Квадрат (наследник Rectangle) ---");
const square = new Square(4);
console.log(`Квадрат со стороной 4: площадь = ${square.getArea()}, периметр = ${square.getPerimeter()}`);

// Задача 6
console.log("\n--- Задача 6: Библиотека ---");
const fiction = new Fiction("1984", "Джордж Оруэлл", "Антиутопия");
const nonFiction = new NonFiction("Сартан", "Юваль Ной Харари", "История");
console.log(`Худ. книга: "${fiction.title}", ${fiction.author}, жанр: ${fiction.genre}`);
console.log(`Нехуд. книга: "${nonFiction.title}", ${nonFiction.author}, тема: ${nonFiction.topic}`);

// Задача 7
console.log("\n--- Задача 7: Магазин ---");
const discounted = new DiscountedProduct(100, 20);
const premium = new PremiumProduct(100, 30);
console.log(`Цена со скидкой 20%: ${discounted.getPrice()} руб`);
console.log(`Премиум цена: ${premium.getPrice()} руб`);

// Задача 8
console.log("\n--- Задача 8: Учебные заведения ---");
const student = new Student("Анна", 20, "5 курс");
const teacher = new Teacher("Иван Петрович", 45, "Математика");
console.log(student.study());
console.log(teacher.teach());

// Задача 9
console.log("\n--- Задача 9: Многоуровневое наследование ---");
const dog2 = new Dog2();
console.log(`Собака: ${dog2.breathe()} -> ${dog2.feedMilk()} -> ${dog2.bark()}`);

// Задача 10
console.log("\n--- Задача 10: Абстрактный класс Shape ---");
const triangle = new Triangle(10, 5);
const rectangle = new Rectangle2(4, 6);
console.log(`Площадь треугольника (10x5): ${triangle.getArea()}`);
console.log(`Площадь прямоугольника (4x6): ${rectangle.getArea()}`);

console.log("\n" + "=".repeat(60));
console.log("✅ Все задачи успешно протестированы!");
console.log("=".repeat(60));