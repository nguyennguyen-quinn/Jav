# JavaScript Labs — Phát triển ứng dụng Thương mại điện tử

Portfolio và các bài thực hành JavaScript của học phần **Phát triển ứng dụng Thương mại điện tử**.

## Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Nguyễn Thị Kim Nguyên |
| MSSV | 89252020056 |
| Lớp học phần | PTUDTMDT |

## Mục tiêu thực hành

Ba bài Lab xây dựng kỹ năng JavaScript theo từng bước: nắm các nền tảng ngôn ngữ, dùng DOM và sự kiện để tạo tương tác, sau đó thực hành với jQuery để thao tác trang và gửi yêu cầu dữ liệu. Đây là những kỹ năng hữu ích khi phát triển website thương mại điện tử, chẳng hạn kiểm tra biểu mẫu, cập nhật giỏ hàng và cải thiện trải nghiệm người dùng.

## Cấu trúc thư mục

Cây dưới đây phản ánh cấu trúc hiện tại trong repository. Các thư mục `css/`, `flags/`, `images/` và `js/` bên trong mỗi Lab chứa tài nguyên phục vụ các bài walkthrough.

```text
JavaScript-Labs/  (root hiện tại của repository Jav)
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── avt1.png
├── Lab08/
│   └── ch08-lab-start-master/
│       ├── exercise.html
│       ├── lab08-walkthrough02.html
│       ├── lab08-walkthrough06.html
│       ├── lab08-walkthrough07.html
│       ├── lab08-walkthrough08.html
│       ├── lab08-walkthrough09.html
│       ├── lab08-walkthrough10.html
│       ├── lab08-walkthrough11.html
│       ├── Lab08.pdf
│       ├── README.md
│       ├── css/
│       ├── flags/
│       ├── images/
│       └── js/
├── Lab09/
│   └── ch09-lab-start-master/
│       ├── lab09-walkthrough01.html
│       ├── lab09-walkthrough02.html
│       ├── lab09-walkthrough03.html
│       ├── lab09-walkthrough04.html
│       ├── lab09-walkthrough05.html
│       ├── lab09-walkthrough07.html
│       ├── lab09-walkthrough08.html
│       ├── Lab09.pdf
│       ├── README.md
│       ├── css/
│       ├── flags/
│       ├── images/
│       └── js/
└── Lab10/
    ├── index.html
    └── ch10-lab-start-master/
        ├── lab10-walkthrough01.html
        ├── lab10-walkthrough03.html
        ├── lab10-walkthrough04.html
        ├── lab10-walkthrough05.html
        ├── lab10-walkthrough06.html
        ├── lab10-walkthrough07.html
        ├── lab10-walkthrough08.html
        ├── lab10-walkthrough09.html
        ├── lab10-walkthrough10.html
        ├── Lab10.pdf
        ├── README.md
        ├── css/
        ├── images/
        └── js/
```

## Nội dung từng bài Lab

### Lab 08 — JavaScript 1: Language Foundations

Làm quen với cú pháp JavaScript, biến và hàm; thực hành các kiểu dữ liệu và đối tượng thường gặp như String, Date, Array, Object. Console được dùng để quan sát kết quả và hỗ trợ kiểm tra chương trình.

### Lab 09 — JavaScript 2: DOM and Events

Truy xuất phần tử DOM, cập nhật nội dung và CSS bằng JavaScript, rồi phản hồi các sự kiện như click hoặc mouseover. Bài thực hành cũng giới thiệu việc kiểm tra dữ liệu nhập từ Form.

### Lab 10 — JavaScript 3: jQuery

Sử dụng jQuery Selectors và Events để tìm phần tử, thao tác DOM và xây dựng Animation. Phần thực hành về GET Requests giúp làm quen với phản hồi bất đồng bộ và đối tượng jqXHR.

## Đường dẫn GitHub Pages

Các URL theo cấu trúc `JavaScript-Labs` được yêu cầu:

- Trang chủ: <https://nguyennguyen-quinn.github.io/Jav/JavaScript-Labs/>
- Lab 08: <https://nguyennguyen-quinn.github.io/Jav/JavaScript-Labs/Lab08/>
- Lab 09: <https://nguyennguyen-quinn.github.io/Jav/JavaScript-Labs/Lab09/>
- Lab 10: <https://nguyennguyen-quinn.github.io/Jav/JavaScript-Labs/Lab10/>

> **Lưu ý về đường dẫn:** Trong repository hiện tại, `index.html`, `Lab08/`, `Lab09/` và `Lab10/` nằm ngay ở root; chưa có thư mục con tên `JavaScript-Labs/`. Ngoài ra, `Lab08/` và `Lab09/` chưa có `index.html`, nên cần dùng đường dẫn tới file bài thực hành cụ thể. Vì vậy, các URL theo cấu trúc `JavaScript-Labs` phía trên chỉ dùng được nếu GitHub Pages được cấu hình để xuất bản dự án dưới đường dẫn đó. Nếu xuất bản trực tiếp từ root repository `Jav`, các đường dẫn tương ứng là:
>
> - Trang chủ: <https://nguyennguyen-quinn.github.io/Jav/>
> - Lab 08: <https://nguyennguyen-quinn.github.io/Jav/Lab08/ch08-lab-start-master/exercise.html>
> - Lab 09: <https://nguyennguyen-quinn.github.io/Jav/Lab09/ch09-lab-start-master/lab09-walkthrough01.html>
> - Lab 10: <https://nguyennguyen-quinn.github.io/Jav/Lab10/>
>
> Các địa chỉ chỉ truy cập được sau khi bật GitHub Pages và cấu hình quyền truy cập phù hợp. Repository hiện vẫn ở chế độ private.

## Hướng dẫn kiểm tra bài

1. Mở trang chủ GitHub Pages.
2. Chọn thẻ **Mở Lab 08**, **Mở Lab 09** hoặc **Mở Lab 10** để đến bài tương ứng.
3. Với Lab 10, trang `Lab10/index.html` sẽ tự chuyển đến walkthrough đầu tiên; nếu trình duyệt không tự chuyển, chọn liên kết dự phòng trên trang.
