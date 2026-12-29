const form = document.getElementById("registration-form");
const userName = document.getElementById("user-name");
const email = document.getElementById("e-mail");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

userName.addEventListener("input", function () {
  if (userName.value.trim() === "") {
    showError(userName, `${formatFieldName(userName)} is required`);
  } else {
    checkLength(userName, 3, 15);
  }
});

email.addEventListener("input", function () {
  if (email.value.trim() === "") {
    showError(email, `${formatFieldName(email)} is required`);
  } else {
    checkEmail(email);
  }
});

password.addEventListener("input", function () {
  if (password.value === "") {
    showError(password, `${formatFieldName(password)} is required`);
  } else {
    checkLength(password, 6, 25);
  }

  if (confirmPassword.value !== "") {
    checkPasswordsMatch(password, confirmPassword);
  }
});

confirmPassword.addEventListener("input", function () {
  if (confirmPassword.value === "") {
    showError(confirmPassword, `${formatFieldName(confirmPassword)} is required`);
  } else {
    checkPasswordsMatch(password, confirmPassword);
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const isRequiredValid = checkRequired([
    userName,
    email,
    password,
    confirmPassword,
  ]);
  let isFormValid = isRequiredValid;
  if (isRequiredValid) {
    const isUserNameValid = checkLength(userName, 3, 15);
    const isEmailValid = checkEmail(email);
    const isPasswordvalid = checkLength(password, 6, 25);
    const isPasswordsMatch = checkPasswordsMatch(password, confirmPassword);

    isFormValid =
      isUserNameValid && isEmailValid && isPasswordvalid && isPasswordsMatch;
  }

  if (isFormValid) {
    alert("Registration successful.");
    form.reset();

    document.querySelectorAll(".form-group").forEach((group) => {
      group.className = "form-group";
    });
  }
});

function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(
      input,
      `${formatFieldName(input)} must be at least ${min} characters.`,
    );
    return false;
  } else if (input.value.length > max) {
    showError(
      input,
      `${formatFieldName(input)} must be less than ${max} characters.`,
    );
    return false;
  } else {
    showSuccess(input);
    return true;
  }
}
function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, "Email is not valid");
    return false;
  }
}

function checkPasswordsMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, "Password do not match");
    return false;
  } else {
    showSuccess(input2);
    return true;
  }
}

function checkRequired(inputArr) {
  let isValid = true;

  inputArr.forEach((input) => {
    if (input.value.trim() === "") {
      showError(input, `${formatFieldName(input)} is required`);
      isValid = false;
    } else {
      showSuccess(input);
    }
  });
  return isValid;
}

function formatFieldName(input) {
  const name = input.id.replace(/-/g, " ");
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group error";
  const small = formGroup.querySelector("small");
  small.innerText = message;
}
function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group success";
  formGroup.querySelector("small").innerText = "";
}
