# Script để khởi động máy ảo Android nhanh chóng
param(
    [string]$AvdName = "Medium_Phone"  # Mặc định sử dụng Medium_Phone
)

Write-Host "=== Khởi động máy ảo Android: $AvdName ===" -ForegroundColor Green

# Tìm Android SDK
$androidHome = $env:ANDROID_SDK_ROOT
if (-not $androidHome) {
    $androidHome = $env:ANDROID_HOME
}
if (-not $androidHome) {
    $androidHome = "C:\Users\ADMIN\AppData\Local\Android\Sdk"
}

$emulatorPath = Join-Path $androidHome "emulator\emulator.exe"

if (Test-Path $emulatorPath) {
    Write-Host "Đang khởi động máy ảo $AvdName..." -ForegroundColor Yellow
    Write-Host "Vui lòng chờ máy ảo khởi động hoàn tất trước khi chạy ứng dụng." -ForegroundColor Cyan
    
    # Khởi động máy ảo trong background
    Start-Process -FilePath $emulatorPath -ArgumentList "-avd", $AvdName -WindowStyle Normal
    
    Write-Host "Máy ảo đang khởi động..." -ForegroundColor Green
    Write-Host "Sau khi máy ảo khởi động xong, chạy: npm run start-android" -ForegroundColor Cyan
} else {
    Write-Host "Không tìm thấy emulator.exe tại: $emulatorPath" -ForegroundColor Red
}