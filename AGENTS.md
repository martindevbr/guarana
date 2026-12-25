# Guarana for agents: the whole surface

Desktop programs for Windows in Lychee. `import "github.com/martindevbr/guarana"`, names with `guarana.` before them. The page has `window.guarana`; it needs no script tag.

```
w := guarana.window(guarana.Options{title: "Notes", html: embed("page.html"), files: {"/app.js": embed("app.js")}})?
guarana.on(w, "save", (n Note) => { write_file(n.path, n.text)?  return true })
guarana.run(w)?                            shows it, until it is closed
```

Options, all may be left out: title; html, or url (a server of the program); files by address; home (folder below %LOCALAPPDATA% or whole path; default the name of the exe); width, height, least_width, least_height (points); frameless; dark; back "#RRGGBB"; wait (shown when the page calls guarana.window.show()); popups; devtools; place, script, loader (whole path of WebView2Loader.dll), silent (no error box), hidden and debug_port (for tests).

```
on(w, name, f)              f takes one value (struct, str, int, Json...) and gives one; `?` and `fail` reach the page
emit(w, event, value)       to the page, on the thread of the window
say(handle, event, value)   the same from any thread; pass w.handle to spawn, not w
after(w, ms, f) int         once, later;  cancel(w, number)
show(w)  hide(w)  ask_close(w)  quit(w)    ask_close asks on_close, quit does not
maximize(w, true)  minimize(w)  full_screen(w, true)  drag(w, "")  put(w, Place)  place_of(w) Place
paint(w, dark, "#RRGGBB")  zoom(w, 1.2)  devtools(w)
go(w, "/other")  run_js(w, code)  trust(w, "https://site")          a second site that may be shown and call; w.from says who calls
engine() str                "" when WebView2 is missing
w.on_close = () => bool     false keeps it open       w.on_drop = paths => ...     files dropped on the page
w.on_max = on => ...   w.on_place = p => ...   w.on_show = () => ...   w.on_post = (a, b) => ...   w.on_note = text => ...
```

In the page:

```
await guarana.call('save', {path, text})   one value; throws Error(message)
guarana.on('event', value => ...)          'window' tells {max: true} by itself
guarana.window.drag() resize('se') minimize() maximize() full(true) close() show()       drag and resize on mousedown
```

Packages of their own:

```
import "github.com/martindevbr/guarana/dialogs"
dialogs.open_file(dialogs.Ask{owner: w.handle, title: "", folder: "", name: "", kinds: ["Text", "*.txt;*.md"], extension: "txt"}) !?str
dialogs.save_file(ask)  open_folder(ask)   none when the person gives up
dialogs.message(w.handle, "Title", "Text")   dialogs.ask(w.handle, "Title", "Delete it?", true) bool     true: Enter is "no"

import "github.com/martindevbr/guarana/tray"
t := tray.add(w.loop, tray.Icon{tip: "Notes", menu: ["Show", "-", "Quit"]}, n => ...)?        n from 1; a click is 1
tray.notify(t, "Title", "Text")   tray.retip(t)   tray.dismiss(t)   t.shown false: no taskbar took it

import "github.com/martindevbr/guarana/single"
if !single.first(w.loop, "my-program", s => guarana.show(w))? { return }     s.args and s.dir of the later start: check them

import "github.com/martindevbr/guarana/stamp"        in a program of its own, after `lychee build`
stamp.program("notes.exe", stamp.About{name: "Notes", description: "", company: "", copyright: "", version: "1.0.0", icon: "notes.ico"})?
```

Rules:
- Give every program its own `home` and its own name for `single`. For a call without a value: `(_n int) => ...` and `guarana.call('x', 0)`.
- Never build a script for `run_js` from a text that came from outside: `emit`.
- A window that hides in `on_close` needs a tray icon with a way out; check `t.shown`.
- `frame.loop_run(l)` with `l := frame.Loop{}` serves a tray without a window (`guarana/frame`, `guarana/sys` are the layers below). The page is at https://app.localhost: fetch, storage and modules work, its files are those of `files`.

Files: `app.lych` window and calls, `control.lych` what a program does with it, `view.lych` WebView2, `origin.lych` who is who, `page.js`, `frame/` native windows and loop, `sys/` memory, COM, registry, console. Tests: `lychee run tests/all.lych`, or one of: units package parts window place notes.
