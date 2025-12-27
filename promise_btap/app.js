var users = [
  {
    id: 1,
    name: "Linh",
  },

  {
    id: 2,
    name: "Anh",
  },

  {
    id: 3,
    name: "ninh",
  },
];

var comments = [
  {
    id: 1,
    user_id: 1,
    content: "You have yet given money",
  },

  {
    id: 2,
    user_id: 2,
    content: "I fogot",
  },
];

// 1.Lấy comments
// 2. Từ comments lấy ra user_id từ user_id lấy ra user tương ứng

// fake api
function getComments() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(comments);
    }, 1000);
  });
}

function getUsersByIds(userIds) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      var result = users.filter(function (user) {
        return userIds.includes(user.id);
      });
      resolve(result);
    }, 1000);
  });
}

getComments()
  .then(function (comments) {
    var userIds = comments.map(function (comment) {
      return comment.user_id;
    });
    return getUsersByIds(userIds).then(function (users) {
      return {
        users: users,
        comments: comments,
      };
    });
  })
  .then(function (data) {
    // data là giá trị đc return tr đó
    var commetBlock = document.getElementById("comment-block");

    var html = "";
    data.comments.forEach(function (comment) {
      var user = data.users.find(function (user) {
        return user.id === comment.user_id;
      });
      html += `<li>${user.name} :  ${comment.content}</li>`;
    });

    commetBlock.innerHTML = html;
  });
