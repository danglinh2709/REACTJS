import "./App.css";
import demoPic from "../src/assets/img/beo.jpg";

let today = new Date().toLocaleDateString();
let time = new Date().toLocaleDateString();

const welcome = [
  "Chào mừng bạn đến với thế giới React",
  "Rất vui được chào đón bạn đến với thế giới React",
  "Chúng ta sẽ học các kiến thức về React",
];
function ranDomTitle() {
  return Math.floor(Math.random() * welcome.length);
}

function Header() {
  const title = welcome[ranDomTitle()];
  return (
    <>
      <h1>{title}</h1>
      <p>
        Hôm nay là <strong>{today}</strong>. Thời gian hiện tại:{" "}
        <strong>{time}</strong>.
      </p>
    </>
  );
}

const name = "Linh";
let isLogedIn = true;
let person = {
  name: "Nary",
  age: 10,
};
function DinamicValue() {
  return (
    <>
      {/*1. {} dùng để chèn **biểu thức** Javascript (expression) */}
      <h2>Chào {name}</h2>
      <p>Kết quả: {1 + 2 * 5}</p>
      {/* 2. {} kh chèn **câu lệnh** (statement) */}
      {/* <p>{if (true){"Đúng rồi"}}</p> */}

      {/* 3. Kết hợp với điều kiện (toán tử Ternary : ba ngôi)
      JXS kh hỗ trợ trực tiếp `if-else`, nhưng có thêr dùng toán tử ternary bên ngoài */}
      <p>{isLogedIn ? "Bạn đã đăng nhập" : "Hãy đăng nhập"}</p>

      {/* 4. Chèn thuộc tính đối tượng */}
      <p>
        Tên: {person.name}, Tuổi: {person.age}
      </p>

      {/* 5. Chèn hình ảnh vào thẻ img */}
      {/* <img src="src/assets/img/beo.jpg" alt="" /> */}
      <img src={demoPic} alt="" />
    </>
  );
}

function App() {
  return (
    <>
      <Header></Header>
      <DinamicValue></DinamicValue>
    </>
  );
}

export default App;
