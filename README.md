# Arcadia

An Arc-style sidebar for Google Chrome: spaces, pinned tabs, a swipe between
spaces, a command bar on new tab, mini windows and one-key link copying. Named
for the two browsers that inspired it.

Arcadia is a plain Manifest V3 extension: no build step, no dependencies, no
network access.

## Install or update

1. Unzip the folder somewhere permanent (Chrome loads it from that location).
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the `arcadia` folder.
   To update, replace the folder's contents and click the reload arrow on the
   Arcadia card. Your spaces and pinned tabs are kept.
4. Click the Arcadia icon in the toolbar to open the sidebar, and set *Side
   panel position* to **left** in `chrome://settings/appearance`.
5. **Make room for one sidebar.** For the most room, turn on Chrome's
   vertical tabs (right-click the tab strip) and collapse them with the button
   at their top: a thin column of icons stays beside Arcadia, and the tab strip
   along the top is gone. Or right-click the strip and choose **Show Tabs
   Horizontally** to keep it along the top instead.
6. **Keep your spaces across restarts:** in `chrome://settings/onStartup`,
   choose **Continue where you left off**. Chrome then reopens every tab group
   that was open when you quit, and each comes back as a space.
7. **Open any closed groups once.** Groups already closed (the coloured chips
   in the bookmarks bar) are hidden from extensions. Click each chip once;
   from then on Arcadia folds the group instead of closing it, so it stays.

Repeat in each Chrome profile where you want it.

### Why step 5 is needed

Chrome does not let an extension draw inside its tab strip, restyle it, or
hide it, whether the strip runs along the top or down the side. The only
sidebar an extension can render is Chrome's side panel, so that is where
Arcadia's sidebar lives. Chrome's vertical tabs, collapsed, shrink to a column
of icons and take the tab strip off the top, which leaves the most room; they
show the same tabs and groups as Arcadia, since Arcadia works through Chrome's
own.

Chrome also draws a title row above the side panel (the extension's name and
icon, a pin and a close button) and a margin around it. An extension cannot
hide them, change what the row says, recolour them, or draw over them: the
sidebar is a page Chrome places inside that frame, and anything it draws past
its edges is cut off. With *Sidebar colour* set to *Blend with Chrome* (the
default), Arcadia takes the colour Chrome paints the row and margin, so the
three read as one column.

In full screen the toolbar hides if you turn off *View › Always Show Toolbar
in Full Screen*; then switch on *Back, forward and address in the sidebar* in
Arcadia's settings.

## What it does

| | |
|---|---|
| **Sidebar** | In Chrome's side panel, in the colour Chrome paints around it so the two read as one (or washed in the current space's colour, in settings): your pinned tabs as a row of tiles, then the space's name and its open tabs. Drag to reorder, pin or unpin; right-click for more. |
| **Every tab group is a space** | Each tab group in the window is a space, in tab-strip order, with the group's name and colour. Tabs in no group are your first space. Switch with a two-finger swipe across the sidebar, the icons at the bottom, a shortcut, the command bar, or by clicking a tab or group in Chrome's own strip. |
| **New tabs land in the current space** | Any tab you open joins the space you are in. |
| **Pinned tabs** | Chrome's own pinned tabs, the same in every space, as a row of icon tiles at the top of the sidebar. Pin a tab in Chrome, or drag it to the top of the sidebar. Closing a pinned tab only puts it to sleep; its tile stays and wakes on click. If it wanders off to another page, hover its tile for the **Back** arrow. Middle-click closes. |
| **Command bar on ⌘T** | The new tab is Arcadia's command bar, ready to type in: an address, a search, the name of an open tab, a pinned tab, or a command. ⌘↩ opens in a background tab. It also does sums. In settings it can float over the page you were on instead. |
| **⇧⌘C copies the link** | With tracking parameters removed, and a small confirmation. |
| **Mini window** | A small window with one page and no tab strip. Shift-click a link, right-click › *Open link in mini window*, or press the shortcut. ⌘O inside it moves the page to your main window. |
| **Clear** | Closes the open tabs you are not using. The tab in front and tabs playing sound stay. Cleared down to nothing, a space keeps its start page, so the space stays. |
| **Recently closed** | The clock at the bottom lists Chrome's own recently-closed tabs. |

## Shortcuts

| Action | Default | Notes |
|---|---|---|
| Command bar | ⌘T | Works out of the box (see below) |
| Copy link | ⇧⌘C | Works on web pages out of the box |
| Show or hide the sidebar | ⌥⇧S | |
| Command bar, without opening a tab | ⌥⇧K | |
| New mini window | ⌥⇧M | |
| Move mini window page to main window | ⌘O | Inside a mini window |
| Next/previous space, pin tab, edit current address, pop tab out, copy as Markdown | none | Assign at `chrome://extensions/shortcuts` |

Chrome decides which defaults it accepts. The settings page shows what is
actually assigned.

## How it works, and what Chrome will not allow

**Every tab group is a space.** The tabs in no group are the first space;
every group open in the window is another, in tab-strip order. A space takes
its name and colour from its group: rename or recolour the group in Chrome and
the space follows, and the other way round. Arcadia adds an icon (shown as a
coloured dot until you choose one), and finds it again by the group's name
after a restart. Removing a space ungroups its tabs into the first space and
closes nothing.

**Going to a space opens none of its tabs.** Swipe, click a space or use a
shortcut and the sidebar shows that space's tabs, with none of them in front:
the page you were on stays until you pick one. So you can move through your
spaces looking for the tab you want without each space's last tab loading on
the way. Picking a tab, in the sidebar or in Chrome's strip, brings it to the
front, and that is the space you are in. A new tab (⌘T) opens in the space on
show.

**A new space opens no tab either.** Making a space in Arcadia shows it
straight away, empty. Chrome's groups need a tab, so the space gets its group
when you open its first page; until then it is listed after the groups, in
every window, and survives restarts.

**Switching folds, never closes.** Going to a space opens its group and folds
the others, so Chrome's own tab strip stays in step with the sidebar. The group
of the page in front stays open too until you pick another tab, since Chrome
cannot fold the group of the tab in front without bringing another tab
forward. Opening a folded group in Chrome's strip, or clicking one of its tabs,
switches to that space.

**Closed groups are out of reach.** Chrome gives extensions no way to list or
reopen a closed group, its name or its tabs. A space therefore shows only while
its group is open. Chrome's **Continue where you left off** keeps groups open
across restarts. Two of Chrome's own actions still take a group away:

- **Close group** (right-click the group's label, or ⌥⇧W) closes it but keeps
  it saved as a chip in the bookmarks bar. Click the chip and the space comes
  back with its icon. Closing a window on its own, rather than
  quitting, likely does the same to its groups.
- **⌘W on a group's last tab** makes Chrome ask "Close tab and delete group?".
  Delete group removes it for good, chip included; Cancel leaves everything
  as it was. Leave "Don't ask again" unticked, or ⌘W will delete without
  asking.

**A space down to one tab keeps a spare.** Arcadia adds the space's start page
to any group with only one tab of its own, so ⌘W on that tab is never closing
the group's last tab: no question from Chrome, and the space stays, showing
its start page, as an empty space did in Arc. The spare shows in Chrome's tab
strip, named after the space, but not in Arcadia's sidebar, and it goes again
once the space has two tabs of its own. Close the spare yourself and Arcadia
leaves it out until the space has two tabs again. If a group was deleted,
making a new group with the same name brings back the space's icon.

**Spaces belong to a window.** Tab groups live in one window, so each window
has its own spaces. The first space's tabs always show in Chrome's own strip,
since tabs in no group cannot be folded.

**Pinned tabs are Chrome's pinned tabs, in every space.** A pinned tab belongs to
no group, so it belongs to every space: the sidebar lists the same pinned tabs
whichever space is open, and switching never unpins anything.

**Spaces share logins.** Chrome has no way for an extension to separate cookies
inside one profile. For separate logins, use separate Chrome profiles and load
Arcadia in each. Switching Chrome profiles from within Arcadia is not possible
from an extension alone; it needs a small helper app on the Mac.

**⌘T opens Arcadia's new tab page.** An extension cannot take the key, but it
can provide the new tab page, so the new tab is the command bar itself, with
no flash of Chrome's own page. Chrome keeps the keyboard in its address bar on
an extension's new tab page, so the page moves on at once to the bar's own
address, which does get the keyboard; that is the address you see while the
bar is open. Chrome also adds a line at the foot of the page naming the
extension that provides it. While Arcadia is on, Chrome's own new tab page
does not come back.

With *New tab* set to *Over the page*, Arcadia closes the new tab and floats
the bar over the page you were on, as Arc did, after a brief flash of the new
tab. On pages Chrome protects (`chrome://` pages, the Web Store) the bar
opens in the new tab instead.

**Swiping moves one space per swipe.** A trackpad keeps sending scroll events
after your fingers lift, so once a swipe has switched space, the rest of it is
ignored until it dies down: the events stop for a moment, or shrink to almost
nothing for a few in a row, as they do when the momentum fades or your fingers
rest on the trackpad. A swipe back the other way counts at once.

**The side panel has a minimum width** set by Chrome, wider than Arc's sidebar,
and Chrome adds its title row above it (see *Why step 5 is needed*).

**Links from other apps** can open in a mini window (off by default). Chrome
does not say where a tab came from, so this is a guess based on window focus.

**Prefer Chrome's vertical tabs?** In settings, set *Sidebar* to *Chrome's
vertical tabs*. Spaces then show as groups in Chrome's strip, pinned tabs as
its pinned row, and the toolbar icon opens a spaces menu. Chrome's strip cannot
show Arcadia's design or take the swipe gesture.

## Privacy

- **No network.** Arcadia never makes a request. Its pages run under a
  content-security policy with `connect-src 'none'` and images limited to the
  extension itself, so they cannot reach anything outside.
- **No record of browsing.** No visited pages, clicks or events are logged or
  stored.
- **What is stored**, in this Chrome profile only (`chrome.storage.local`):
  your spaces (name, colour, icon), the tabs you pin (title and address at the
  moment you pinned them), your settings, and which space was last open. That
  is all. Arcadia keeps no list of the tabs in a space; Chrome's own tab groups
  hold those. Arcadia's own pages also keep a copy of three display choices
  (the sidebar colour, the new tab style, the last space's colour) in their
  page storage, so they paint right before anything else loads.
- **In memory only** until Chrome quits: which tab belongs to which pinned
  entry, by numeric id. No addresses.
- **History and bookmarks** are read locally while you type in the command bar.
  Turn that off in settings.
- The page script reacts to two things: the copy-link key and shift-clicks on
  links. It reads nothing else from pages.

## Files

```
manifest.json
background.js        state, spaces, tab groups, pinned tabs, command bar results, mini windows
sidepanel/           the sidebar
bar/                 the command bar (overlay, full tab, mini window, inside the sidebar)
lib/                 colours, icons, helpers, the shared space form
content/content.js   copy-link key, shift-click, overlay host, toasts
offscreen/           clipboard helper
options/             settings and setup
popup/               the spaces menu, used with Chrome's vertical tabs
```
