const elRange = document.getElementById("range");
const elLength = document.getElementById("length");
const elUppercase = document.getElementById("uppercase");
const elLowercase = document.getElementById("lowercase");
const elNumbers = document.getElementById("numbers");
const elSymbols = document.getElementById("symbols");
const elRandomPassword = document.getElementById("randomPassword");
const elGenerateBtn = document.getElementById("generateBtn");
const elCopy = document.getElementById("copy");
const elCopied = document.getElementById("copied");

const elEmpty = document.getElementById("empty");
const elTooWeak = document.getElementById("tooWeak");
const elWeak = document.getElementById("weak");
const elMedium = document.getElementById("medium");
const elStrong = document.getElementById("strong");



elRange.addEventListener("input", (event) => {
  console.log(event.target.value);
  elLength.textContent = event.target.value;
});





elGenerateBtn.addEventListener("click", () => {
  elRandomPassword.classList.remove("opacity-25");
  let characters = "";
  const upperCases = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerCases = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
  if (elUppercase.checked) {
    characters += upperCases;
  }
  if (elLowercase.checked) {
    characters += lowerCases;
  }
  if (elNumbers.checked) {
    characters += numbers;
  }
  if (elSymbols.checked) {
    characters += symbols;
  }
  if (characters.length === 0) {
    return;
  }

  let password = "";
  const charactersLength = characters.length;
  for (let i = 0; i < elLength.textContent; i++) {
    const randomIndex = Math.floor(Math.random() * charactersLength);
    password += characters.charAt(randomIndex);
  }
  elRandomPassword.textContent = password;
});


elCopy.addEventListener("click", () => {
  if (!elRandomPassword.classList.contains("opacity-25")){
    elCopied.classList.remove("hidden")};
  setTimeout(() => {
    elCopied.classList.add("hidden");
  }, 1000);
  const password = elRandomPassword.textContent;
  if (elRandomPassword.classList.contains("opacity-25")) {
    return;
  }
  navigator.clipboard.writeText(password);
});



elGenerateBtn.addEventListener("click", () => {
  const checkboxes = [elUppercase, elLowercase, elNumbers, elSymbols];
  let checkedCount = 0;
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      checkedCount++;
    }
  });
  
  elEmpty.style.display = "none";
  elTooWeak.style.display = "none";
  elWeak.style.display = "none";
  elMedium.style.display = "none";
  elStrong.style.display = "none";

  if (checkedCount === 0) {
    elEmpty.style.display = "block";
    elRandomPassword.classList.add("opacity-25");
  } else if (checkedCount === 1) {
    elTooWeak.style.display = "block";
  } else if (checkedCount === 2) {
    elWeak.style.display = "block";
  } else if (checkedCount === 3) {
    elMedium.style.display = "block";
  } else if (checkedCount === 4) {
    elStrong.style.display = "block";
  }

});