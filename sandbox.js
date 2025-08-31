//arguments & parameters

const speak = function(name = 'meera', time = 'afternoon'){
  console.log(`good ${time} ${name}`);
};

speak();
speak('ram');