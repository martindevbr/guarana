# Changelog

## Not released

- `Options.first`: the window stands before WebView2 is asked for, in the color of `back` and with round dots drawn by the program, until the page calls `guarana.window.show()`.

## 0.2.0

- `guarana/forms`: boxes with fields drawn by Windows, for passwords and for questions that a page must not answer.
- `guarana/shell`: open, show in the Explorer, "Open with", shortcuts. `guarana/clipboard`: text that can be erased from memory.
- `Options.class`; `Tray.on_post`; a hidden window has the size of its `place`; the variable WEBVIEW2_BROWSER_EXECUTABLE_FOLDER counts.
- **Changed:** `guarana.close` is `ask_close` and `tray.close` is `tray.dismiss`. A package with a public `close` hides the `close` of channels from the whole program (Lychee 0.41).

## 0.1.0

First version: a window with a page and calls both ways, frameless windows, size and place remembered; dialogs, an icon in the tray with notifications, one instance; icon, version and no console window for the finished program. WebView2 is opened without a DLL beside the program.
