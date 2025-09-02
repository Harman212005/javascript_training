// object literals

// const blogs = [
//   { title: 'hello world', likes: 4 },
//   { title: 'cooking skils', likes: 6 }
// ];

// console.log(blogs);


let user = {
  name: 'james',
  age: 25,
  email: 'james@gmail.com',
  location: 'winnipeg',
  blogs: [
    { title: 'hello world', likes: 4 },
    { title: 'cooking skils', likes: 6 }],
  login(){
    console.log('user logged in');
  },
  logout(){
    console.log('user logged out');
  },
  logBlogs(){
    // console.log(this.blogs);
    console.log('user wrote following blogs:');
    this.blogs.forEach(blog => {
      console.log(blog.title, blog.likes);
    })
  console.log(this);
  }
};

user.logBlogs();
console.log(this);