let Id = [];
let Name = [];
let inventoryQuantity = [];
let n = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay");
for (let i = 0; i < n; i++) {
    let id2 = prompt("Nhập mã sách:");
    let name2 = prompt("Nhập tên sách:");
    let quantity = +prompt("Nhập số lượng tồn kho:");
    booksId.push(id2);
    booksName.push(name2);
    inventoryQuantity.push(quantity);
}
console.log(`Danh sách sách cần xem xét bổ sung (${Id.length} loại):`);
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. Mã: ${Id[i]} - Tên: ${Name[i]} - Còn: ${inventoryQuantity[i]} bản`);
}
let count = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        count++;
    }
}
console.log(`Số sách có tồn kho <= 5 bản`);
let outOfStock = "";
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        outOfStock += Id[i] + " ";
    }
}
console.log("Các mã sách đã hết hàng : ",outOfStock);