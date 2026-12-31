// for object
const user = { firstName: "Sara",
    role: "editor", 
    address: 
    { city: "Karachi" ,
     country: "pakistan" }
};
console.log(user.role);

// 1. Basic extraction
// const { firstName, role } = user;
// console.log(firstName, role);

//2. cannot change values

const {firstName ="amna"} = user
console.log(firstName);

//3. Rename keys (alias)
const { firstName: userName, role: job } = user;
console.log(userName, job);


//4. add new property
const {age = 40} = user;
console.log(age, job, userName);


//5. Nested destructuring
const { address: { city } } = user;
console.log(city);


//6. Rest object
const { role: userRole, ...restUser } = user;
console.log(userRole, restUser);

// 7. spread operator
const defaults = { theme: "light", notification :true, prices: "fixed"};
const userPrefs = { theme: "dark" };

// Spread merges them on the right; destructuring extracts `theme` on the left
const { theme, notification, prices} = { ...defaults, ...userPrefs };
console.log(theme, notification, prices);        

