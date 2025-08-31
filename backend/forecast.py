import streamlit as st
from datetime import datetime
import requests

# ------------------- Streamlit Setup -------------------
st.set_page_config(
    page_title='🌊 Coastal Weather Alert',
    page_icon="🌊",
    layout="centered",
    initial_sidebar_state="expanded"
)

st.title("🌊 Coastal Weather Alert App")
st.caption("Get real-time coastal weather alerts for your selected city or coastal area.")

with st.sidebar:
    st.title("Enter Coastal Area")
    city = st.text_input("Enter City / Coastal Area Name", placeholder='eg...Mumbai, Chennai, Dubai')
    st.markdown("---")
    st.subheader("📌 Options")
    unit = st.radio("Choose Weather Unit", ['Fahrenheit', 'Celsius'])
    show_Humidity = st.checkbox('Show Humidity', value=True)
    show_Wind = st.checkbox('Show Wind', value=True)
    st.markdown('--')
    search = st.button('🔍 Get Coastal Weather Alert')
    st.caption('Decoded By Diya ✨')

# ------------------- Weather API -------------------
API_KEY = "ab807163c8c08e85b3b03c4cf22c11d9"

def get_weather(city, units="metric"):
    try:
        url = "https://api.openweathermap.org/data/2.5/weather"
        params = {'q': city, 'appid': API_KEY, 'units': units}
        res = requests.get(url, params=params)
        data = res.json()

        if res.status_code == 200:
            return {
                "City": data["name"],
                "Country": data["sys"]["country"],
                "Temperature": data["main"]["temp"],
                "Feels Like": data["main"]["feels_like"],
                "Humidity": data["main"]["humidity"],
                "Weather": data["weather"][0]["description"].title(),
                "Wind Speed": data["wind"]["speed"],
                "Icon": data["weather"][0]["icon"],
                "Timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            }
        else:
            return {'error': data.get('message', 'unknown error')}
    except Exception as e:
        return {'error': str(e)}

# ------------------- Main Logic -------------------
if search and city:
    unit_param = "imperial" if unit == "Fahrenheit" else "metric"
    result = get_weather(city, units=unit_param)

    if 'error' in result:
        st.error(f"❌ Error: {result['error']}")
    else:
        st.success(f"✅ Coastal Weather of {result['City']}, {result['Country']}")

        col1, col2 = st.columns([1, 3])
        with col1:
            icon_url = f"http://openweathermap.org/img/wn/{result['Icon']}@2x.png"
            st.image(icon_url)
        with col2:
            st.subheader(f"{result['Weather']}")
            st.write(f"{result['City']}, {result['Country']}")
            st.write(f"🕒 Last Updated: {result['Timestamp']}")

        st.divider()

        temp_unit = '°F' if unit == "Fahrenheit" else "°C"
        wind_unit = 'mph' if unit == "Fahrenheit" else "m/s"

        col3, col4 = st.columns(2)
        col3.metric("🌡 Temperature", f"{result['Temperature']}{temp_unit}")
        col4.metric("🌬 Feels Like", f"{result['Feels Like']}{temp_unit}")

        col5, col6 = st.columns(2)
        if show_Humidity:
            col5.metric("💧 Humidity", f"{result['Humidity']}%")
        if show_Wind:
            col6.metric("💨 Wind Speed", f"{result['Wind Speed']}{wind_unit}")

        st.markdown("### ⚠ Coastal Weather Alerts / Tips")
        temp = result['Temperature']

        # convert temp to Celsius for logic
        if unit == "Fahrenheit":
            temp = (temp - 32) * 5/9  

        wind_speed = result['Wind Speed']
        wind_threshold = 33 if unit == "Fahrenheit" else 15  # mph vs m/s

        # Coastal alert logic for fishermen
        if temp > 35:
            alert_message = '🔥 Extremely hot! Avoid prolonged exposure on boats and stay hydrated.'
            st.warning(alert_message)
        elif temp < 10:
            alert_message = "❄ Very cold! Wear proper gear and limit time at sea."
            st.info(alert_message)
        elif wind_speed > wind_threshold:
            alert_message = "💨 High wind alert! Strong winds—postpone fishing or return to shore immediately."
            st.error(alert_message)
        elif 20 <= temp <= 30:
            alert_message = '😊 Weather is suitable for fishing, but stay alert and check updates regularly.'
            st.success(alert_message)
        else:
            alert_message = '☔ Rain or storms expected! Take precaution and avoid venturing into the sea.'
            st.warning(alert_message)

elif search:
    st.warning('⚠ Please enter a valid city or coastal area name.')