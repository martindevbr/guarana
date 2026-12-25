<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo-light.svg">
    <img alt="Guarana" src="assets/logo-light.svg" width="420">
  </picture>
</p>

# Guarana

Windows desktop programs in [Lychee](https://github.com/martindevbr/lychee): a window that shows your web page and answers its calls. The program is one file, 199 KB for the example below.

```
import "github.com/martindevbr/guarana"

struct Sum { a int  b int }

fn main() ! {
	w := guarana.window(guarana.Options{title: "Hello", html: embed("hello.html")})?
	guarana.on(w, "add", (s Sum) => s.a + s.b)
	guarana.run(w)?
}
```

In `hello.html`: `sum.value = await guarana.call('add', { a: 2, b: 3 })`.

`lychee add github.com/martindevbr/guarana@v0.2.0` adds it; `lychee build hello.lych` writes the program.

- **Calls both ways, with types.** A call reads its value as the type that your function takes. An error of the function, an index out of range too, is an exception in the page and does not end the program.
- **No server, no open port.** The page and its files come out of the program itself.
- **Closed to others.** Only your page is heard: not a frame, nor another site. It cannot leave its site; links go to the browser of the person.
- **What a window should do by itself:** it remembers size and place, comes back when its screen is gone, follows the scale of every screen, and reloads a page that crashed.
- **Pay for what you import:** `guarana/dialogs`, `guarana/tray`, `guarana/single` (one instance) `guarana/stamp` (icon, version, no console window), `guarana/forms` (questions and password fields that no page can reach), `guarana/shell` ("Open with", shortcuts) and `guarana/clipboard` are packages of their own.

[AGENTS.md](AGENTS.md) is the whole reference. [examples/notes](examples/notes) is a small editor with all of it.

## Measured

The program above, on one desktop (Ryzen 5 5600GT, Windows 11, WebView2 159), median of five starts that were not the first:

| | |
|---|---|
| Program | 199 KB, one file |
| Start until the page has its title | 0.52 s; the first start took 0.7 to 2.8 s |
| Private memory | 2.2 MB for the program, 68 MB with the processes of WebView2 |
| Processes | 7, of which 6 are WebView2 |

WebView2 is what costs memory and time here. When the computer is busy it may need seconds to begin. Other frameworks were not measured; Tauri [says](https://v2.tauri.app/start/) that its smallest program can be under 600 KB.

## WebView2, without its DLL

The page runs in Microsoft Edge WebView2, which Windows 11 has and most of Windows 10. Programs usually ship Microsoft's `WebView2Loader.dll` to open it. Guarana opens it by itself, so that a program is one file: it reads from the registry where WebView2 is and calls the function `CreateWebViewEnvironmentWithOptionsInternal` of it.

**That function is not documented.** Microsoft's own loader calls the same one, so programs that are out there depend on it; still, nobody promises that it stays. If it changes or WebView2 is missing, the person sees a message with the address of Microsoft's download page, and `run` gives the error. To go the documented way, give the whole path of the DLL in `Options.loader`; guarana never looks for one.

## Limits

- Windows 10 and 11 on x86-64 only. A build for Linux stops with an error that says so.
- Handlers run on the thread of the window: long work belongs into `spawn`, which answers with `say`.
- `lychee build` writes a program with a console window and without an icon. `guarana/stamp` changes both in the finished exe: see [examples/notes/pack.lych](examples/notes/pack.lych).
- Not tried: screens of different scale side by side.
- Unexplained: with a debugger attached, 2 of 25 starts had no page after 9 seconds. In 180 later starts it did not happen again (the slowest took 5.8 s).

`lychee run tests/all.lych` runs the tests; they open windows for some seconds. MIT licence.
