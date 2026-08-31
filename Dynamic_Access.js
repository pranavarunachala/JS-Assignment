
const product={
    name : "Rahul",
    email : "Rahul@gmail.com"
};
product["isloggedin"]=true;
console.log(product);

const keys = Object.values(product);
console.log(keys);

const entities = Object.entries(product);
console.log(entities);



