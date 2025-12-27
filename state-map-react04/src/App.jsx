import "./App.css";
import Book from "./Book";

const myBooks = ["sách hay", "Lập trình cùng tuhoc.css", "Kỹ năng sống"];
function App() {
  return (
    <>
      {/* <div className="box-parent">
        <h2>DANH SÁCH SÁCH YÊU THÍCH</h2>
        <div className="box-chilrent">
          <p>Sách hay</p>
          <p>Lập trình cùng tuhoc.css</p>
          <p>Kỹ năng sống</p>
        </div>
      </div> */}

      <div className="box-parent">
        <h2>DANH SÁCH SÁCH YÊU THÍCH</h2>
        <ul className="box-chilrent">
          {/* <Book title={myBooks[0]} /> */}
          {myBooks.map((book, index) => (
            <Book title={book} key={index} />
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
