# 🌊 Pearl – Coastal Threat Alert System

Pearl is a coastal weather monitoring and threat-alert prototype built with **React + Vite** for the frontend and **Streamlit + Python** for the weather forecasting interface.

The project retrieves real-time weather information from the **OpenWeather API** and evaluates basic conditions such as temperature and wind speed to display coastal safety alerts and fishing-condition guidance.

> **Note:** This project is a prototype/academic project. The alerts are rule-based weather guidance and should not be treated as an official emergency-warning system.

---

## ✨ Features

- 🌊 Coastal Threat Alert System interface
- 🏠 Home page with coastal-themed design
- 🌤️ Real-time weather lookup by city/coastal area
- 🌡️ Celsius and Fahrenheit support
- 💧 Optional humidity information
- 💨 Optional wind-speed information
- ⚠️ Rule-based coastal weather alerts
- 🎣 Fishing-condition guidance
- 📊 Streamlit weather dashboard embedded inside the React application
- 🧭 React Router navigation
- 📱 Responsive Bootstrap-based UI
- 🚀 `start_app.bat` script to start the frontend and backend together

---

## 🛠️ Tech Stack

### Frontend

- React 19
- Vite 7
- React Router DOM 7
- Bootstrap 5
- JavaScript
- HTML5
- CSS3

### Backend / Weather Application

- Python
- Streamlit
- Requests
- OpenWeather API

### Development Tools

- Visual Studio Code
- npm
- Git / GitHub

---

## 📁 Project Structure

```text
pearl-coastal/
│
├── backend/
│   └── forecast.py          # Streamlit weather and alert application
│
├── public/
│   ├── logo.png             # Project logo
│   ├── wave.png             # Coastal background
│   └── favicon.png
│
├── src/
│   ├── App.jsx              # Main React application and routes
│   ├── App.css              # Application styles
│   ├── index.css            # Global styles
│   ├── main.jsx             # React entry point
│   └── logo.png
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── start_app.bat            # Starts frontend + Streamlit backend
└── vite.config.js
```

---

## ⚙️ Requirements

Make sure the following are installed:

- **Node.js** and npm
- **Python 3**
- **pip**
- Internet connection
- An OpenWeather API key

You can check your installations with:

```bash
node --version
npm --version
py --version
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd pearl-coastal
```

Replace `<YOUR_REPOSITORY_URL>` with your GitHub repository URL.

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install Python dependencies

```bash
py -m pip install streamlit requests
```

---

## 🔑 Configure the OpenWeather API Key

The Streamlit application uses OpenWeather to retrieve weather information.

The weather logic is located in:

```text
backend/forecast.py
```

For security, do **not** commit a real API key directly into the source code.

A better approach is to store the key as an environment variable.

For example, on Windows PowerShell:

```powershell
$env:OPENWEATHER_API_KEY="YOUR_API_KEY"
```

Then update `backend/forecast.py` to read the environment variable instead of storing the key directly in the source code.

> ⚠️ If this repository previously contained a real API key, revoke/rotate that key in OpenWeather and create a new one.

---

## ▶️ Run the Project

There are two ways to run the project.

### Option 1 — Start everything with `start_app.bat`

This project includes:

```text
start_app.bat
```

From the project root in PowerShell, run:

```powershell
.\start_app.bat
```

The script starts:

1. **Streamlit backend**
2. **React/Vite frontend**

It opens each service in a separate terminal window.

### Option 2 — Start manually

#### Start Streamlit

Open a terminal in the project root:

```powershell
cd backend
py -m streamlit run forecast.py
```

Streamlit normally runs at:

```text
http://localhost:8501
```

#### Start React/Vite

Open another terminal in the project root:

```powershell
npm run dev
```

Vite normally runs at:

```text
http://localhost:5173
```

Open the Vite URL in your browser.

---

## 🌤️ How the Weather Alert Works

The Streamlit application asks the user to enter a city or coastal area.

It then requests current weather data from OpenWeather.

The application evaluates the returned weather information using basic rules.

### Current alert logic

| Condition | Alert |
|---|---|
| Temperature > 35°C | 🔥 Extremely hot |
| Temperature < 10°C | ❄ Very cold |
| High wind speed | 💨 High wind alert |
| Temperature between 20°C and 30°C | 😊 Suitable fishing conditions |
| Other conditions | ☔ Weather precaution |

The user can also choose:

- Fahrenheit or Celsius
- Whether to display humidity
- Whether to display wind speed

---

## 🔄 Application Flow

```text
User
  │
  ▼
React + Vite Frontend
  │
  │ /forecast
  ▼
Streamlit Application
  │
  ▼
OpenWeather API
  │
  ▼
Current Weather Data
  │
  ▼
Rule-Based Alert Logic
  │
  ▼
Weather Alert / Fishing Guidance
```

---

## 🧭 Frontend Pages

The React application currently contains routes for:

- `/` — Home
- `/forecast` — Forecast
- `/information` — Coastal information
- `/contact` — Contact
- `/safety` — Safety page
- `/news` — News page

The main navigation is implemented in:

```text
src/App.jsx
```

---

## 🧪 Available npm Commands

### Start development server

```bash
npm run dev
```

### Create production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

---

## ⚠️ Important Notes

### 1. Streamlit must be running for Forecast

The React `/forecast` page embeds:

```text
http://localhost:8501
```

Therefore, the Streamlit application must be running locally.

### 2. Deployment requires configuration

The current frontend points to the local Streamlit URL:

```text
http://localhost:8501
```

If the React application is deployed to a hosting service such as Vercel, the Streamlit backend must also be deployed separately and the frontend URL must be changed to the deployed Streamlit URL.

### 3. Weather alerts are not official emergency alerts

This project uses simple temperature and wind rules. It does not replace official government, meteorological, maritime, cyclone, or emergency-warning services.

---

## 🔒 Security

Never commit:

- API keys
- passwords
- access tokens
- private credentials
- `.env` files containing secrets

Use environment variables or a secret-management solution for production applications.

If an API key has already been pushed to GitHub, **rotate/revoke it** rather than only deleting it from the latest source file.

---

## 🎯 Future Improvements

Possible improvements include:

- 🌪️ Cyclone and storm detection
- 🌧️ Rainfall forecasting
- 🌊 Wave-height and sea-condition data
- 🛰️ Weather-map integration
- 📍 Location/GPS support
- 🔔 Real notification system
- 📱 WhatsApp/SMS alert integration
- 🗺️ Interactive coastal maps
- 📈 Historical weather charts
- 🐟 Fishing-zone recommendations
- 🔐 Secure backend API configuration
- ☁️ Production deployment

---

## 👥 Project

**Pearl – Coastal Threat Alert System**

Built as a coastal-safety and weather-monitoring project using React, Streamlit, Python, and OpenWeather API.

---

## 📄 License

This project is intended for educational and demonstration purposes.
