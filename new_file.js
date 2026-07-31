// using this file to practice some JS conditional syntax

const select = document.querySelector("select");
// const makes constant variable that cant be reassigned 
// select is variable name
// document represents the entire HTML web page currently loaded in the browser 
// querySelector("select") is a built-in method that searches the page for an element matching the given CSS selector 
// basically we are assigning the first CSS selector in the HTML doc and assigning it to the variable select 
// use case 1: read the currently chosen option using select.value 
// use case 2: listen for user changes by adding an event listener 

const para = document.querySelector("p");
// querySelector("p") searches html doc for element "p" and assigned it to variable para

select.addEventListener("change", setWeather);
// if there is a change in select selection, execute setWeather function
// select is the HTML dropdown menu element we are interacting w
// addEventListener is a tool that waits for a specific action to happen on that element
// "change" is the specific action it waits for, its an event name built into JS
// setWeather is the name of the JS function that runs automatically the moment the change happens  

//nested if else statement practice
const dropdown = document.getElementById("weather"); //searches html doc for specific tag w the 'weather' id and assigns it to dropdown variable
const container = document.getElementById("extra");

dropdown.addEventListener("change", nestedifElse);
//if there is a change in the dropdown selection, execute nestedifElse function

function nestedifElse() {
    if (dropdown.value === "sunny") {
        container.style.display = "block"; //show the input
    } else {
        container.style.display = "none"; //hide the input
    }
}

const temperature = document.getElementById("userInput");
/* const temp = Number(document.getElementById("userInput").value); 
this line must be inside setweather so that the temp get supdated everytime user input change otherwise it only runs one time */
// cant just use document.getElementById because thats the entire html <input> element not just the number we want

temperature.addEventListener("input", setWeather);
//event listener only works on HTML element
/*
The "input" event occurs whenever the user:

types a character
deletes a character
pastes text
cuts text

So "input" is not the name of your text box. It's the name of the event you're listening for.
*/

function setWeather() {
    const choice = select.value;
    const temp = Number(document.getElementById("userInput").value); 
    if (choice === "sunny") {
        if (temp < 86) {
            para.textContent = `It is ${temp} degrees outside — nice and sunny. Let's go out to the beach, or the park, and get an ice cream.`;
        } else if (temp >= 86) {
            para.textContent = `It is ${temp} degrees outside — REALLY HOT! If you want to go outside, make sure to put some sunscreen on.`;
        }
// if wanna use ${} must use ` instead of air quotes
// ${} only works on values/variables, not HTML elements

    } else if (choice === "rainy") {
        para.textContent = "Rain is falling outside; take a rain coat and an umbrella, and don't stay out for too long.";
    } else if (choice === "snowing") {
        para.textContent = "The snow is coming down -- it is freezing! Best to stay in with a cup of hot chocolate, or go build a snowman.";
    } else if (choice === "overcast") {
        para.textContent = "It isn't raining, but the sky is grey and gloomy; it coudl turn any minute, so take a rain coat just in case.";
    } else {
        para.textContent = "";
    }
} 
// use of if, else if, else conditional statements

// use of boolean values as conditional statements 
let cheese = "Cheddar"; //not an empty string, thus will return true if tested as conditional
if (cheese) {
    console.log("Yay! Cheese available for making cheese on toast.")
} else {
    console.log("No cheese on toast for you todday.");
}

// another example
let shoppingDone = false; //setting default value of shoppingDone as false
let childAllowance;

if (shoppingdone) { //this is asking if shoppingDone is true. if true, execute if block. if false execute else block. 
    childAllowance = 10;
} else {
    childAllowance = 5;
}

//nesting if...else statements example
if (choice === "sunny") {
    if (temperature < 86) {
        para.textContent = "It is ${temperature} degrees outside — nice and sunny. Let's go out to the beach, or the park, and get an ice cream.";
} else if (temperature >= 86) {
    para.textContent = "It is ${temperature} degrees outside — REALLY HOT! If you want to go outside, make sure to put some sunscreen on.";
}
}
