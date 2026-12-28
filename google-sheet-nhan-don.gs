/**
 * Nhận đơn từ website Mono và ghi vào Google Sheet.
 * Cách dùng: xem HUONG-DAN.md, mục 2.
 */
const SHEET_NAME = "DonHang";
const HEADERS = ["Thời gian","Họ tên","SĐT","Địa chỉ","Ghi chú","Sản phẩm","Số lượng","Tạm tính","Phí ship","Tổng","Nguồn (UTM)","Trạng thái"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    const d = JSON.parse(e.postData.contents);
    const clean = v => String(v == null ? "" : v).replace(/^[=+\-@]/, "'$&").slice(0, 500); // chống chèn công thức
    sh.appendRow([d.thoiGian, d.ten, "'" + clean(d.sdt), d.diachi, d.ghichu, d.sanPham, d.soLuong, d.tamTinh, d.phiShip, d.tong, d.nguon, "Mới"].map((v, i) => i === 2 ? v : clean(v)));
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
