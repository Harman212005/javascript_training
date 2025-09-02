// object literals

let user = {
  name: 'james',
  age: 25,
  email: 'james@gmail.com',
  location: 'winnipeg',
  blogs: ['hello world', 'cooking skills'],
  login: function(){
    console.log('user logged in');
  },
  logout: function(){
    console.log('user logged out');
  }
};

user.login();
user.logout();

const name = 'henry';
name.toUppercase();