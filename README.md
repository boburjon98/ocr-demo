# ocr-demo

**[Live demo](https://boburjon98.github.io/ocr-demo/)** · Extract text from images in the browser

Client-side OCR with **Tesseract.js** — drop an image, pick a language pack, copy the text. No server.

![preview](preview.png)

## Features

- Drag-and-drop + file picker
- Progress bar while recognizing
- English / English+Russian / English+Uzbek
- Copy-to-clipboard
- GitHub Pages workflow

## Stack

Tesseract.js 5 · vanilla UI · no build step

## Run locally

```bash
python -m http.server 5173
```

## Deploy

Settings → Pages → Source: **GitHub Actions** (workflow included).

## License

MIT
