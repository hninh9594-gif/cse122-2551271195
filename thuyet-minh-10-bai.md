# Kịch bản thuyết minh 10 bài HTML5 & CSS (CSE122 – Chương 1)

Mỗi bài: nói to khoảng 40–60 giây. Câu in đậm là ý chính phải có; đoạn code là dẫn chứng đọc kèm.

---

## Mở đầu (10 giây)

"Chào thầy, em là ... MSSV ... Dưới đây là phần giải thích toàn bộ 10 bài tập HTML5 cơ bản và thẻ ngữ nghĩa mà em đã làm, nộp tại repository cse122-... ."

---

## Bài 01 – Trang giới thiệu môn học (bộ khung HTML5)

**Ý chính:** mọi trang đều bắt đầu từ bộ khung: khai báo chuẩn, cấu trúc head/body, thẻ ngữ nghĩa thay cho div.

```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>...</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <article class="banner"> ... </article>
</body>
</html>
```

- `<!DOCTYPE html>`: báo trình duyệt dùng chuẩn HTML5, không phải chế độ tương thích cũ.
- `<html lang="vi">`: khai báo ngôn ngữ nội dung là tiếng Việt, giúp công cụ đọc màn hình và tìm kiếm xử lý dấu đúng.
- `<meta charset="UTF-8">`: bộ mã ký tự Unicode, bắt buộc để tiếng Việt có dấu không bị lỗi font.
- `<title>`: hiện trên tab trình duyệt và là tiêu đề liên kết khi chia sẻ.
- `<link rel="stylesheet">`: nhúng file CSS ngoài vào trang; đặt trong `<head>`.
- `<article class="banner">`: thẻ ngữ nghĩa – khối nội dung độc lập, hoàn chỉnh.

---

## Bài 02 – Trang quảng cáo tour du lịch (thẻ nội dung khối)

**Ý chính:** trang dựng bằng các thẻ nội dung khối: heading phân cấp, đoạn văn, ảnh ngữ nghĩa.

```html
<h1>Tiêu đề chính</h1>
<p>Đoạn văn mô tả...</p>
<img src="images/greatwall.jpg" alt="Vạn Lý Trường Thành">
```

- `<h1>` đến `<h6>`: sáu mức heading, tạo phân cấp nội dung và cấu trúc outline cho trình đọc màn hình.
- `<p>`: đoạn văn, trình duyệt tự thêm khoảng trên dưới.
- `<img>` với `alt`: văn bản thay thế khi ảnh không tải được hoặc khi dùng trình đọc màn hình; `alt` là yêu cầu bắt buộc của chuẩn ngữ nghĩa.
- Đường dẫn tương đối `css/style.css`, `images/...`: file nằm cạnh `index.html`, không phụ thuộc máy chủ.

---

## Bài 03 – Trang nhiều vùng nội dung (header, main, footer)

**Ý chính:** một trang hoàn chỉnh chia ba vùng ngữ nghĩa.

```html
<body>
    <header>Đầu trang</header>
    <main>Nội dung chính</main>
    <footer>Cuối trang</footer>
</body>
```

- `<header>`: vùng đầu trang, chứa logo và tiêu đề.
- `<main>`: vùng nội dung chính, mỗi trang chỉ một phần tử; là nơi trình đọc màn hình nhảy tới đầu tiên.
- `<footer>`: vùng cuối trang, chứa bản quyền và thông tin liên hệ.
- So với `<div>`, ba thẻ này cho biết **vai trò** của vùng, không chỉ là hộp chứa.

---

## Bài 04 – Trang giới thiệu thành phố Đà Nẵng (neo nội bộ)

**Ý chính:** điều hướng trong trang bằng neo nội bộ, không cần tải lại trang.

```html
<a href="#da-nang">Đà Nẵng</a>
<section id="da-nang"> ... </section>
```

- `href="#da-nang"`: giá trị sau dấu `#` phải trùng chính xác `id` của phần tử đích; trình duyệt cuộn tới đó và không gửi request tải trang.
- `id` phải duy nhất trong trang; đặt tên chữ thường, nối bằng gạch ngang.
- `<section>`: phần nội dung có chủ đề riêng, thường kèm heading.

---

## Bài 05 – Trang giới thiệu công ty (header + nav + main + footer)

**Ý chính:** hoàn thiện bộ thẻ ngữ nghĩa, thêm điều hướng bằng danh sách.

```html
<nav>
    <ul>
        <li><a href="#gioi-thieu">Giới thiệu</a></li>
        <li><a href="#san-pham">Sản phẩm</a></li>
    </ul>
</nav>
```

- `<nav>`: khối điều hướng chính, đặt trong `<header>`.
- `<ul>` + `<li>`: menu dưới dạng danh sách – cách chuẩn để trình đọc màn hình liệt kê số mục điều hướng.
- `<hr>`: đường phân cách theo ngữ nghĩa, đánh dấu chuyển chủ đề.
- `<em>`: nhấn mạnh theo nghĩa (in nghiêng), `<strong>`: quan trọng (in đậm).

---

## Bài 06 – Bảng danh sách món ăn Hà Nội (thẻ bảng ngữ nghĩa)

**Ý chính:** bảng dữ liệu thật, không phải bảng để dàn trang.

```html
<table>
    <thead><tr><th>STT</th><th>Tên món ăn</th></tr></thead>
    <tbody><tr><td>1</td><td>Bánh cuốn</td></tr></tbody>
</table>
```

```css
table { border-collapse: collapse; }
tbody tr:nth-child(even) { background: #FDF8EF; }
```

- `<thead>` / `<tbody>` / `<tr>` / `<th>` / `<td>`: khung ngữ nghĩa bảng; `<th>` là ô tiêu đề, `<td>` ô dữ liệu.
- `border-collapse: collapse`: gộp viền, tránh kẻ kép hai đường chồng nhau.
- `nth-child(even)`: tô màu xen kẽ theo thứ tự dòng – thêm dòng mới tự tô đúng, không phải sửa CSS.
- `scope` / `headers`: liên kết ô tiêu đề với cột dữ liệu cho trình đọc màn hình.

---

## Bài 07 – Trang khuyến mãi Double Rich (banner + lưới 3 cột)

**Ý chính:** bố cục lưới CSS Grid với đường kẻ phân cách là một cột thực thụ.

```html
<article class="khung-km">
    <header>Dải tiêu đề chính</header>
    <div class="dai-phu">Dải tiêu đề phụ</div>
    <div class="than">
        <section class="cot-trai"> ... </section>
        <div class="vach"></div>
        <section class="cot-phai"> ... </section>
    </div>
</article>
```

```css
.than { display: grid; grid-template-columns: 1fr 1px 1fr; }
.anh-sp { float: right; width: 42%; }
```

- `<header>` trong bài này là dải banner đỏ của khối khuyến mãi – header **của section**, không phải của cả trang.
- `1fr 1px 1fr`: cột giữa rộng 1px, tô nền thành vạch kẻ dọc; vạch nằm trong lưới nên luôn cao đúng bằng hàng, không bị lệch khi hai cột khác số dòng.
- `float: right`: ảnh nổi góc phải, văn bản tự bao quanh – hiệu ứng "ảnh sản phẩm nổi" trong đặc tả.
- `align-items: start`: hai cột tự lập, không kéo chiều cao nhau.

---

## Bài 08 – Cổng thông tin chuyên mục (sidebar + main + cuộn mượt)

**Ý chính:** trang cổng tin tức: menu dọc bên trái, khối nội dung chính bên phải, liên kết neo giữa hai vùng.

```html
<body id="top">
    <div class="bocuc">
        <nav class="menu"> ... </nav>
        <main class="noi-dung">
            <section id="tinh-yeu"> ... </section>
        </main>
    </div>
</body>
```

```css
.bocuc { display: grid; grid-template-columns: 210px 1fr; }
html { scroll-behavior: smooth; }
article { overflow: hidden; }
```

- `<nav>` = sidebar menu 210px; `<main>` = vùng nội dung chính, chứa các `<section>` chuyên mục.
- `href="#tinh-yeu"` trỏ tới `id` của section; `href="#top"` trỏ về đầu trang – cặp điều hướng vào/ra chuyên mục.
- `scroll-behavior: smooth` đặt trên `html`: mọi cú nhảy neo cuộn mượt, không giật.
- `overflow: hidden` trên `<article>` (clearfix): ảnh `float` thoát khỏi dòng, nếu không có thì bài sau đè ảnh bài trước.

---

## Bài 09 – Hồ sơ cá nhân CV Online (lưới 2 cột + avatar vẽ bằng CSS)

**Ý chính:** trang CV một màn hình: lưới hai cột, avatar chữ tròn vẽ hoàn toàn bằng CSS, không dùng ảnh ngoài.

```html
<article class="the-cv">
    <aside class="cot-trai">
        <div class="avatar">NA</div>
        <h1>Nguyễn Văn An</h1>
        <ul class="lien-he"> ... </ul>
    </aside>
    <section class="cot-phai">
        <h3>Giới thiệu</h3> ...
    </section>
</article>
```

```css
.the-cv { display: grid; grid-template-columns: 280px 1fr; border-radius: 12px; overflow: hidden; }
.cot-trai { background: linear-gradient(180deg, #1565C0, #0d3f7a); }
.avatar { width: 110px; height: 110px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; }
.chip li { border-radius: 999px; }
```

- `<aside>`: vùng nội dung phụ bên cạnh nội dung chính – ở đây là cột thông tin cá nhân.
- `linear-gradient(180deg, ...)`: nền chuyển sắc hai stop theo chiều dọc, tạo độ sâu cho cột trái.
- `border-radius: 50%`: bo tròn đều mọi kích thước – công thức vẽ vòng tròn avatar.
- Flexbox (`display: flex` + `align-items: center` + `justify-content: center`): căn chữ giữa ô theo cả hai chiều; `text-align` chỉ giữa ngang, không giữa dọc.
- `border-radius: 999px`: giá trị rất lớn, trình duyệt kẹp lại bằng nửa chiều cao → chip bo tròn hai đầu.
- `overflow: hidden` trên khung: cắt nội dung theo bo góc 12px, nếu thiếu thì góc vuông hiện ra.

---

## Bài 10 – Biểu mẫu liên hệ khách hàng (HTML5 Form)

**Ý chính:** biểu mẫu chuẩn HTML5: các kiểu ô nhập theo ngữ nghĩa, nhãn liên kết ô, danh sách chọn, vùng văn bản nhiều dòng, hai nút gửi/đặt lại.

```html
<article class="the-form">
    <header>Liên hệ với chúng tôi</header>
    <label for="ho-ten">Họ và tên</label>
    <input id="ho-ten" type="text">
    <input id="email" type="email">
    <input id="sdt" type="tel">
    <select id="chu-de"><option>Hỏi về khoá học</option></select>
    <textarea id="noi-dung" rows="4"></textarea>
    <input id="dong-y" type="checkbox">
    <footer>
        <button type="submit">Gửi liên hệ</button>
        <button type="reset">Nhập lại</button>
    </footer>
</article>
```

- `<form>` / `<input>`: biểu mẫu và ô nhập. `type` quyết định hành vi: `text` ô chữ thường, `email` kiểm tra định dạng email và mở bàn phím email trên di động, `tel` cho số điện thoại.
- `<label for="...">` ghép với `<input id="...">`: `for` trùng `id` để nhãn gắn ô; bấm vào chữ nhãn sẽ focus vào ô nhập – chuẩn khả năng truy cập.
- `<select>` + `<option>`: danh sách chọn thả xuống, người dùng bấm chọn một giá trị.
- `<textarea rows="4">`: ô văn bản nhiều dòng, cao 4 dòng, cho nội dung dài.
- `<input type="checkbox">`: hộp kiểm hai trạng thái, đi kèm nhãn giải thích điều khoản.
- `<button type="submit">` gửi biểu mẫu; `type="reset"` đặt lại giá trị mặc định – cặp nút submit/reset.
- Bố cục hàng bằng `display: grid` với `1fr 1fr` (hai ô ngang) và `1fr` (toàn chiều rộng), `gap` tạo khoảng cách.

---

## Kết (10 giây)

"Điểm chung của mười bài: dùng đúng thẻ ngữ nghĩa theo vai trò, tách CSS vào file riêng, đặt tên thư mục và file chữ thường nối gạch ngang, và dùng đường dẫn tương đối. Em hết phần trình bày."
