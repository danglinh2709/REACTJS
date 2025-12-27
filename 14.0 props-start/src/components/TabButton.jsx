// ==========================================================CHILDREN PROPS
// export default function TabButton(props) {
//   return (
//     <li>
//       <button>{props.children}</button>
//     </li>
//   );
// }

// ===========================================================JS
// const btn = document.querySelector("button");
// btn.addEventListener("click",()=>{
//   // work
// })

//TRUYỀN HÀM SỰ KIỆN TỪ COMPONENT CHA VÀO TABBUTTON
//1. Định nghĩa hàm xử lý sự kiện tại App.jsx (component cha)
//2. Truyền hàm xử lý sự kiện đó qua prop vào TabButton

// ============================================================use destructuring
export default function TabButton({ children, onSelect }) {
  // function handleClick() {
  //   alert("Nút bấm được click");
  // }

  return (
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}

// export default function TabButton({ label }) {
//   return (
//     <li>
//       <button>{label}</button>
//     </li>
//   );
// }
