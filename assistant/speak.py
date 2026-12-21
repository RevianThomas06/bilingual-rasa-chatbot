"""Speak a sample English response with an installed, local voice."""
import sys
import pyttsx3

if __name__ == "__main__":
    engine = pyttsx3.init()
    voice = next((v for v in engine.getProperty("voices")
                  if "english" in v.name.lower() or "en-" in v.id.lower()), None)
    if voice:
        engine.setProperty("voice", voice.id)
    engine.setProperty("rate", 150)
    engine.say(" ".join(sys.argv[1:]) or "Open Upload and choose a PDF.")
    engine.runAndWait()
