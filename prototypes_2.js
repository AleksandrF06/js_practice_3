function checkPropertyInPrototype(prop, obj) {
    let testObj = {}
    testObj.OwnProperty = obj.hasOwnProperty(prop)
    testObj.inPropertyChain = prop in obj
    return testObj
}







// Создаем прототип
const animal = {
  eats: true
};

// Создаем объект с этим прототипом
const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(checkPropertyInPrototype('jumps', rabbit));
// { ownProperty: true, inPrototypeChain: true }

console.log(checkPropertyInPrototype('eats', rabbit));
// { ownProperty: false, inPrototypeChain: true }

console.log(checkPropertyInPrototype('nonexistent', rabbit));
// { ownProperty: false, inPrototypeChain: false }