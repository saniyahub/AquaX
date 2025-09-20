import  os
import sys

# Add current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    try:
        import uvicorn
        from main import app
        print("Starting AquaX Backend on http://localhost:8000")
        uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)
    except ImportError:
        print("Error: Please install requirements first:")
        print("pip install fastapi uvicorn sqlalchemy pydantic")
    except Exception as e:
        print(f"Error starting backend: {e}")
 