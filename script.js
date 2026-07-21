//task 1
let fruits = ["Яблоко","Банан","Апельсин"]
console.log(fruits)
//task 2
console.warn(fruits[0],fruits[2])
fruits.push("Груша")
//task 3
fruits.pop()
fruits.shift()
console.log(fruits)
//task 4
fruits.forEach(fruit => {console.debug(fruit)})
//task 5
let lengths = fruits.map(fruit => fruit.length)
console.log(lengths)
//task 6
let numbers = [1,2,3,4,5,6,7,8,9,10]
let evenNumbers = numbers.filter(num => num % 2 === 0)
console.log(evenNumbers)
//task 7
let sum = numbers.reduce((acc, num) => acc + num, 0)
console.log(sum)
//task 8
console.log(numbers.find(num => num > 5))
//task 9
let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]
let array = arr1.concat(arr2)
console.error(array)
//task 10
let hasBanana = fruits.includes("Банан")
console.warn(hasBanana)
//task 11
let revFruits = fruits.reverse()
console.debug(revFruits)