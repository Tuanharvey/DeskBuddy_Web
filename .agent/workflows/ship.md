---
description: Tự động đồng bộ code từ Antigravity lên GitHub nhánh main để Vercel tự build
---
Sau mỗi lần chỉnh sửa code, KHÔNG chạy `pnpm build` trên laptop. Thực hiện đúng 4 bước nhẹ sau:
1. `git status`
2. `git add .`
3. `git commit -m "chore: sync DeskBuddy updates"`
4. `git push origin main`
