let books = [];
let number = +prompt("Bạn muốn trả bao nhiêu cuốn sách");
for (let i = 0; i < n; i++) {
    let name = prompt(`Nhập tên cuốn sách :`);
    books.push(name);
}
console.log("danh sách sách đã trả:");
for (let i = 0; i < books.length; i++) {
    console.log(`${i + 1} ${books[i]}`);
}