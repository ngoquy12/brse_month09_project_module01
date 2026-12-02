// Lấy ra các phần từ trong DOM
const formRegisterElement = document.querySelector("#form-register");
const emailInputElement = document.querySelector("#email");
const usernameInputElement = document.querySelector("#username");
const passwordInputElement = document.querySelector("#password");
const errorElement = document.querySelector("#error");

// Kiểm tra định dạng email

function validateEmail(email) {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
}

// Lắng nghe sự kiện submit form
formRegisterElement.addEventListener("submit", function (event) {
  // Ngăn chặn hành động load lại trang của form
  event.preventDefault();

  if (emailInputElement.value.trim() === "") {
    errorElement.style.display = "block";
    errorElement.textContent = "Email is not empty.";
  } else {
    // Bắt lỗi không đúng định dạng
    if (!validateEmail(emailInputElement.value)) {
      errorElement.style.display = "block";
      errorElement.textContent = "Email is not valid.";
    } else {
      errorElement.style.display = "none";
      errorElement.textContent = "";
    }
  }
});
