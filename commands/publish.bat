@echo off
setlocal enabledelayedexpansion

pushd "%~dp0.."

set "DO_CHECK=0"
set "DO_DRY_RUN=0"
set "DO_DEPLOY_ONLY=0"
set "TEST_MODE="
set "TARGET_VER="

for %%a in (%*) do (
    if /i "%%~a"=="--check" (
        set "DO_CHECK=1"
    ) else if /i "%%~a"=="--dry-run" (
        set "DO_DRY_RUN=1"
    ) else if /i "%%~a"=="deploy" (
        set "DO_DEPLOY_ONLY=1"
    ) else if /i "%%~a"=="--with-tests" (
        set "TEST_MODE=with"
    ) else if /i "%%~a"=="--test" (
        set "TEST_MODE=with"
    ) else if /i "%%~a"=="--skip-tests" (
        set "TEST_MODE=skip"
    ) else if /i "%%~a"=="--no-tests" (
        set "TEST_MODE=skip"
    ) else if "!TARGET_VER!"=="" (
        set "TARGET_VER=%%~a"
    )
)

echo ============================================================================
echo   truncgil-uxigl - NPM Publish ve Canli Sunucu Deploy Araci
echo ============================================================================

for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "CURRENT_VER=%%v"
echo Mevcut surum: v%CURRENT_VER%
echo.

if "%DO_CHECK%"=="1" (
    echo [OK] publish.bat sozdizimi ve surum okuma testi basarili: v%CURRENT_VER%
    popd
    exit /b 0
)

if "%DO_DRY_RUN%"=="1" goto after_test_prompt

REM Test secenegi (CLI bayragi yoksa kullaniciya sor)
if "%TEST_MODE%"=="" (
    echo [Test Secenegi] Islem oncesi tum testler calistirilsin mi?
    echo   [1] Testli Publish/Deploy ^(run-test-all.bat^) [Onerilen - Varsayilan]
    echo   [2] Testsiz Publish/Deploy ^(testleri atla^)
    set "TEST_CHOICE="
    set /p "TEST_CHOICE=Seciminiz [1/2, Enter=1]: "
    if "!TEST_CHOICE!"=="2" (
        set "TEST_MODE=skip"
    ) else (
        set "TEST_MODE=with"
    )
    echo.
)

if /i "%TEST_MODE%"=="with" (
    echo [0/6] Tum testler ve tip kontrolu calistiriliyor...
    call "%~dp0run-test-all.bat" --no-pause
    if errorlevel 1 (
        echo [HATA] Testler basarisiz oldu! Publish/Deploy iptal edildi.
        popd
        pause
        exit /b 1
    )
    echo.
) else (
    echo [BILGI] Testsiz mod secildi. Test adimi atlaniyor.
    echo.
)

:after_test_prompt

REM 1. NPM oturum kontrolu
echo [1/6] NPM oturumu kontrol ediliyor...
call npm whoami >nul 2>&1
if not errorlevel 1 goto npm_logged_in

echo [!] NPM oturumu acik degil. Lutfen giris yapin:
call npm login
if errorlevel 1 (
    echo [HATA] NPM girisi basarisiz oldu.
    popd
    pause
    exit /b 1
)

:npm_logged_in
for /f "delims=" %%u in ('call npm whoami') do set "NPM_USER=%%u"
echo [OK] NPM kullanicisi: %NPM_USER%
echo.

REM 2. Otomatik Surum Belirleme [10 patch = 1 minor, 10 minor = 1 major]
if "%DO_DEPLOY_ONLY%"=="1" (
    set "NEW_VER=%CURRENT_VER%"
    echo [BILGI] Sadece sunucu deploy modu secildi. Surum: v%NEW_VER%
    goto deploy_remote
)

if "%DO_DRY_RUN%"=="1" goto auto_version
if not "%TARGET_VER%"=="" goto custom_version

:auto_version
for /f "delims=" %%v in ('node -p "const v=require('./package.json').version.split('.').map(Number); v[2]++; if(v[2]>=10){v[2]=0;v[1]++;} if(v[1]>=10){v[1]=0;v[0]++;} v.join('.')"') do set "NEXT_VER=%%v"
echo [2/6] Otomatik surum artisi uygulaniyor [10 patch = 1 minor, 10 minor = 1 major]:
echo       v%CURRENT_VER% -^> v!NEXT_VER!
if "%DO_DRY_RUN%"=="1" (
    echo [OK] Dry-run testi basarili.
    popd
    exit /b 0
)
call npm version !NEXT_VER! --no-git-tag-version
goto version_updated

:custom_version
echo [BILGI] Komut satirindan girilen surum/tip kullaniliyor: !TARGET_VER!
call npm version !TARGET_VER! --no-git-tag-version

:version_updated

if errorlevel 1 (
    echo [HATA] Surum numarasi guncellenemedi.
    popd
    pause
    exit /b 1
)

for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "NEW_VER=%%v"
echo [OK] Yayinlanacak surum: v%NEW_VER%
echo.

REM 3. Uretim derlemesi (Demo + Lib)
echo [3/6] Demo ve kutuphane paketleri derleniyor: npm run build ...
call npm run build
if errorlevel 1 (
    echo [HATA] Derleme sirasinda hata olustu! Yayinlama iptal edildi.
    popd
    pause
    exit /b 1
)
echo [OK] Derleme basariyla tamamlandi.
echo.

REM 4. NPM Publish
echo [4/6] Paket NPM uzerinde yayinlaniyor: truncgil-uxigl@%NEW_VER% ...
call npm publish --access public
if errorlevel 1 (
    echo [HATA] npm publish basarisiz oldu!
    popd
    pause
    exit /b 1
)
echo [OK] truncgil-uxigl@%NEW_VER% basariyla NPM'de yayinlandi!
echo.

REM 5. Git Commit, Tag ve Push
echo [5/6] Git commit, etiket [v%NEW_VER%] ve origin push islemi yapiliyor...
git add package.json README.md
if exist package-lock.json git add package-lock.json
git diff --cached --quiet
if errorlevel 1 git commit -m "chore: release v%NEW_VER%"
git tag -f "v%NEW_VER%"
git push origin main --tags
if errorlevel 1 (
    echo [HATA] Git push basarisiz oldu!
    popd
    pause
    exit /b 1
)
echo.

:deploy_remote
REM 6. Uzak Sunucu Deploy (truncgil_ubuntu -> uxigl.truncgil.com)
echo [6/6] uxigl.truncgil.com sunucusuna SSH ile baglanip canli deploy yapiliyor...
ssh truncgil_ubuntu "/home/truncgil/web/uxigl.truncgil.com/deploy.sh"
if errorlevel 1 (
    echo [HATA] uxigl.truncgil.com uzaktan deploy islemi basarisiz oldu!
    popd
    pause
    exit /b 1
)
echo [OK] uxigl.truncgil.com basariyla guncellendi!

echo.
echo ============================================================================
echo   TAMAMLANDI: truncgil-uxigl@%NEW_VER% yayinlandi ve canliya alindi!
echo   Canli : https://uxigl.truncgil.com
echo   NPM   : https://www.npmjs.com/package/truncgil-uxigl
echo   GitHub: https://github.com/umitunc/uxigl
echo ============================================================================
popd
pause
endlocal
