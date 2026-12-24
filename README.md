<h1 align="center">
    <img src="assets/icon.png"/>
    <div>Odoo Debug</div>
    <div>
        <a href="https://chrome.google.com/webstore/detail/odoo-debug/hmdmhilocobgohohpdpolmibjklfgkbi">
            <img src="https://img.shields.io/chrome-web-store/v/hmdmhilocobgohohpdpolmibjklfgkbi.svg?label=Chrome&color=1a73e8" alt="Chrome Version">
        </a>
        <a href="https://chrome.google.com/webstore/detail/odoo-debug/hmdmhilocobgohohpdpolmibjklfgkbi">
            <img src="https://img.shields.io/chrome-web-store/users/hmdmhilocobgohohpdpolmibjklfgkbi.svg?label=Installs&color=1a73e8" alt="Chrome Installs">
        </a>
        <a href="https://chrome.google.com/webstore/detail/odoo-debug/hmdmhilocobgohohpdpolmibjklfgkbi">
            <img src="https://img.shields.io/chrome-web-store/rating/hmdmhilocobgohohpdpolmibjklfgkbi.svg?label=Rating&color=1a73e8" alt="Chrome Ratings">
        </a>
    </div>
    <div>
        <a href="https://addons.mozilla.org/en-US/firefox/addon/odoo-debug/">
            <img src="https://img.shields.io/amo/v/odoo-debug.svg?label=Firefox&color=ff6611" alt="Firefox Version">
        </a>
        <a href="https://addons.mozilla.org/en-US/firefox/addon/odoo-debug/">
            <img src="https://img.shields.io/amo/users/odoo-debug.svg?label=Installs&color=ff6611" alt="Firefox Installs">
        </a>
        <a href="https://addons.mozilla.org/en-US/firefox/addon/odoo-debug/">
            <img src="https://img.shields.io/amo/rating/odoo-debug.svg?label=Rating&color=ff6611" alt="Firefox Ratings">
        </a>
    </div>
</h1>

Turn <a href="https://www.odoo.com">Odoo</a> debug mode (developer mode) on or off with one click or a keyboard shortcut.

## Installation
- Install from <a href="https://chrome.google.com/webstore/detail/odoo-debug/hmdmhilocobgohohpdpolmibjklfgkbi">Chrome Web Store</a>
- Install from <a href="https://addons.mozilla.org/en-US/firefox/addon/odoo-debug/">Firefox Add-ons</a>

## How to use
#### With the mouse
- Click the icon to turn debug mode on. Click again to turn it off.
- Double-click the icon for debug mode with assets.

*Tip: pin the icon to your toolbar so you can double-click it.*

#### With the keyboard
- Press `Ctrl` + `.` to turn debug mode on. Press it again to turn it off.
- Quickly press `Ctrl` + `.` twice for debug mode with assets.

*On Mac, use `⌘` instead of `Ctrl`. In Chrome on Mac, set the shortcut once at `chrome://extensions/shortcuts`.*

## Development
```
src/      Extension code, the only folder that is shipped
assets/   Images for this README and the store listings
build.sh  Creates the Chrome and Firefox packages in dist/
```

Run `./build.sh`, then load the extension:
- **Chrome:** open `chrome://extensions`, turn on *Developer mode*, click *Load unpacked* and select `dist/chrome`.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click *Load Temporary Add-on* and select `dist/firefox/manifest.json`.

## Contributors
<a href="https://github.com/Droggol/OdooDebug/graphs/contributors">
    <img src="https://contributors-img.firebaseapp.com/image?repo=Droggol/OdooDebug"/>
</a>

## License
Code licensed under [GNU General Public License v3.0](LICENSE).

Emoji art supplied by <a href="http://emojione.com">EmojiOne</a>

<a href="https://www.droggol.com">
    <img src="assets/logo.svg" width="128" alt="Droggol"/>
</a>

## Other Tools
- [Odoo Utility](https://github.com/Droggol/odoo-utility) Browser Extension
- [Odoo Snippets](https://github.com/Droggol/VscOdooSnippets) for Visual Studio Code
