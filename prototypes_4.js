function cloneWithPrototype(obj) {
    const newObj = Object.create(Object.getPrototypeOf(obj))
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            newObj[key] = obj[key]
        }
    }
    return newObj
}




// Пример использования:
const originalObject = {
  a: 1,
  b: 2,
};

originalObject.prototypeMethod = function() {
  return this.a + this.b;
};

const clonedObject = cloneWithPrototype(originalObject);

console.log(clonedObject); // { a: 1, b: 2 }
console.log(Object.getPrototypeOf(clonedObject) === Object.getPrototypeOf(originalObject)); // true
console.log(clonedObject.prototypeMethod); // undefined,  prototypeMethod не является собственным свойством
originalObject.__proto__.prototypeMethod = function() { return this.a + this.b};

const clonedObject2 = cloneWithPrototype(originalObject);

console.log(clonedObject2.prototypeMethod()); // 3