const animal = {
    tail: "mini"
}

const rabbit = Object.create(animal)

rabbit.speak = false


const longEar = Object.create(rabbit)
longEar.length = 9


console.log(longEar.tail)
console.log(longEar.speak)
console.log(longEar.length)