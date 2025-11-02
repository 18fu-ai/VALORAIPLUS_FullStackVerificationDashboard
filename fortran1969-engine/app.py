from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/genesis')
def genesis():
    return jsonify(status="ok", genesis_hash="VALORAIPLUS_GENESIS_BLOCK_GHOST25_...")

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=1969)
