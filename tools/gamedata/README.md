# Game-file extraction (PC client bundles)
Stage from `C:\Program Files (x86)\InfiniteMagicraid\Games\InfiniteMagicraid\assetbundles\`:
`assets-artsres-luabytes@1_assets_all.bundle` (stamp, language_*), `assets-artsres-luabytes-lockstep@1_assets_all.bundle` (hero, item, skill_derive_des), `assets-arts-prefabs-icon-crest@2_assets_all.bundle` (echo icons).

    gcc -O2 -o lz4 lz4.c
    python3 ext.py <bundle> out.json 'stamp|language_en'     # decode Lua 5.3 data tables to JSON
    python3 echotext.py                                       # needs main.json + lock.json; max-level echo text
    # tex.py: crest bundle saved as crest.bin (ufs.read) -> tex.get('stamp_<code>_s') = 104x104 icon

Echo -> hero: stamp.fit_hero. Newest echo = highest stamp id (tools/echo_ids.json).
