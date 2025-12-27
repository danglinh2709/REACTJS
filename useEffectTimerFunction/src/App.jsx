import { useState } from "react";
import Content from "./Content";

function App() {
  const [show, setShow] = useState(false);
  return (
    <>
      <div style={{ padding: 100, textAlign: "center" }}>
        <button onClick={() => setShow(!show)}>Toggle</button>
        {show && <Content />}
      </div>
    </>
  );
}

export default App;
