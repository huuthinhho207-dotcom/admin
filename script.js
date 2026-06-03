document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Xử lý nút "Thêm bài viết mới"
    const addPostBtn = document.getElementById('add-post-btn');
    addPostBtn.addEventListener('click', () => {
        alert("Chức năng chưa mở.");
    });

    // 2. Xử lý nút "Xóa" trên từng hàng của bảng
    const deleteButtons = document.querySelectorAll('.btn-delete');
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Hỏi xác nhận trước khi xóa
            const confirmDelete = confirm("Bạn có chắc chắn muốn xóa bài viết này không?");
            
            if (confirmDelete) {
                // e.target là nút Xóa
                // .closest('tr') tìm thẻ <tr> (hàng của bảng) chứa nút đó để xóa toàn bộ hàng
                const rowToDelete = e.target.closest('tr');
                rowToDelete.remove();
                alert("Đã xóa bài viết thành công!");
            }
        });
    });

    // 3. Xử lý nút "Sửa"
    const editButtons = document.querySelectorAll('.btn-edit');
    editButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            // Lấy nội dung của cột thứ 2 (Tiêu đề bài viết)
            const title = row.querySelector('td:nth-child(2)').textContent;
            alert(`Mở giao diện chỉnh sửa cho bài viết: "${title}"`);
        });
    });

    // 4. Xử lý nút "Đăng"
    const uploadButtons = document.querySelectorAll('.btn-upload');
    uploadButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            //Lấy nội dung của cột thứ 2 (Tiêu đề bài viết)
            const title = row.querySelector('td:nth-child(2)').textContent;
            alert(`không thể đăng bài viết: "${title}"`);
        });
    });

    // 5. Xử lý nút Đăng xuất
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', () => {
        const confirmLogout = confirm("Bạn muốn đăng xuất khỏi trang quản trị?");
        if (confirmLogout) {
            alert("Đã đăng xuất! Chuyển hướng về trang chủ...");
            // Thực tế sẽ dùng: window.location.href = 'index.html';
        }
    });
});