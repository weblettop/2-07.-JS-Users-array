'use strict'
function User(id, name, surname, age, isMale, email, isSubscribed) {
  this.id = id;
  this.firstName = name;
  this.lastName = surname;
  this.age = age;
  this.isMale = isMale;
  this.email = email;
  this.isSubscribed = isSubscribed;
}

User.prototype.getFullName = function(){

    return `Ім\'я користувача: ${this.firstName} ${this.lastName}`
}

const users = [];

for (let i = 0; i < 10; i++) {
  const user = new User(
    i + 1,
    `Username${i}`,
    `Usersurname${i}`,
    Math.floor(Math.random() * 90),
    Math.random() < 0.5,
    `useremail${i}@gmail.com`,
    Math.random() < 0.5
  );
  users.push(user);
}

console.log(users)
console.log('**************************')
// * прописати метод getFullName() (повертає рядок з повним ім'ям) для користувача. Загальну логіку (тобто зазначений метод) винести в прототип.

// Реалізувати мінімум 4 завдання:
// Отримати масив користувачів, які не підписані (not subscribed).
const userNotSubscribed = users.filter(u => !u.isSubscribed);
console.log('Не підписані:', userNotSubscribed);
// Вивести список повних імен користувачів.
const fullName = users.map(u => u.getFullName() )
console.log('Повні імена', fullName)
// Отримати масив повних імен осіб жіночої статі шкільного віку (6 – 18 років).
const allNameFemale = users.filter( u => !u.isMale && u.age >=6 && u.age <=18).map( u => u.getFullName())
console.log(`'Повні імена жіноча стать' ${allNameFemale}`)

// Видалити з масиву користувача з email  useremail5@gmail.com.

const userEmail = users.filter(u => u.email !== 'useremail5@gmail.com')
console.log('Масив без користувача з email:', userEmail )
// Змінити email користувачу з id 2 (можна спробувати використати find).
const userChangeId = users.find(u => u.id === 2)
if(userChangeId) userChangeId.email = 'newEmail@com' ;
console.log('Змінено дані email користувача з ID: 2', userChangeId)
// *Визначити, який відсоток користувачів підписані (subscribed).
const usersSub = users.filter(u => u.isSubscribed).length;
const persent = usersSub/users.length*100;
console.log(`Відсоток підписаних: ${persent.toFixed(0)}`)
// *Знайти середній вік користувачів (спробувати використати reduce).
const middleAge = users.reduce((acc, u) => acc + u.age, 0) / users.length;


console.log(`Середній вік користувачів: ${middleAge.toFixed(1)}`)

