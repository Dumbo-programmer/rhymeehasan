#!/usr/bin/env python3
"""
Simple HTTP Server for Portfolio
Run this to view the portfolio locally
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Change to the portfolio directory
os.chdir(Path(__file__).parent)

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"✅ Server running at http://localhost:{PORT}")
    print(f"📂 Serving files from: {os.getcwd()}")
    print("Press Ctrl+C to stop the server")
    
    # Try to open browser automatically
    try:
        webbrowser.open(f'http://localhost:{PORT}')
    except:
        pass
    
    httpd.serve_forever()
