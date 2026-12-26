# TRI: Captain Rohit

A side-scrolling sci-fi action game. Captain Rohit leads Team-Index against the Termins across 10 lands and 50 missions. Characters and scenery are drawn in 3D with Three.js and played side-on.

## Run
- **Computer:** run `python3 -m http.server` in this folder and open http://localhost:8000.
- **Phone (installable web app):** upload the folder to an HTTPS host, open it in Chrome and tap **Install app**. It works offline after the first load.
- **APK:** use the separate Android Capacitor ZIP.

## Controls
| Action | Touch | Keyboard |
|---|---|---|
|Move / sprint|Drag stick / drag far|A, D / Shift|
|Jump, double jump, hover|Jump (hold to hover) or stick up|W|
|Crouch and guard, slide|Stick down, while sprinting to slide|S|
|Dash|Dash|Space|
|Blast / Fire|Blast / Fire|J / L|
|Core beam / missiles|Beam / Swarm|K / E|
|Source power (full gauge)|Source|F|
|Swap weapon / reload|Swap / automatic|Q / R|

In battleship missions the stick (or W, A, S, D) flies the ship.

## Missions
Each land has five missions: clear, destroy cores, survive, battleship and boss. They unlock one at a time.

|Land|Missions|Boss|
|---|---|---|
|1. Ruined Metropolis|Nightfall, Broken Avenue, Last Siren, Skyline Hunt|Warden Kraken|
|2. Iron District|Rust Gate, Assembly Line, Furnace Watch, Smoke Run|Forge Tyrant|
|3. Toxic Harbour|Black Tide, Drowned Docks, Acid Surge, Storm Flight|Abyss Octon|
|4. Sky Bridges|High Road, Relay Towers, Swarm Line, Jet Stream|Cloud Reaper|
|5. Ghost Labs|Silent Ward, Gene Vats, Lockdown, Vent Escape|Doctor Hydra|
|6. Ash Wastes|Fallout, Silo Field, Deadline, Ash Wings|Colossus Rex|
|7. Frozen Array|Whiteout, Dish Break, Cold Siege, Aurora Run|The Frost Mind|
|8. Titan Forge|Molten Path, Anvil Cores, Hammerfall, Ember Sky|Titan Prime|
|9. Orbital Ring|Ascent, Array Strike, Hull Breach, Star Fleet|Void Leviathan|
|10. Dark Core|Threshold, Memory Vaults, Final Stand, Event Horizon|The Command Core|

## Suits
|Suit|Damage taken|Attack|Speed|Source power|
|---|---|---|---|---|
|Index Prime|100%|100%|100%|nova|
|Crimson Warden|100%|130%|100%|storm|
|Aurum Guard|65%|100%|90%|shield|
|Frost Runner|100%|100%|130%|freeze|
|Night Phantom|85%|115%|115%|nova|
|Verdant Medic|90%|100%|100%|heal|
|Solar Ace|90%|120%|120%|storm|
|Source Sovereign|60%|140%|120%|storm|

## Weapons
|Weapon|Damage per shot|Fuel|Shots per second|Blast|Pierces|
|---|---|---|---|---|---|
|Pulse Rifle|14|30|8.3|-|no|
|Scatter Cannon|91|8|2.0|-|no|
|Rail Lance|120|5|1.3|-|yes|
|Plasma Launcher|75|4|1.1|180|no|
|Twin Vipers|18|50|14.3|-|no|
|Ion Storm|7|80|20.0|-|no|
|Nova Mortar|130|3|0.8|320|no|
|Cryo Beamer|11|60|11.1|-|yes|
|Void Splitter|90|12|2.9|-|yes|
|Source Annihilator|270|6|1.7|140|yes|

## Battleships
|Ship|Speed|Gun ports|
|---|---|---|
|Index Falcon|100%|1|
|Twin Talon|125%|2|
|Dreadnought|75%|3|
|Halo Saucer|110%|2|

## Settings
Solo or squad, atmosphere, difficulty, graphics, vibration, voice, music and effects volume, and **Save campaign progress** (off by default). Typing `ROHIT` under **Access key** makes the Captain unable to die.

## Code layout
|Path|Contents|
|---|---|
|index.html|Page and script order|
|js/data|Settings, missions, weapons, suits|
|js/game|State, combat, movement, battleship flight|
|js/models|Characters, monsters, gear|
|js/render|Scene, lands, battlefield, drawing|
|js/ui|Menus, HUD, story scenes, Hangar, touch controls|
|js/audio|Synthesised music, effects, voice|
|assets, vendor|Models, picture, fonts, Three.js|
|sw.js, manifest.webmanifest|Offline and install support|

When you change a file, raise the cache name in `sw.js` (now `tri-v3`) so installed copies update.

Story notes: `STORY-TEAM-INDEX.md` and `TERMINOLOGY-INDEX.md`.

## Fixed in this version
- Load error from the picture script being included twice.
- Squad mate standing on top of the Captain.
- Camera starting off-centre after a previous mission.
- Menu showing through the title screen.
- Installed web app never receiving updates.
- Fonts missing when offline (now bundled).
- Removed unused duplicate script files.

## Known limits
- Android build and real-phone play are untested.
- Voice narration depends on the device and may be silent inside the APK.
- Character base models come from the three.js examples (Mixamo); check their terms before a commercial release.
- Your picture is inside the game files, so share them only with people you trust.
