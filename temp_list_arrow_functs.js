
const welcomeMessage = `
  Welcome to Module 1 of Web develop!
  These are the topics we'll be covering:
  - HTML
  - CSS
  - Javascript
`;

console.log(welcomeMessage);

const createUserCard = (user) => {
  return `
    <div class="user-card">
      <h2>${user.name}</h2>
      <p>Age: ${user.age}</p>
      <p>Email: ${user.email}</p>
    </div>
  `;
};

const user = { name: "Kamvalethu", age: 24, email: "kamvalethumgolozeli258@gmail.com" };
console.log(createUserCard(user));


function add(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;

console.log(addArrow(5, 7));


const numbers = [1, 2, 3, 4, 5];


const doubled = numbers.map(num => num * 2);
const even = numbers.filter(num => num % 2 === 0);
const sum = numbers.reduce((total, num) => total + num, 0);

console.log("Doubled:", doubled);
console.log("Even:", even);
console.log("Sum:", sum);