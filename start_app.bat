@echo off
echo 🚀 Starting Coastal Threat Alert System...

:: Start backend (Streamlit) in new terminal
start cmd /k "cd backend && py -m streamlit run forecast.py"

:: Start frontend (React/Vite) in new terminal (no cd needed)
start cmd /k "npm run dev"

echo ✅ Both backend and frontend are starting!
pause
