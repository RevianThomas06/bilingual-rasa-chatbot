# Bilingual Rasa chatbot

[Open the runnable demo guide](../README.md)

> This project overview describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**The same support question in English and French**

I trained Rasa on English and French intents, built conversation flows, and connected a web interface to the REST webhook. I used pyttsx3 for offline English speech output.

Rasa · Python · JavaScript · pyttsx3

## How can one chat interface support two languages and spoken English replies?

Building an English and French chatbot with English speech output.

## Project tour

Illustrative screens with sample data.

### Bilingual dialogue

Two illustrative conversations ask about adding a PDF and then about scanned pages. The second question tests whether the exchange keeps its context.

[![Bilingual dialogue](rasa.jpg)](rasa.jpg)

### Dialogue trace

A sample French question is broken down into the request, its context and the expected reply. The trace illustrates the reasoning behind a dialogue test.

[![Dialogue trace](rasa-dialogue-trace.jpg)](rasa-dialogue-trace.jpg)

### English speech

The sample pairs a text reply with a playback control. English uses offline speech synthesis, while French replies remain text-based.

[![English speech](rasa-english-speech.jpg)](rasa-english-speech.jpg)

## Designing around a task

During my internship at COO24 Technologies, I developed a bilingual assistant using Rasa. I wanted a person to be able to ask a question naturally and continue with a short follow-up. A useful test was whether the second turn still made sense without repeating the subject of the first.

## From training examples to the browser

I prepared intent examples in English and French and defined the conversation paths that connect a recognized request to a response. The browser sends the user’s text to the Rasa REST webhook and renders the replies as a conversation. Keeping the interface separate let me test the dialogue and its presentation independently.

## Adding spoken replies

I integrated pyttsx3 for English text-to-speech. The response remains visible so a reader can follow the wording or use the bot without sound. Speech is a separate output step, which makes it possible to investigate whether a missed reply came from intent recognition, dialogue selection or playback.

## Evaluation approach

The illustrated dialogues use the same task in two languages. I would compare intent selection, response language and follow-up behavior across several phrasings, including incomplete requests. The screens reconstruct the interaction. They are not transcripts from a user session or measured language-accuracy results.
