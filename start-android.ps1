# Script để khởi động ứng dụng trên Android
Write-Host "=== Khởi động ứng dụng React Native trên Android ===" -ForegroundColor Green

# Kiểm tra thiết bị Android
Write-Host "Kiểm tra thiết bị Android..." -ForegroundColor Yellow
adb devices

$devices = adb devices | Select-String "device$" | Measure-Object
if ($devices.Count -eq 0) {
    Write-Host "Không tìm thấy thiết bị Android nào!" -ForegroundColor Red
    Write-Host "Vui lòng khởi động máy ảo Android từ Android Studio trước." -ForegroundColor Yellow
    Write-Host "Hoặc kết nối thiết bị Android thật và bật USB Debugging." -ForegroundColor Yellow
    exit 1
}

Write-Host "Tìm thấy thiết bị Android! Đang khởi động ứng dụng..." -ForegroundColor Green

# Khởi động Expo cho Android
npm start -- --android