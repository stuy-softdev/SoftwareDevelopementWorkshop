# Saxon Rassner
# Software Development
# K44 -- Please Allow Me To Serve That For You
# 2026-12-2


import urllib.request
import json
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def api():
    url = 'https://www.hebcal.com/hebcal/?v=1&cfg=json&maj=on&min=on&mod=on&nx=on&year=now&month=12&ss=on&mf=on&c=on&geo=newyork&geonameid=&m=50&s=on'
    try:
        with urllib.request.urlopen(url) as response:
           return json.loads(response.read())
    except urllib.error.URLError as e:
        print(e.reason)

if __name__ == "__main__":
    app.debug = True
    app.run()