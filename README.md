# Lực Căng Mặt Ngoài Của Nước — Vật lí 11

Bài trình chiếu khoa học tương tác theo phong cách phim tài liệu hiện đại (Cinematic Scientific Documentary), thiết kế tối ưu cho trình chiếu lớp học trên Windows 10 (Intel Core i5-10400, 8GB RAM, Intel UHD Graphics 630).

## Cách mở bài trình chiếu

Không cần cài đặt Node.js, backend hay cơ sở dữ liệu. Chỉ cần:

1. Mở thư mục `physics-surface-tension`.
2. Nhấp đúp vào tệp **`index.html`** để mở bằng Chrome, Edge hoặc Firefox.
3. Nhấn phím **`F`** để bật chế độ **Toàn màn hình (Fullscreen)** khi trình chiếu trên máy chiếu lớp học.

## Phím tắt & Điều khiển

| Phím / Nút | Chức năng |
|---|---|
| `→` hoặc `Space` | Chuyển sang slide tiếp theo (hoặc hiện ý tiếp theo khi bật chế độ *Từng bước*) |
| `←` | Quay lại slide trước |
| `F` | Bật / tắt toàn màn hình |
| `Esc` | Đóng bảng tổng quan hoặc thoát toàn màn hình |
| `O` | Mở / đóng **Tổng quan 14 slide** |
| `S` | Bật / tắt chế độ hiện nội dung từng bước |
| `P` | Tạm dừng / tiếp tục chuyển động nền |
| `Home` / `End` | Nhảy nhanh về slide đầu / slide cuối |

## Cấu trúc thư mục

```text
physics-surface-tension/
├── index.html
├── README.md
├── image_sources.md
├── css/
│   ├── style.css
│   ├── animations.css
│   └── transitions.css
├── js/
│   ├── app.js
│   ├── slides.js
│   ├── navigation.js
│   └── charts.js
└── assets/
    └── images/
        ├── cover/
        ├── bubbles/
        ├── surface-tension/
        ├── theory/
        ├── experiment/
        ├── equipment/
        ├── temperature/
        └── applications/
```

## Ghi chú nguồn ảnh

Toàn bộ ảnh chụp thực tế được tải cục bộ từ Wikimedia Commons và ghi nhận đầy đủ tác giả, giấy phép tại [`image_sources.md`](image_sources.md).
