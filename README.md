# InspireMe - Quote Generator with History

A full-stack web application that fetches random inspirational quotes from an external API, displays them beautifully using modern web design principles, and saves the history of fetched quotes in a SQLite database.

## Features

- **Random Quote Generation**: Fetches high-quality quotes from an external API (ZenQuotes API).
- **Persistent History**: Saves all generated quotes into a local SQLite database and displays them.
- **Modern UI**: Clean, motivational design with glassmorphism effects, smooth animations, and a responsive layout.
- **RESTful API Backend**: Flask handles external API communication and database operations, keeping the frontend clean.

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Python 3, Flask
- **Database**: SQLite
- **External API**: ZenQuotes API (`https://zenquotes.io/api/random`)

## Setup Instructions

1. **Clone or Download the repository.**

2. **Install Python dependencies:**
   Make sure you have Python installed. Then run:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask application:**
   ```bash
   python app.py
   ```
   *The SQLite database (`quotes.db`) will be automatically created on the first run.*

4. **Access the application:**
   Open your web browser and navigate to `http://127.0.0.1:5000`

## Credits
- Fonts provided by Google Fonts (Outfit, Playfair Display)
- Icons provided by FontAwesome
- Quotes provided by ZenQuotes API
