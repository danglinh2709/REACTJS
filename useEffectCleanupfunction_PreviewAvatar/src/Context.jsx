import React, { useEffect, useState } from "react";
function Content() {
  //   const [count, setCount] = useState(1);

  // Cleanup function
  /*useEffect(() => {
    console.log(`Mounted or Re-rendered lần ${count}`);
    return () => {
      console.log(`Clean up lần ${count}`);
    };
  }, [count]);
  */

  const [avatar, setAvatar] = useState();

  useEffect(() => {
    // cleanup function
    return () => {
      avatar && URL.revokeObjectURL(avatar.preview);
    };
  }, [avatar]);
  const handlePreviewAvatar = (e) => {
    const file = e.target.files[0];
    // file is a object has many properties: name, size, type, lastModified...
    // preview is not a default property of file, we will create it

    file.preview = URL.createObjectURL(file); // tạo ra 1 đường dẫn tạm thời để preview hình ảnh
    setAvatar(file); // set state lại thì sẽ render lại cả

    // console.log(URL.createObjectURL(file));
  };
  return (
    <div>
      {/* <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Click here</button> */}

      <input type="file" onChange={handlePreviewAvatar} />

      {avatar && (
        <img src={avatar.preview} alt="avatar" width="80%" height="80%" />
      )}
    </div>
  );
}

export default Content;
