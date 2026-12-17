# Tranh thư phòng (trang mở đầu)

Các lớp tranh trong `public/thu-phong/` được vẽ bằng code (cairo + OpenCV), không dùng ảnh có sẵn.

    pip install cairocffi opencv-python numpy
    cd scripts/thu-phong && mkdir -p out
    python3 bg.py && python3 table.py && python3 branch.py && python3 paper.py
    cp out/*.webp ../../public/thu-phong/

Nếu vị trí/kích thước một lớp đổi, cập nhật mảng `SCENE` trong `components/opening/Opening.tsx`
(số liệu in ra khi chạy script).
