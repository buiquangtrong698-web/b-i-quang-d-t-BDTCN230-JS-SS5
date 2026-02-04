let Books = [];
let n = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");
for (let i = 0; i < n; i++) {
    let bookName = prompt("Nhập tên cuốn sách bị trả muộn ");
    Books.push(bookName);
}
console.log("Tổng số sách bị trả muộn:", Books.length);
console.log("Danh sách sách bị trả muộn:");
for (let i = 0; i < Books.length; i++) {
    console.log((i + 1) + Books[i]);
}
let Name = 0;
for (let i = 0; i < Books.length; i++) {
    if (Books[i].length > 20) {
        Name++;
    }
}
console.log("Số lượng sách có tên dài hơn 20 ký tự:", Name);
