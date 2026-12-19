import pathlib
p=pathlib.Path("data/tracks.js")
s=p.read_text(encoding="utf-8")

# Check current state
idx = s.index("node-version:")
context = s[idx:idx+100]
print(repr(context))
