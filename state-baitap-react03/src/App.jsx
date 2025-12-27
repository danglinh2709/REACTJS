import { useState } from "react";

export default function App() {
  const [isSelected, setIsSelect] = useState(false);

  function ClickButton() {
    setIsSelect(true);
    // hoặc sử dụng hàm arrow function : setIsSelect((prev)=> !prev)
    // cách chuẩn nhất để tạo hiệu ứng toggle (bật/tắt)
    // prev: giá trị trước đó ( vd:đang tắt) chuyển về giá trị sau !prev: nghịch đảo (bật lên)
    // ban đầu đang false => true
  }
  return (
    <div className="container">
      <p className={isSelected ? "active" : undefined}>Click vào em!</p>
      <button onClick={ClickButton}>Toggle btn</button>
    </div>
  );
}
