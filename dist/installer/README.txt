BỘ CÔNG CỤ CÀI ĐẶT MIDAR MANAGER OFFLINE (DÀNH CHO NAS SYNOLOGY / LINUX)
========================================================================

Bộ công cụ này bao gồm các file cần thiết để triển khai Midar Manager lên NAS Synology thông qua Container Manager (Docker) hoặc các máy chủ Linux.

CÁC FILE BAO GỒM:
1. docker-compose.yml: File cấu hình Docker.
2. install.sh: Script cài đặt tự động (Dành cho Linux/SSH).
3. README.txt: Hướng dẫn này.

HƯỚNG DẪN CÀI ĐẶT TRÊN NAS SYNOLOGY (CONTAINER MANAGER):
1. Copy toàn bộ thư mục này vào NAS của bạn (Ví dụ: /docker/midar-manager).
2. Mở ứng dụng "Container Manager" trên DSM.
3. Chuyển sang thẻ "Project" -> Chọn "Create".
4. Đặt tên Project: "midar-manager".
5. Mục Path: Trỏ đến thư mục chứa các file này.
6. Mục Source: Chọn "Use existing docker-compose.yml" để sử dụng file cấu hình kèm theo.
7. Bấm Next -> Tích chọn "Build images and start the project after creation" -> Bấm Done.
8. Chờ hệ thống tự động tải về và khởi chạy. Mở trình duyệt truy cập http://<NAS_IP>:3000

LƯU Ý: 
- Bạn cần sửa đường dẫn /volume1/MIDAR_PROJECTS trong file docker-compose.yml thành đường dẫn thực tế trên NAS của bạn.
- Cập nhật hệ thống trong tương lai hoàn toàn tự động thông qua công cụ Watchtower (đã được cấu hình sẵn trong docker-compose.yml).
