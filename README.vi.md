# VocabMaster

Ứng dụng học tiếng Anh chạy ngoại tuyến cho người Việt (có giao diện tiếng Anh đầy đủ).
Không framework, không phụ thuộc khi chạy – HTML/CSS/JS thuần, triển khai như một trang tĩnh.

**Ngôn ngữ:** [English](README.md) · Tiếng Việt

## Tính năng

- **Ngân hàng Thành ngữ & Slang** — 269 mục theo tình huống, kèm ví dụ, hội thoại và quiz.
- **Từ điển:** 3000+ từ/cụm từ, phiên âm IPA, nghĩa tiếng Việt, định nghĩa Anh–Anh, ví dụ; lọc theo chủ đề/cấp độ/loại từ/trạng thái.
- **Học:** thẻ ghi nhớ lặp lại ngắt quãng (Chưa nhớ / Khó / Nhớ / Dễ).
- **Luyện tập:** 4 dạng quiz (Anh→Việt, Việt→Anh, điền từ chọn, điền từ gõ).
- **Kể chuyện:** chủ đề ngẫu nhiên + từ gợi ý, kể bằng viết hoặc nói, có lịch sử.
- **Ngữ pháp:** 72 chủ điểm A1–C1 (công thức, cách dùng, dấu hiệu, ví dụ, lỗi thường gặp).
- **Bài tập:** sinh câu hỏi mới không trùng lặp, chọn chủ điểm, trắc nghiệm hoặc tự gõ.
- **Tiến độ:** chuỗi ngày học, thống kê, xuất/nhập tiến độ.
- Nút **VI ⇄ EN** trên header chuyển toàn bộ giao diện.

## Chạy và build

```bash
npm run dev      # build + chạy http://localhost:5173 (tự build lại khi sửa)
npm test         # test dữ liệu + bộ sinh bài tập (không cần cài gì)
npm run build    # → dist/
```

Kết quả trong `dist/`: trang nhiều file (có service worker, dùng offline/cài như app) và
`vocabmaster-standalone.html` (một file duy nhất, bấm đúp để dùng).

## Đưa lên GitHub và deploy

```bash
git init && git add . && git commit -m "feat: initial import"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Sau đó vào *Settings → Pages → Source: **GitHub Actions***. Mỗi lần push lên `main`, workflow sẽ test, build và xuất bản
tại `https://<user>.github.io/<repo>/`. Đẩy tag `v1.0.1` để đính kèm file standalone vào GitHub Release.

## Lưu ý nội dung

Nghĩa từ, ghi chú ngữ pháp, bản dịch và bài tập được tạo với sự hỗ trợ của AI và mới được rà soát một phần;
nếu thấy lỗi, hãy mở issue hoặc pull request.
