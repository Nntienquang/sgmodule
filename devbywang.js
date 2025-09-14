// devbywang.js
// Demo script — safe and simple
// Logs request info (if client supports console or notify)

function handleRequest(request) {
    try {
        // Ví dụ: ghi log URL request
        // Nếu client hỗ trợ $notify, bạn có thể bật notify như sau:
        // $notify("DevByWang", "Request URL", request.url);
    } catch (e) {
        // ignore
    }
    return request; // trả về request nguyên vẹn
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { handleRequest };
}