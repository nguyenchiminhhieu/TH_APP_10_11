# Script để kiểm tra và khởi động máy ảo Android (nếu có thể)
Write-Host "=== Kiểm tra máy ảo Android ===" -ForegroundColor Green

# Thử tìm Android SDK
$androidHome = $env:ANDROID_SDK_ROOT
if (-not $androidHome) {
    $androidHome = $env:ANDROID_HOME
}
if (-not $androidHome) {
    # Thử tìm ở vị trí mặc định
    $defaultPaths = @(
        "$env:LOCALAPPDATA\Android\Sdk",
        "$env:APPDATA\Local\Android\Sdk",
        "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
    )
    
    foreach ($path in $defaultPaths) {
        if (Test-Path $path) {
            $androidHome = $path
            break
        }
    }
}

if ($androidHome) {
    Write-Host "Tìm thấy Android SDK tại: $androidHome" -ForegroundColor Green
    
    $emulatorPath = Join-Path $androidHome "emulator\emulator.exe"
    if (Test-Path $emulatorPath) {
        Write-Host "Liệt kê máy ảo có sẵn:" -ForegroundColor Yellow
        & $emulatorPath -list-avds
        
        $avds = & $emulatorPath -list-avds
        if ($avds.Count -gt 0) {
            Write-Host "`nĐể khởi động máy ảo, chạy lệnh:" -ForegroundColor Cyan
            Write-Host "& `"$emulatorPath`" -avd $($avds[0])" -ForegroundColor White
        }
    } else {
        Write-Host "Không tìm thấy emulator.exe trong Android SDK" -ForegroundColor Red
    }
} else {
    Write-Host "Không tìm thấy Android SDK. Vui lòng:" -ForegroundColor Red
    Write-Host "1. Mở Android Studio" -ForegroundColor Yellow
    Write-Host "2. Khởi động máy ảo từ AVD Manager" -ForegroundColor Yellow
}

Write-Host "`nSau khi máy ảo đã khởi động, chạy: .\start-android.ps1" -ForegroundColor Cyan