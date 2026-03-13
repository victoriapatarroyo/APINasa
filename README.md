# 🚀 NASA Astronomy Picture of the Day Explorer

![HTML](https://img.shields.io/badge/HTML-5-orange?logo=html5)
![CSS](https://img.shields.io/badge/CSS-3-blue?logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple?logo=bootstrap)
![API](https://img.shields.io/badge/API-NASA_APOD-black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌌 Project Overview

NASA APOD Explorer is a web application that allows users to explore the **Astronomy Picture of the Day (APOD)** provided by NASA.

The application connects to the NASA APOD API to display daily astronomical images or videos along with their explanations. Users can browse images by date using an interactive calendar and save their favorite discoveries locally.

The interface follows a **space-inspired aesthetic**, combining a dark UI, elegant typography, and smooth interactions to create an immersive exploration experience.

---

## ✨ Features

⭐ View the **Astronomy Picture of the Day**

📅 Select any date using an **interactive calendar**

💾 Save favorite images using **LocalStorage**

🗑️ Remove saved favorites

🎬 Support for **images and videos**

📱 Fully **responsive design**

🎨 Custom **space-themed user interface**

---

## 🖼️ Project Preview

![NASA APOD Preview](img/nasa-apod-preview.png)

---

## 🛠️ Technologies Used

### Frontend
HTML5  
CSS3  
JavaScript (ES6)

### Frameworks and Libraries
Bootstrap 5  
Flatpickr (Date Picker)

### External API
NASA APOD API  
https://api.nasa.gov/

---

## 🧠 Key Concepts Implemented

This project demonstrates several modern frontend concepts:

API consumption using Fetch

Dynamic DOM manipulation

LocalStorage for persistent favorites

Responsive layouts

CSS variables for theme management

Modern CSS features such as Grid, Clamp, and Aspect Ratio

---

## ⚙️ How It Works

1️⃣ When the page loads, the application requests the Astronomy Picture of the Day from the NASA API.

2️⃣ The API returns information including:

Title  
Date  
Explanation  
Image or video

3️⃣ Users can select another date using the Flatpickr calendar, which triggers a new API request.

4️⃣ The selected image can be saved as a favorite, which is stored in the browser using LocalStorage.

5️⃣ Saved favorites appear in a card-based gallery where they can also be removed.

---

## 📂 Project Structure

nasa-apod-app

index.html  
estilos.css  
script.js  

img/  
nasa-apod-preview.png  

README.md

---

## 🚀 Installation

Clone the repository:

git clone https://github.com/victoriapatarroyo/APINasa.git

Navigate to the project folder:

cd APINasa

Open the project by running:

index.html

No additional dependencies are required.

---

## 🔑 NASA API Key

This project uses the NASA APOD API.

You can generate your own API key here:

https://api.nasa.gov/

Replace the API key in the JavaScript file if needed.

const apiKey = "YOUR_API_KEY";

---

## 🎨 UI Design Highlights

The interface was designed with a **space exploration theme**, featuring:

dark background palette  
golden accent colors  
editorial typography  
minimal card-based layouts

Modern CSS techniques used:

CSS variables  
Grid layout  
Aspect-ratio  
Clamp responsive typography  
Custom scrollbar styling

---

## 📱 Responsive Design

The layout adapts across different screen sizes.

Desktop → two-column layout  
Tablet → stacked layout  
Mobile → optimized card grid

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Author

Developed by **Victoria Patarroyo**

LinkedIn  
https://www.linkedin.com/in/victoriaeugeniapatarroyo-desarrolladora/

---

⭐ If you like this project, feel free to **star the repository**.
