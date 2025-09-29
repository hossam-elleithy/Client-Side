function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { console.log(this.name + " makes a sound"); };

function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.bark = function () { console.log(this.name + " barks!"); };

const a = new Animal("Generic Animal");
a.speak();

const d = new Dog("Rex");
d.speak();
d.bark();
