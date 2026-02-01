// Loại vòng lặp mà biết trước được số lần lặp
// for (Khởi tạo; điều kiện dừng; bước nhẩy) {}

// ví dụ: In ra các số từ 1 đến 10
// for (let index = 1; index <= 10; index++) {
//     console.log("Số thứ tự: ", index);   
// }

// B1: index = 1
// B2: Kiểm tra điều kiện
// B3: Nêu điều kiện đúng => Code sẽ chạy vào block và in ra index = 1
// B4: Sau khi thực hiện xong logic trong block code -> tăng giá trị nên 1 ( Vào bước nhẩy)
// B5: Điều kiện sai => kết thúc vòng lặp

// Tính tổng các số từ 1 đến 20

// let sum = 0;
// for (let i = 1; i<=20; i++) {
//     console.log(i);
// // Cứ mỗi lần duyệt thì cta sẽ tiến hành cộng dồn các giá trị
//     sum += i;
// }
// console.log("Tổng các số từ 1 đến 20: ", sum);

// // In ra bảng cửu chương
// for (let i = 1; i <= 10; i++) {
//     console.log("Bảng cửu chương số: ", i);
    
//     for(let j = 1; j=10; j++){
//         console.log(`${i} x ${j} = ${i * j}`);
//     }
// }

// // Vòng lặp mà ko bt trc dc số lần lặp (while, do - while)
// let i = 1;
// while (i <= 10) {
//     console.log("i = ", i);
    
//     i++;
// }

// Xây dựng ứng dụng đoán
// let number = "";
// while (number === "123") {
//     number = prompt("Vui lòng nhập số: ")
// }
// console.log("Số bạn đoán đúng là: ", number);


// Xây dựng ứng dụng đoán số nguyên dương
// let number = "";
// while (number <= 0) {
//     number = +prompt("Nhập số nguyên bất kỳ: ");
// }
// console.log("Số vừa nhập là: ", number);

let number = 0;
do {
    number++;
    console.log("Number: ", number);
} while (number <= 10);

// Giới hạn nhập mật khẩu đăng nhập vào app ngân hàng
let count = 0;
let password = "";
do {
    password = prompt("Vui lòng nhập mật khẩu");

    if (password !== 123) {
        count++;
    }
} while (count < 3 && password === "123");
if (count === 3) {
    alert("Tài khoản bị khóa!");
} else {
    alert("Đăng nhập thành công");
}
