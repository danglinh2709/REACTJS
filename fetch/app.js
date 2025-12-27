var postAPI = "https://jsonplaceholder.typicode.com/posts";

// stream : luồng dữ liệu trả về
fetch(postAPI)
  .then(function (respone) {
    return respone.json();
    // JSON.parse: Json -> Javascript types
  })
  .then(function (posts) {
    var htmls = posts.map(function (post) {
      return `<li>
        <h2> ${post.title}</h2>
        <p> ${post.body}</p>
        </li>`;
    });

    var html = htmls.join(""); // nối
    document.getElementById("post-block").innerHTML = html;
  });
