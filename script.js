let user = {
    name: "Alex",
    age: 25,
    city: "New York"
};

const { name, age, city } = user;

document.querySelector("#name").innerText = "Name: " + name;
document.querySelector("#age").innerText = "Age: " + age;
document.querySelector("#city").innerText = "City: " + city;