import { useState } from "react";
import "./App.css";

function App() {
  // khởi tạo state dưới dạng object với nhiều trường input (thuộc tính)
  const [user, setUser] = useState({ fullName: "", email: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prevUser) => ({
      ...prevUser, // sử dụng toán tử spread để trải dài fullName và email, lấy giá trị cũ để cập nhật
      // tại sao lại dùng toán tử spread? vì nếu không dùng, state sẽ bị ghi đè, chỉ giữ lại trường input hiện tại

      // ví dụ: nếu không dùng toán tử spread, khi cập nhật trường email thì fullName sẽ bị mất

      [name]: value, // cập nhật giá trị của trường input hiện tại
      // name là tên của trường input, value là giá trị mới nhập vào
      // [name] là cú pháp để sử dụng giá trị của biến name làm key trong object
      // ví dụ: nếu name là "fullName" thì [name] sẽ là "fullName", nếu name là "email" thì [name] sẽ là "email"
      // giá trị của trường input sẽ được cập nhật vào object user
    }));
  };

  return (
    <>
      <h2>Cập nhật thông tin cá nhân</h2>
      <label>
        Họ và tên:
        <input
          type="text"
          name="fullName"
          value={user.fullName}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        <input
          type="text"
          name="email"
          value={user.email}
          onChange={handleChange}
        />
      </label>
      <br />
      <h3>Thông tin đã nhập</h3>
      <p>Họ và tên: {user.fullName}</p>
      <p>Email: {user.email}</p>
    </>
  );
}

export default App;
