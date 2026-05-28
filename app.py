import sqlite3
import requests
from flask import Flask, render_template, jsonify

app = Flask(__name__)
DB_NAME = 'quotes.db'

def init_db():
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                quote TEXT NOT NULL,
                author TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()

init_db()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/generate', methods=['GET'])
def generate_quote():
    try:
        # Fetch quote from external API (ZenQuotes)
        response = requests.get('https://zenquotes.io/api/random')
        if response.status_code == 200:
            data = response.json()
            if data and len(data) > 0:
                quote_text = data[0].get('q')
                author = data[0].get('a')
                
                # Save to database
                with sqlite3.connect(DB_NAME) as conn:
                    cursor = conn.cursor()
                    cursor.execute('INSERT INTO history (quote, author) VALUES (?, ?)', (quote_text, author))
                    conn.commit()
                
                return jsonify({'success': True, 'quote': quote_text, 'author': author})
        return jsonify({'success': False, 'error': 'Failed to fetch quote from external API'}), 500
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/history', methods=['GET'])
def get_history():
    try:
        with sqlite3.connect(DB_NAME) as conn:
            cursor = conn.cursor()
            # Fetch latest 50 quotes in history
            cursor.execute('SELECT quote, author, timestamp FROM history ORDER BY id DESC LIMIT 50')
            rows = cursor.fetchall()
            
            history = [{'quote': row[0], 'author': row[1], 'timestamp': row[2]} for row in rows]
            return jsonify({'success': True, 'history': history})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5005)
