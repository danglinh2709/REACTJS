import { useEffect, useState } from "react";

const tabs = ["posts", "comments", "albums", "photos", "todos", "users"];

function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("posts");
  const [showGoToTop, setShowGoToTop] = useState(false);

  const [width, setWidth] = useState(window.innerWidth);

  console.log(type);

  // side effect
  useEffect(() => {
    console.log("Title change");

    //1. document.title = title;

    //2. call API
    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then((res) => res.json())
      .then((posts) => {
        // console.log(post);
        setPosts(posts);
      });
  }, [type]);

  //Scroll
  useEffect(() => {
    const handleScroll = () => {
      console.log(window.scrollY);
      if (window.scrollY >= 200) {
        setShowGoToTop(true);
        console.log(`set state`);
      } else {
        setShowGoToTop(false);
      }

      // setShowGoToTop(window.scrollY >= 200);
    };

    window.addEventListener("scroll", handleScroll);

    //cleanup function
    return () => {
      console.log("Unmounting...");
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  console.log(`re-render`);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth); // set lại width mới cho state tại thời điểm
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // hoạt động chính
  return (
    <>
      {tabs.map((tab) => (
        <button
          key={tab}
          style={
            type === tab
              ? {
                  color: "#fff",
                  backgroundColor: "#333",
                }
              : {}
          }
          onClick={() => setType(tab)}
        >
          {tab}
        </button>
      ))}
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      {/* {console.log('rende')} */}

      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.title || p.name}</li>
        ))}
      </ul>

      {showGoToTop && (
        <button
          style={{ position: "fixed", right: 20, bottom: 20 }}
          onClick={() => window.scrollTo(0, 0)}
        >
          Go to top
        </button>
      )}

      <h1>{width}</h1>
    </>
  );
}

export default Content;
