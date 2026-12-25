# guarana: proposed API and cut

Desktop programs in Lychee: a window that shows a web page and answers its calls. Windows 10 and 11 only, for now. Everything marked **runs** works today and is tested; the rest is a proposal.

```
import "github.com/martindevbr/guarana"

struct Sum { a int  b int }

fn main() ! {
	w := guarana.window(guarana.Options{title: "Hello", html: embed("hello.html")})?
	guarana.on(w, "add", (s Sum) => s.a + s.b)
	guarana.run(w)?
}
```

In the page: `sum.value = await guarana.call('add', { a: 2, b: 3 })`.

## The window: `guarana`

| | | |
|---|---|---|
| `window(Options) !Window` | makes it, not shown yet | **runs** |
| `on(w, name, f)` | `guarana.call(name, value)` in the page runs `f` and gets its answer; `f` takes and gives any type that JSON can hold; its error is an exception in the page | **runs** |
| `emit(w, event, value)` | tells the page: `guarana.on(event, f)` | **runs** |
| `run(w) !` | shows the window and answers until it is closed; an error if WebView2 is missing, so that the program can go to the browser instead | **runs** |
| `close(w)` | | **runs** |
| `say(w, event, value)` | `emit` from another thread | proposed |
| `next(w) ?Event`, `handle(w, e)` | the loop inside of `run`, for a program that decides more by itself | proposed |
| `Options.frameless`, `drag`, `maximize`, `full_screen` | the page draws the title bar | proposed |
| `Options.on_close`, `on_drop` | ask before closing; paths of files dropped on the page | proposed |

`Options`, all may be left out: `title`, `html` or `url` (a server of the program), `files` (`{"/app.js": embed("app.js")}`), `name` (folder below `%LOCALAPPDATA%`), `width`, `height`, `least_width`, `least_height`, `dark`, `back`, `devtools`, `hidden` (tests).

Without being asked: size, place and maximized are remembered; a window whose screen is gone comes back in the middle; every screen has its own scale; the title follows the page; an error in a call, an index out of range too, reaches the page and does not end the program.

What a page may do:

- Only the page of the program itself is heard: not a frame, nor another site.
- It cannot leave its site. A link that was clicked goes to the browser of the person, and only http, https and mailto do.
- It opens no other windows.
- The page comes from the memory of the program, at `https://app.localhost`. There is no server and no open port.

## The rest: packages of their own

A program carries only what it imports. All texts come from the program.

| Package | Proposal |
|---|---|
| `guarana/dialogs` | `open_file`, `save_file`, `open_folder`, `message`, `ask` |
| `guarana/tray` | `add(w, Icon{tip, menu}, f)`, `notify`, `remove`; a hidden window of its own, so that a window alone knows nothing of it |
| `guarana/single` | `first(name, f) bool`: false in the second start, whose arguments `f` of the first gets |
| `guarana/clipboard` | `read`, `write` |
| `guarana/shell` | `open`, `reveal`, `open_with`, `start_with_windows`, each with its way back |
| `guarana/stamp` | icon, version, manifest and no console, put into a finished exe |
| `guarana/sys` | memory, UTF-16, COM and registry, for whoever needs more of Windows; **runs** |

## The cut

Of 4,926 lines in three packages of the first user:

| Goes into guarana | Stays there |
|---|---|
| WebView2, frame, event queue, origins | its messages, its modes of window, sizes of its welcome screen |
| tray, notifications | the words in it, asking the page before it quits |
| file and folder dialogs, message and question boxes | the box for secrets, sealing and access rights |
| clipboard read and write | wiping the clipboard after a secret |
| icon, version, manifest, console | its installer and updates |
| file types, start with Windows | which types |
| | capture of screen and sound: one user, so no package |
| | files, processes, pipes, network: not about windows; most belong in `std` |

The first user keeps its own folder names and formats: `name` and the place file are its choice.

## The engine without a DLL

Microsoft's way is a `WebView2Loader.dll` beside the program. guarana does the same work in Lychee: it reads from the registry where WebView2 is installed and calls `CreateWebViewEnvironmentWithOptionsInternal` of its `EmbeddedBrowserWebView.dll`. So a program is one file, and no DLL can be planted beside it.

The price: that function is not documented. Microsoft's loader, which is also linked into finished programs, calls it, so a change would break those too; still, nobody promises it. If it is missing, `run` gives an error. Fixed versions of WebView2 and preview channels of Edge are not looked for.

## Other systems

A build for Linux stops with E051; its first line names `guarana_is_for_windows_only_for_now`. The language has no way to give a message of one's own.
