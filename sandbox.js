// object literals

let user = {
  name: 'james',
  age: 25,
  email: 'james@gmail.com',
  location: 'winnipeg',
  blogs: ['hello world', 'cooking skills']
};

console.log(user);
console.log(user.name);

user.age = 29;
console.log(user.age);

const key = 'location';

console.log(user['email']);
user['name'] = 'henry';
console.log(user['name']);

console.log(typeof user);