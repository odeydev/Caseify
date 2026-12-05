// getting element

const input = document.querySelector("#input");

const defaultBtn = document.querySelector("#none");
const upperCaseBtn = document.querySelector("#upperCase");
const lowerCaseBtn = document.querySelector("#lowerCase");
const capitalizeBtn = document.querySelector("#capitalize");

// functions

const convertToUpperCase = () => {
  input.value = input.value.toUpperCase();
};

const convertToLowerCase = () => {
  input.value = input.value.toLowerCase();
};
const convertToDefault = () => {
  input.value = input.value;
};

const capitalize = () => {
  alert("Sorry this feature is not available yet...");
};

// actions

defaultBtn.addEventListener("click", () => {
  convertToDefault();
});

upperCaseBtn.addEventListener("click", () => {
  convertToUpperCase();
});

lowerCaseBtn.addEventListener("click", () => {
  convertToLowerCase();
});

capitalizeBtn.addEventListener("click", () => {
  capitalize();
});
