// // 1-masala
// let p1 = new Promise(resolve => {
//   setTimeout(() => resolve("Birinchi promise"), 3000);
// });
// let p2 = new Promise(resolve => {
//   setTimeout(() => resolve("Ikkinchi promise"), 1000);
// });
// let p3 = new Promise(resolve => {
//   setTimeout(() => resolve("Uchinchi promise"), 2000);
// });
// Promise.race([p1, p2, p3])
//   .then(result => {
//     console.log(result);
//   });




// 2-masala

// class Animal {
//   constructor(name) {
//     if (this.constructor === Animal) {
//       throw new Error("Animal abstract class — undan object yaratib bo'lmaydi");
//     }
//     this.name = name;
//   }
//   makeSound() {
//     throw new Error("makeSound() method override qilinishi shart");
//   }
// }
// class Dog extends Animal {
//   makeSound() {
//     return "Vov vov";
//   }
// }
// class Cat extends Animal {
//   makeSound() {
//     return "Miyov";
//   }
// }
// class Bird extends Animal {
//   makeSound() {
//     return "Chirp chirp";
//   }
// }
// let dog = new Dog("Rex");
// let cat = new Cat("Mushuk");
// let bird = new Bird("Qush");
// console.log(dog.name + " : " + dog.makeSound());
// console.log(cat.name + " : " + cat.makeSound());
// console.log(bird.name + " : " + bird.makeSound());





// // 3-masala
// class MathUtils {

//   static add(a, b) {
//     return a + b;
//   }
//   static isEven(num) {
//     return num % 2 === 0;
//   }
//   static max(a, b) {
//     return a > b ? a : b;
//   }
// }
// console.log(MathUtils.add(5, 3));        
// console.log(MathUtils.isEven(10));       
// console.log(MathUtils.max(7, 12));     



// 4-masala
// class User {
//   #age;

//   constructor(name, age) {
//     this.name = name;
//     this.setAge(age); 
//   }
//   setAge(age) {
//     if (age > 0 && age < 120) {
//       this.#age = age;
//     } else {
//       console.log("Yosh noto'g'ri kiritildi");
//     }
//   }
//   getAge() {
//     return this.#age;
//   }
// }
// let user1 = new User("Ali", 20);
// console.log(user1.getAge()); 
// user1.setAge(25);
// console.log(user1.getAge()); 
// user1.setAge(-5);
