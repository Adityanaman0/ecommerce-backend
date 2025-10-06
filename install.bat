@echo off
echo ========================================
echo Advanced E-Commerce Installation
echo ========================================
echo.

echo Installing root dependencies...
call npm install
echo.

echo Installing server dependencies...
cd server
call npm install
cd ..
echo.

echo Installing client dependencies...
cd client
call npm install
cd ..
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Update server/.env with your settings
echo 3. Run 'npm run dev' to start the application
echo.
pause
