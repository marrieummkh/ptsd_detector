import os
from main import app

if __name__ == '__main__':
    # Bind to PORT environment variable provided by Render, default to 5000
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
