from urllib.request import urlopen
from urllib.error import HTTPError
import json
from flask import Flask, render_template

app = Flask(__name__)


    
@app.route("/")
def main():
    with open ("key_nasa.txt", "r") as file:
        api_key = file.read().strip()
    url = "https://api.nasa.gov/planetary/apod?api_key=" + api_key
    #print(url)
    try:
        response = urlopen(url)
        data = json.loads(response.read())

        print(data)
        title = (data["title"])
        explanation = data["explanation"]
        image = data["url"]
        
    except HTTPError as e:
        print("Error code: ", e.code)
        print("Error reason:", e.reason)
        print("NASA response:", e.read().decode())
        return "API request failed"
    return render_template("main.html", title=title, explanation=explanation, image_url=image)

if __name__ == "__main__":
    app.debug = True
    app.run()

