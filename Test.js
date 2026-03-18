const btn = document.getElementById("btn");

btn.onclick = function () {
  const name = document.getElementById("name").value;
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const repass = document.getElementById("repass").value;

  if (name == "" || user == "" || pass == "" || repass == "") {
    alert("Khong duoc de trong");
    return;
  }

  if (user.length < 4) {
    alert("User it nhat 4 ky tu");
    return;
  }

  if (pass.length < 6) {
    alert("Pass it nhat 6 ky tu");
    return;
  }

  if (pass != repass) {
    alert("Mat khau khong khop");
    return;
  }

  const data = localStorage.getItem("users");
  let users = [];

  alert("Dang ky thanh cong!");

  document.getElementById("name").value = "";
  document.getElementById("user").value = "";
  document.getElementById("pass").value = "";
  document.getElementById("repass").value = "";
};
