# Script tổng hợp: Khởi động máy ảo và chạy ứng dụng
param(
    [string]$AvdName = "Medium_Phone",
    [switch]$SkipEmulator = $false
)

Write-Host "=== KHỞI ĐỘNG ỨNG DỤNG REACT NATIVE TRÊN ANDROID ===" -ForegroundColor Green

if (-not $SkipEmulator) {
    # Kiểm tra xem máy ảo đã chạy chưa
    $runningDevices = adb devices | Select-String "device$" | Measure-Object
    
    if ($runningDevices.Count -eq 0) {
        Write-Host "Không tìm thấy thiết bị Android. Đang khởi động máy ảo..." -ForegroundColor Yellow
        
        # Tìm Android SDK
        $androidHome = "C:\Users\ADMIN\AppData\Local\Android\Sdk"
        $emulatorPath = Join-Path $androidHome "emulator\emulator.exe"
        
        if (Test-Path $emulatorPath) {
            Write-Host "Khởi động máy ảo: $AvdName" -ForegroundColor Cyan
            Start-Process -FilePath $emulatorPath -ArgumentList "-avd", $AvdName -WindowStyle Normal
            
            # Chờ máy ảo khởi động (tối đa 60 giây)
            Write-Host "Đang chờ máy ảo khởi động..." -ForegroundColor Yellow
            $timeout = 60
            $elapsed = 0
            
            do {
                Start-Sleep -Seconds 2
                $elapsed += 2
                $devices = adb devices | Select-String "device$" | Measure-Object
                Write-Host "." -NoNewline -ForegroundColor Yellow
            } while ($devices.Count -eq 0 -and $elapsed -lt $timeout)
            
            Write-Host ""
            
            if ($devices.Count -gt 0) {
                Write-Host "Máy ảo đã sẵn sàng!" -ForegroundColor Green
            } else {
                Write-Host "Máy ảo chưa sẵn sàng. Vui lòng chờ thêm và chạy lại script." -ForegroundColor Red
                exit 1
            }
        } else {
            Write-Host "Không tìm thấy emulator. Vui lòng khởi động máy ảo từ Android Studio." -ForegroundColor Red
            exit 1
        }
    } else {
        Write-Host "Tìm thấy thiết bị Android đang chạy!" -ForegroundColor Green
    }
}

# Hiển thị thiết bị hiện tại
Write-Host "Thiết bị Android:" -ForegroundColor Cyan
adb devices

# Khởi động ứng dụng
Write-Host "Đang khởi động ứng dụng React Native..." -ForegroundColor Green
npm start -- --android