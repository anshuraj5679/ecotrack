@echo off
echo Installing EcoTrack Application...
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
echo Installation complete!
echo.
echo To start the application:
echo 1. Start the server: cd server && npm start
echo 2. Start the client: cd client && npm start
echo.
echo Make sure to set up your Supabase database using database-setup.sql
pause