from flask import Flask, request

app = Flask(__name__)

@app.route('/api/submit', methods=['POST'])
def api_submit():
    name = request.form.get('name')
    return f"Received from frontend: {name}", 200

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000)
