/**
 * Nhận đơn từ website và ghi vào Google Sheet.
 * Cách dùng: xem HUONG-DAN.md, mục 2.
 */
const SHEET_NAME = "DonHang";
const HEADERS = ["Thời gian","Họ tên","SĐT","Địa chỉ","Ghi chú","Sản phẩm","Số lượng","Tạm tính","Phí ship","Tổng","Nguồn (UTM)","Trạng thái"];

// Chạy hàm này một lần trong Apps Script để cấp quyền và ghi thử một đơn.
function thuNhanDon() {
  ghiDon({ ten: "ĐƠN THỬ", sdt: "0900000000", diachi: "Xoá dòng này sau khi xem", sanPham: "Nón thử x1", soLuong: 1, tamTinh: 1000, phiShip: 0, tong: 1000, nguon: "Chạy thử" });
}

// Mở link ứng dụng web bằng trình duyệt sẽ thấy dòng này nếu triển khai đúng.
function doGet() {
  return ContentService.createTextOutput("Link nhận đơn đang hoạt động.");
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (!d.ten || !/^0\d{9}$/.test(d.sdt) || !d.sanPham) return ContentService.createTextOutput("thieu thong tin");
  ghiDon(d);
  return ContentService.createTextOutput("ok");
}

function ghiDon(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    const chu = v => String(v == null ? "" : v).slice(0, 500).replace(/^[=+\-@]/, "'$&"); // chống chèn công thức
    const so = v => Number(v) || 0;
    sh.appendRow([new Date(), chu(d.ten), "'" + chu(d.sdt), chu(d.diachi), chu(d.ghichu), chu(d.sanPham), so(d.soLuong), so(d.tamTinh), so(d.phiShip), so(d.tong), chu(d.nguon), "Mới"]);
  } finally {
    lock.releaseLock();
  }
}
