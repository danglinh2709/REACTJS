// project 1
// var courseApi = "http://localhost:3000/courses";

// // fetch(courseApi)
// //   .then(function (respone) {
// //     return respone.json();
// //   })
// //   .then(function (courses) {
// //     console.log(courses);
// //   });

// fetch(courseApi)
//   .then((response) => response.json())
//   .then(console.log);

// a => a+a : nhận vào a và trả về a+a

// project 2
// var listCourseBlock = document.querySelector("#list-course");

var courseAPI = "http://localhost:3000/courses";

var isUpdate = false;
// nếu là true thì hiển thị nút Update, nếu là false thì hiển thị nút Create
var currentId = "";

function start() {
  getCourses(renderCourses);

  handleCreateForm();
}

// start() sẽ gọi hàm getCourses, hàm này sẽ gọi hàm renderCourses
start();

function getCourses(callback) {
  fetch(courseAPI)
    .then((response) => response.json())
    .then(callback);
}

function createCourse(data, callback) {
  var options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  fetch(courseAPI, options).then((response) => response.json().then(callback));
}

function handleDeleteCourses(id) {
  var options = {
    method: "DELETE",
  };
  fetch(courseAPI + "/" + id, options).then((response) =>
    response.json().then(function () {
      // getCourses(renderCourses);
    })
  );
}

function handleUpdateCourses(id, data, callback) {
  var options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  fetch(courseAPI + "/" + id, options)
    .then((response) => response.json())
    .then(callback);
}

function renderCourses(courses) {
  var listCourseBlock = document.querySelector("#list-course");
  var htmls = courses.map(function (course) {
    return `<li>
      <h4>${course.name}</h4>
      <p>${course.description}</p>
<button onclick="handleDeleteCourses('${course.id}')">&times;</button>
 <button onclick="updateCoursed('${course.id}', '${course.name}' , '${course.description}')">Update</button>
    </li>`;
  });

  listCourseBlock.innerHTML = htmls.join("");
}

// khi người dùng click vào nút Update, hàm này sẽ được gọi
function updateCoursed(id, name, description) {
  document.querySelector('input[name="name"]').value = name;
  document.querySelector('input[name="description"]').value = description;
  document.querySelector("#create").innerText = "Update";

  isUpdate = true;
  currentId = id;
}

function handleCreateForm() {
  var createBtn = document.querySelector("#create");
  createBtn.onclick = function () {
    // alert("Create button clicked");
    var name = document.querySelector('input[name="name"]').value;
    var description = document.querySelector('input[name="description"]').value;
    // console.log(name, description);

    var formData = {
      name: name,
      description: description,
    };
    /*
    createCourse(formData, function () {
      // Gửi dữ liệu formData đến API bằng phương thức POST
      // Khi server trả về phản hồi → nó sẽ gọi hàm callback mà bạn truyền vào.

      getCourses(renderCourses);

      // Khi POST thành công:
      // json-server lưu dữ liệu mới vào db.json.
      // createCourse chạy callback → getCourses(renderCourses).
      // getCourses fetch dữ liệu mới → renderCourses → giao diện được cập nhật.
    });*/

    if (!isUpdate) {
      // ===> CREATE
      createCourse(formData, function () {
        getCourses(renderCourses);
      });
    } else {
      // ===> UPDATE
      handleUpdateCourses(currentId, formData, function () {
        getCourses(renderCourses);
        document.querySelector("#create").innerText = "Create";
        isUpdate = false;
        currentId = null;
      });
    }
  };
}
