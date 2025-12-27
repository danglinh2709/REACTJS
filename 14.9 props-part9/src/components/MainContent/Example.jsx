import { useState } from "react";

import { EXAMPLES } from "../../../data";

import TabButton from "../TabButton";
export default function Examples() {
  const [selectedTopic, setSelectedTopic] = useState();
  // () trong useState() là giá trị của selectedTopic là fasly, nên khi !selectedTopic là truely
  console.log("App được gọi");

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
  }
  return (
    <>
      <section id="examples">
        <h2>Examples</h2>
        {/* prettier-ignore */}
        <menu>
            <TabButton
            isSelected={selectedTopic === "components"}
             onSelect={()=>{handleSelect('components')}}>Components</TabButton>
            <TabButton
            isSelected={selectedTopic === "jsx"}
             onSelect={()=>{handleSelect('jsx')}}>JSX</TabButton>
            <TabButton 
            isSelected={selectedTopic === "props"}
            onSelect={()=>{handleSelect('props')}}>Props</TabButton>
            <TabButton
            isSelected={selectedTopic === "state"}
            onSelect={()=>{handleSelect('state')}}>State</TabButton>
          </menu>
        {/*c1: Nếu vẫn muốn hiển thị something trước khi click vào nút => sử dụng TOÁN TỬ NGÔI BA */}
        {!selectedTopic ? (
          <p>Vui lòng click vào nút</p>
        ) : (
          <div id="tab-content">
            {/* <h3>{EXAMPLES.components.title}</h3> ==  <h3>{EXAMPLES["components"].title}</h3> */}
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].desc}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>
          </div>
        )}
      </section>
    </>
  );
}
