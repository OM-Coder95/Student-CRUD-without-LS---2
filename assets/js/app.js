const cl = console.log;

const form = document.getElementById("form");
const stdContainer = document.getElementById("stdContainer");
const fnameControl = document.getElementById("fname");
const lnameControl = document.getElementById("lname");
const ageControl = document.getElementById("age");

const contactControl = document.getElementById("contact");
const emailControl = document.getElementById("email");
const cityControl = document.getElementById("city");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

// Database

let stdArr = [
  {
    id: 101,
    fname: "Rahul",
    lname: "Sharma",
    age: "21",
    gender: "male",
    contact: "9823898893",
    email: "rahul@gmail.com",
    city: "Pune",
  },
  {
    id: 102,
    fname: "Priya",
    lname: "Patil",
    age: "22",
    gender: "female",
    contact: "8765432109",
    email: "priya@gmail.com",
    city: "Mumbai",
  },
  {
    id: 103,
    fname: "Amit",
    lname: "Jadhav",
    age: "20",
    gender: "male",
    contact: "7654321098",
    email: "amit@gmail.com",
    city: "Solapur",
  },
  {
    id: 104,
    fname: "Sneha",
    lname: "Kulkarni",
    age: "23",
    gender: "female",
    contact: "9543216780",
    email: "sneha@gmail.com",
    city: "Nashik",
  },
];

// Functions

// ShowOnUI

function showOnUI(arr) {
  let result = "";

  arr.forEach((ele, i) => {
    result += `
                            <tr id="${ele.id}">
                                <td>${i + 1}</td>
                                <td>
                                    <strong>${ele.fname + " " + ele.lname}</strong>
                                    <br>
                                    <small>${ele.email}</small>
                                </td>

                                <td>${ele.age}</td>
                                <td>${ele.gender}</td>
                                <td>
                                    ${ele.contact}
                                    <br>
                                    <small>${ele.city}</small>
                                </td>

                                <td class="d-flex justify-content-between">
                                    <button class="btn btn-sm btn-primary" onclick = "editStd(this)">edit</button>
                                    <button class="btn btn-sm btn-danger" onclick = "removeStd(this)">delete</button>
                                </td>
                            </tr>`;
  });
  stdContainer.innerHTML = result;
}

showOnUI(stdArr);

// Create Tr

function createTr(obj) {
  let tr = document.createElement("tr");

  tr.id = obj.id;

  tr.innerHTML = `
         <td>${stdArr.length}</td>
                                <td>
                                    <strong>${obj.fname + " " + obj.lname}</strong>
                                    <br>
                                    <small>${obj.email}</small>
                                </td>

                                <td>${obj.age}</td>
                                <td>${obj.gender}</td>
                                <td>
                                    ${obj.contact}
                                    <br>
                                    <small>${obj.city}</small>
                                </td>

                                <td class="d-flex justify-content-between">
                                    <button class="btn btn-sm btn-primary" onclick = "editStd(this)">edit</button>
                                    <button class="btn btn-sm btn-danger" onclick = "removeStd(this)">delete</button>
                                </td>`;
  stdContainer.append(tr);
}

// Editing Student

function editStd(ele) {
  let editId = Number(ele.closest("tr").id);

  let editObj = stdArr.find((ele) => ele.id === editId);

  if (!editObj) return;

  fnameControl.value = editObj.fname;
  lnameControl.value = editObj.lname;
  ageControl.value = editObj.age;

  document.querySelector(
    `input[name="gender"][value="${editObj.gender}"]`,
  ).checked = true;

  contactControl.value = editObj.contact;
  emailControl.value = editObj.email;
  cityControl.value = editObj.city;

  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-edit-id", editId);
}

// Updating Student

function onUpdateClick(event) {
  let updateId = Number(event.target.dataset.editId);

  let getIndex = stdArr.findIndex((ele) => ele.id === updateId);

  if (getIndex === -1) return;

  let fname = fnameControl.value.trim();
  let lname = lnameControl.value.trim();
  let age = ageControl.value.trim();
  let gender = document.querySelector(`input[name="gender"]:checked`);
  let contact = contactControl.value.trim();
  let email = emailControl.value.trim();
  let city = cityControl.value.trim();

  if (
    fname === "" ||
    lname === "" ||
    age === "" ||
    !gender ||
    contact === "" ||
    email === "" ||
    city === ""
  ) {
    Swal.fire({
      title: "Required!",
      text: "Please fill all the fields.",
      icon: "warning",
      timer: 1500,
    });

    return;
  }

  updateBtn.removeAttribute("data-edit-id");

  let updatedObj = {
    id: updateId,
    fname: fname,
    lname: lname,
    age: age,
    gender: gender.value,
    contact: contact,
    email: email,
    city: city,
  };

  stdArr[getIndex] = updatedObj;
  Swal.fire({
    title: "Updated!",
    text: "Student updated successfully.",
    icon: "success",
    timer: 1500,
  });

  let td = [...document.getElementById(updateId).children];

  td[1].querySelector("strong").innerText =
    `${updatedObj.fname} ${updatedObj.lname}`;
  td[1].querySelector("small").innerText = updatedObj.email;
  td[2].innerText = updatedObj.age;
  td[3].innerText = updatedObj.gender;
  td[4].innerText = updatedObj.contact;
  td[4].querySelector("small").innerText = updatedObj.city;

  form.reset();

  updateBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");
}

// Removing Student

function removeStd(ele) {
  let removeId = Number(ele.closest("tr").id);

  let getConfirmed = confirm(
    "Are you sure, You Want to delete this Sutdent Information?",
  );

  if (getConfirmed) {
    let getIndex = stdArr.findIndex((ele) => ele.id === removeId);

    if (getIndex === -1) return;

    stdArr.splice(getIndex, 1);
    Swal.fire({
      title: "Deleted!",
      text: "Student deleted successfully.",
      icon: "success",
      timer: 1500,
    });

    ele.closest("tr").remove();

    let srno = [
      ...document.querySelectorAll(`#stdContainer tr td:first-child`),
    ];

    srno.forEach((ele, i) => (ele.innerText = i + 1));
  }
}

function onStdAdd(event) {
  event.preventDefault();

  let fname = fnameControl.value.trim();
  let lname = lnameControl.value.trim();
  let age = ageControl.value.trim();
  let gender = document.querySelector(`input[name="gender"]:checked`);
  let contact = contactControl.value.trim();
  let email = emailControl.value.trim();
  let city = cityControl.value.trim();

  if (
    fname === "" ||
    lname === "" ||
    age === "" ||
    !gender ||
    contact === "" ||
    email === "" ||
    city === ""
  ) {
    Swal.fire({
      title: "Required!",
      text: "Please fill all the fields.",
      icon: "warning",
      timer: 1500,
    });

    return;
  }

  let newStdObj = {
    id: Date.now(),
    fname: fname,
    lname: lname,
    age: age,
    gender: gender.value,
    contact: contact,
    email: email,
    city: city,
  };

  stdArr.push(newStdObj);

  Swal.fire({
    title: "Created!",
    text: "Student created successfully.",
    icon: "success",
    timer: 1500,
  });

  createTr(newStdObj);
  form.reset();
}

form.addEventListener("submit", onStdAdd);
updateBtn.addEventListener("click", onUpdateClick);
