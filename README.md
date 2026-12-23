# Bản đồ công trình của GS.TS. Nguyễn Huy Bằng

Bản đồ 3D liên kết 71 công trình gắn với ORCID [0000-0003-4702-3157](https://orcid.org/0000-0003-4702-3157).

Ba cách xem:

- **Theo thời gian**: trục dài là năm công bố, mỗi chủ đề một làn, đường nối là trích dẫn giữa các bài.
- **Theo trích dẫn**: các bài trích dẫn nhau nằm gần nhau.
- **Đồng tác giả**: mạng lưới những người viết chung bài.

Có tìm kiếm (gõ không dấu cũng được), lọc theo chủ đề, thanh trượt theo năm và liên kết tới bài báo gốc.

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm install
npm run dev      # chạy thử
npm test         # kiểm tra dữ liệu
npm run build    # tạo bản phát hành trong dist/
```

## Deploy lên Vercel

Vào <https://vercel.com/new>, chọn team `nute1`, import repo này rồi bấm Deploy. Cấu hình có sẵn trong `vercel.json`. Từ đó mỗi lần push lên `main`, Vercel tự deploy lại.

## GitHub Pages

Bản đã build nằm trong `docs/`. Vào Settings, Pages, chọn nhánh `main` và thư mục `/docs`. Sau khi sửa mã nguồn, chạy `npm run build:pages` rồi commit lại thư mục `docs/`.

## Dữ liệu

`src/data/works.js`, lấy từ [OpenAlex](https://openalex.org) ngày 23/12/2026. Mỗi công trình một dòng; thêm bài mới thì thêm một dòng, sửa số lượng trong `scripts/check-data.mjs` và chạy `npm test`.

- Số lượt trích dẫn là của OpenAlex, có thể khác Google Scholar hay Scopus.
- Đường nối chỉ gồm trích dẫn giữa các bài trong danh mục.
- Chủ đề được xếp thủ công theo tên bài.
- Các cách viết khác nhau của cùng một tên tác giả đã được gộp lại.
