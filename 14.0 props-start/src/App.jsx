import { useState } from "react";

import Header from "./components/Header/Header.jsx";
import MainContent from "./components/MainContent/MainContent.jsx";
import { myData } from "../data.js";
import TabButton from "./components/TabButton.jsx";

function App() {
  const [selectedTopic, setSelectedTopic] = useState("Vui lòng click vào nút");

  // const [giá trị hiện tại, function giá trị muốn cập nhật  = useState(giá trị khởi tạo)]
  // let tabContent = "Nội dung";

  function handleSelect(selecteddButton) {
    // alert(`${selecteddButton} đc chọn`);
    // tabContent = selecteddButton;
    // console.log(`${tabContent} trong hàm`);

    setSelectedTopic(selecteddButton);
  }

  return (
    <>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Khái niệm chính trong React</h2>
          <ul>
            {/* <MainContent {...myData[0]} />

            <MainContent {...myData[1]} />

            <MainContent {...myData[2]} />

            <MainContent {...myData[3]} /> */}

            {myData.map((item) => (
              <MainContent key={item.title} {...item} />
            ))}
            {/* toán tử spread {...item}: trả về các phần tử */}

            {/* <MainContent
              image={myData[0].image}
              title={myData[0].title}
              desc={myData[0].desc}
            />

            <MainContent
              image={myData[1].image}
              title={myData[1].title}
              desc={myData[1].desc}
            />

            <MainContent
              image={myData[2].image}
              title={myData[2].title}
              desc={myData[2].desc}
            />

            <MainContent
              image={myData[3].image}
              title={myData[3].title}
              desc={myData[3].desc}
            /> */}
          </ul>
        </section>

        <section title="Examples" id="examples">
          {/* prettier-ignore */}
          <menu>
           
            <TabButton onSelect={()=> {handleSelect("components")}}>Components</TabButton>
            <TabButton onSelect={()=> {handleSelect("jpx")}}>JXS</TabButton>
            <TabButton onSelect={()=> {handleSelect("props")}}>Props</TabButton>
            <TabButton onSelect={()=> {handleSelect("state")}}>State</TabButton>
{/* kích vào components thì lắng nghe sự kiện onSelect hàm handleSelect đc gọi */}
            {/* <TabButton label="button1"></TabButton> */}
          </menu>
          {/* {tabContent} */}
          {selectedTopic}
        </section>
      </main>
    </>
  );
}

export default App;
