var promise = new Promise(
  // Executor
  function (resolve, reject) {
    // Logic
    // Thành công : resolve()
    // Thất bại: reject()

    resolve();

    //Fake call API
    // resolve([
    //   {
    //     id: 1,
    //     name: "javascript",
    //   },
    // ]);

    // reject("có lỗi");
  }
);

promise
  .then(function () {
    // nhận 1 hàm callback, hàm đc chạy khi Promise đc resolve(thành công)
    // xử lí kết quả trả về từ Promise
    console.log();
  })
  .catch(function (error) {
    console.log(error);
  })
  .finally(function () {
    console.log("Done");
  });
