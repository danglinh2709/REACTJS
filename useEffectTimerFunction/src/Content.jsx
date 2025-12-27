import { useEffect, useState } from "react";

function Content() {
  const [countDown, setCountdown] = useState(180);

  useEffect(() => {
    const timerID = setInterval(() => {
      setCountdown((prevState) => prevState - 1);
    }, 1000);

    return () => clearInterval(timerID);
  }, []);

  return (
    <div>
      <h1>{countDown}</h1>
    </div>
  );
}

export default Content;
