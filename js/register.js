// Lấy ra các phần từ trong DOM
const formRegisterElement = document.querySelector("#form-register");
const emailInputElement = document.querySelector("#email");
const usernameInputElement = document.querySelector("#username");
const passwordInputElement = document.querySelector("#password");
const errorElement = document.querySelector("#error");

const userLocals = JSON.parse(localStorage.getItem("users")) || [];

// Kiểm tra định dạng email
function validateEmail(email) {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
}

// Hàm kiểm tra định dạng mật khẩu
function validatePassword(password) {
  // (?=.*\d)    : Ít nhất 1 chữ số (0-9)
  // (?=.*[a-z]) : Ít nhất 1 chữ thường (a-z)
  // (?=.*[A-Z]) : Ít nhất 1 chữ hoa (A-Z)
  // .{8,}       : Độ dài từ 8 ký tự trở lên
  const regex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

  return regex.test(password);
}

// Lắng nghe sự kiện submit form
formRegisterElement.addEventListener("submit", function (event) {
  // Ngăn chặn hành động load lại trang của form
  event.preventDefault();

  //   Kiểm tra email
  if (emailInputElement.value.trim() === "") {
    errorElement.style.display = "block";
    errorElement.textContent = "Email is not empty.";
    return;
  } else {
    // Bắt lỗi không đúng định dạng
    if (!validateEmail(emailInputElement.value)) {
      errorElement.style.display = "block";
      errorElement.textContent = "Email is not valid.";
      return;
    } else {
      errorElement.style.display = "none";
      errorElement.textContent = "";
    }
  }

  //   Kiểm tra username
  if (usernameInputElement.value.trim() === "") {
    errorElement.style.display = "block";
    errorElement.textContent = "Username is not empty.";
    return;
  } else {
    errorElement.style.display = "none";
    errorElement.textContent = "";
  }

  //   Kiểm tra mật khẩu
  if (passwordInputElement.value.trim() === "") {
    errorElement.style.display = "block";
    errorElement.textContent = "Password is not empty.";
    return;
  } else {
    // Kiểm tra độ dài của mật khẩu
    if (!validatePassword(passwordInputElement.value.trim())) {
      errorElement.style.display = "block";
      errorElement.textContent = "Password is not valid.";
      return;
    } else {
      errorElement.style.display = "none";
      errorElement.textContent = "";
    }
  }

  //   Gom tất cả dữ liệu trong Form thành 1 đối tượng
  const newUser = {
    id: Math.ceil(Math.random() * 100000000000),
    username: usernameInputElement.value.trim(),
    email: emailInputElement.value.trim(),
    password: passwordInputElement.value.trim(),
    role: "ADMIN",
    status: true,
    birthday: "",
  };

  //  Thêm dữ liệu vào mảng
  userLocals.unshift(newUser);

  // Lưu dữ liệu lên localStorage
  localStorage.setItem("users", JSON.stringify(userLocals));

  //   Chuyển hướng về trang đăng nhập
  window.location.href = "login.html";
});
