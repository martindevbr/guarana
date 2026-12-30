# Changelog

## Not released

- `Options.first`: the window stands before WebView2 is asked for, in the color of `back` and with round dots drawn by the program, until the page calls `guarana.window.show()`.
- A window closes in order: a page that holds something (`guarana.window.keep(true)`) may put it away first (`Options.close_ms`, `closing_text`, the event `closing`, `guarana.window.left()`), also when Windows shuts down; then the window goes, and the program stays unseen until the browser of WebView2 has ended. `on_over` tells when the window has gone; `single.leave` gives the place of the first start up then.
- A start waits for a browser of the last start that is still leaving instead of asking it for a page, and says so (`leaving_text`).
- A page that gives no sign of life gets a new view, after 8, 16, 32... seconds without a step (`slow_text`). The end after 30 seconds is gone.
- The site checker of Edge is off for pages out of the program itself: with it, a browser closed soon after its first start lived on for 6 seconds and more. `Options.foreign` keeps it, and so do `url` and `trust`.

## 0.2.0

- `guarana/forms`: boxes with fields drawn by Windows, for passwords and for questions that a page must not answer.
- `guarana/shell`: open, show in the Explorer, "Open with", shortcuts. `guarana/clipboard`: text that can be erased from memory.
- `Options.class`; `Tray.on_post`; a hidden window has the size of its `place`; the variable WEBVIEW2_BROWSER_EXECUTABLE_FOLDER counts.
- **Changed:** `guarana.close` is `ask_close` and `tray.close` is `tray.dismiss`. A package with a public `close` hides the `close` of channels from the whole program (Lychee 0.41).

## 0.1.0

First version: a window with a page and calls both ways, frameless windows, size and place remembered; dialogs, an icon in the tray with notifications, one instance; icon, version and no console window for the finished program. WebView2 is opened without a DLL beside the program.
