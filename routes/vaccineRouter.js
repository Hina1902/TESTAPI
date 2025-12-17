var express = require("express");
var router = express.Router();
var vaccineModel = require("../models/vaccine"); // Gọi đúng tên file model đã sửa thành chữ thường

// Bài 1: Lấy danh sách 03 loại vaccine giá thấp nhất
// GET: localhost:3000/list
router.get("/list", async function (req, res) {
    try {
        // Sắp xếp tăng dần (1) và giới hạn 3
        const list = await vaccineModel.find().sort({ price: 1 }).limit(3);
        res.status(200).json({ status: true, message: "Thành công", data: list });
    } catch (e) {
        res.status(400).json({ status: false, message: "Thất bại" });
    }
});

// Bài 2: Xóa thông tin một vaccine theo ID
// POST: localhost:3000/delete
router.post("/delete", async function (req, res) {
    try {
        const { id } = req.body; // Lấy ID từ body JSON
        const item = await vaccineModel.findById(id);

        if (!item) {
            return res.status(404).json({ status: false, message: "Không tìm thấy vaccine" });
        }

        await vaccineModel.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Xóa thành công" });
    } catch (e) {
        res.status(400).json({ status: false, message: "Xóa thất bại" });
    }
});
// Thêm vaccine (Dùng để nạp dữ liệu test)
// POST: http://localhost:3000/add
router.post("/add", async function (req, res) {
    try {
        const { name, national, price } = req.body;

        const newVaccine = {
            name,
            national,
            price
        };

        await vaccineModel.create(newVaccine);

        res.status(201).json({
            status: true,
            message: "Thêm vaccine thành công"
        });

    } catch (e) {
        console.log(e);
        res.status(400).json({ status: false, message: "Thêm thất bại" });
    }
});

module.exports = router;