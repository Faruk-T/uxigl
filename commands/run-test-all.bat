@echo off
setlocal enabledelayedexpansion

for /f "delims=" %%p in ('node -e "console.log(require('fs').realpathSync.native(require('path').resolve(process.argv[1])))" "%~dp0.."') do pushd "%%p"

set "NO_PAUSE=0"
set "WITH_COVERAGE=0"

for %%a in (%*) do (
    if /i "%%~a"=="--no-pause" set "NO_PAUSE=1"
    if /i "%%~a"=="--ci" set "NO_PAUSE=1"
    if /i "%%~a"=="--coverage" set "WITH_COVERAGE=1"
)

for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "CURRENT_VER=%%v"

echo ============================================================================
echo   truncgil-uxigl v%CURRENT_VER% - Tum Testleri Calistirma Araci
echo ============================================================================
echo.

echo [1/2] TypeScript tip kontrolu calistiriliyor [npx tsc --noEmit]...
call npx tsc --noEmit
if errorlevel 1 (
    echo.
    echo [HATA] TypeScript tip kontrolu basarisiz oldu!
    set "EXIT_CODE=1"
    goto done
)
echo [OK] TypeScript tip kontrolu basarili.
echo.

if "%WITH_COVERAGE%"=="1" (
    echo [2/2] Vitest test paketi kapsama raporu ile calistiriliyor [npm run test:coverage]...
    call npm run test:coverage
) else (
    echo [2/2] Vitest test paketi calistiriliyor [npm test]...
    call npm test
)

if errorlevel 1 (
    echo.
    echo [HATA] Testlerde basarisiz olan senaryolar var!
    set "EXIT_CODE=1"
    goto done
)

echo.
echo ============================================================================
echo   [OK] TUM TESTLER VE TIP KONTROLU BASARIYLA TAMAMLANDI!
echo ============================================================================
set "EXIT_CODE=0"

:done
popd
if "%NO_PAUSE%"=="0" pause
endlocal & exit /b %EXIT_CODE%
