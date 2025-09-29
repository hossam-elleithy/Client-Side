// 1- Write a function that greets a user, using a default parameter for the name.
function greet(name = "User") {
    return `Hello, ${name}!`;
}
console.log(greet());
console.log(greet("Hossam"));
//2- Write a function that calculates the total price with a default tax rate parameter.
function culc(price, taxRate) {
    return price + price * taxRate;
}
console.log(culc(100, 0.2));
//3- Write a function that creates a user object, using a default role parameter.
function createUser(name, role = "user") {
    return { name, role };
}
console.log(createUser("Ali"));
console.log(createUser("Mona", "admin"));
//4- Write a function that multiplies any number of arguments using the rest operator.
function multiplyAll(...nums) {
    return nums.reduce((acc, n) => acc * n, 1);
}
console.log(multiplyAll(2, 3, 4));
//5- Write a function that multiplies the first argument by the sum of all the rest using the rest operator.
function mult(first, ...rest) {
    const sum = rest.reduce((acc, n) => acc + n, 0);
    return first * sum;
}
console.log(mult(2, 3, 4, 5));
//6- Write a function that takes a variable number of strings and returns them as a single array using the rest operator.
function collectStrings(...strings) {
    return strings;
}
console.log(collectStrings("a", "b", "c"));
//7- Create a new array by combining two arrays using the spread operator.
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];
console.log(combined);
//8- Copy an array using the spread operator.
const original = [10, 20, 30];
const copy = [...original];
console.log(copy);
//9- Merge two objects into one using the spread operator.
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };
console.log(merged);
//10- Update a property in an object using the spread operator to create a new object.
const user = { name: "Sara", age: 25 };
const updatedUser = { ...user, age: 26 };
console.log(updatedUser);
//11- Destructure an array to get the first and second elements into variables.
const numbers = [100, 200, 300];
const [first, second] = numbers;
console.log(first, second);
//12- Destructure an array to get the first element and the rest into another array.
const [head, ...tail] = numbers;
console.log(head, tail);
//13- Destructure an object to extract two properties into variables.
const person = { name: "Omar", age: 30, city: "Cairo" };
const { name, age } = person;
console.log(name, age);
//14- Destructure an object and rename the extracted properties.
const { name: personName, city: personCity } = person;
console.log(personName, personCity);
//15- Write a function that takes an object as a parameter and uses destructuring in the parameter list to extract specific properties.
function showUser({ name, age }) {
    return `Name: ${name}, Age: ${age}`;
}
console.log(showUser(person));