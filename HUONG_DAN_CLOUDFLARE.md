# Hướng dẫn triển khai MON FRANÇAIS lên Cloudflare Pages (Miễn phí + Đồng bộ đa thiết bị)

1. Giải nén file `mon-francais-cloudflare-pages.zip` và tải toàn bộ lên repo GitHub `MON-FRANCAIS`.
2. Đăng nhập [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → chọn repo `MON-FRANCAIS` (Framework preset: `None`, Build output directory: `/`).
3. Vào **Storage & Databases → KV** → tạo 1 namespace tên **`MF_PROGRESS`**.
4. Quay lại project Pages → **Settings → Functions → KV namespace bindings** → Add binding:
   - Variable name: **`MF_PROGRESS`**
   - KV namespace: chọn **`MF_PROGRESS`** → bấm **Save** → **Retry deployment** (hoặc push lại GitHub).
5. Mở link `.pages.dev` của bạn trên iPhone / Android / Windows → vào **Cài đặt** → nhập cùng Email + Mật khẩu đồng bộ để tiến độ tự động lưu & tải giữa mọi thiết bị!
