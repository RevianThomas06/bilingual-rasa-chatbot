# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/rasa.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/rasa-on-light.svg"></picture> Bilingual Rasa chatbot

Ask for help uploading a PDF in English or French, inspect how the follow-up is routed and listen to an English reply. The browser starts with a deterministic offline dialogue. A separate Rasa training project supports a local REST session.

[![Parlons running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Clear the examples and ask “How do I add a document?” Follow with “Can I use a scanned page?”
2. In French try “Comment ajouter un document ?” and “Et une page scannée ?” Switch between languages in **Dialogue trace**.
3. Open **Voice** to play the latest English answer using an installed local browser voice. If no English voice is installed, the text remains available.

## How it works

Offline mode normalizes accents, checks for specific topics before general upload terms, and stores context for each language. The optional REST client uses a new sender identifier for each language and session. Resetting the conversation discards late responses. In REST mode the trace labels the server as the source. The web client does not infer classifier confidence or display a fabricated server intent.

### Optional Rasa server

Use a separate Python 3.10 virtual environment. Run the web server from the project root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

In another terminal, activate the environment and run the following commands.

```sh
cd assistant
python -m pip install -r requirements.txt
rasa data validate
rasa train
rasa run --interface 127.0.0.1 --credentials credentials.yml --cors http://127.0.0.1:8000
```

Open [the local UI](http://127.0.0.1:8000) and choose **Connect local Rasa**. This clears the sample conversation. The configuration includes 42 utterances, eight language-specific intents and fallback handling. The local agent handles PDF support questions only. There is no document upload or analysis backend. To try the optional Python voice, run `python speak.py` inside `assistant` with an English voice installed. On Linux, pyttsx3 may also require a system speech engine.

The Rasa runtime, training and audio playback require a compatible local environment. The bundled Node tests cover offline rules.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio project overview](docs/project-overview.md).

| Bilingual dialogue | Dialogue trace | English speech |
| --- | --- | --- |
| [![Bilingual dialogue](docs/rasa.jpg)](docs/rasa.jpg) | [![Dialogue trace](docs/rasa-dialogue-trace.jpg)](docs/rasa-dialogue-trace.jpg) | [![English speech](docs/rasa-english-speech.jpg)](docs/rasa-english-speech.jpg) |
