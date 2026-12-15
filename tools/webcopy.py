"""www/index.html -> the copy published as the Claude artifact (release checklist step 9).
Drops the PWA / Android-only tags (manifest, theme and app-capable metas, icons, native-tts.js, the service worker)
and swaps the local fonts for Google Fonts. Usage: python3 tools/webcopy.py www/index.html /home/claude/artifact/index.html"""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding="utf8").read()
drop = ['<link rel="manifest" href="manifest.webmanifest">\n', '<meta name="theme-color" content="#5B3FD9">\n',
        '<meta name="mobile-web-app-capable" content="yes">\n', '<meta name="apple-mobile-web-app-capable" content="yes">\n',
        '<meta name="apple-mobile-web-app-title" content="PolyMaster">\n', '<link rel="icon" type="image/png" href="icons/icon-192.png">\n',
        '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n', '<script src="native-tts.js"></script>\n',
        '<script>\nif("serviceWorker" in navigator && location.protocol === "https:" && !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()))\n  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));\n</script>\n']
for d in drop:
    assert s.count(d) == 1, d[:60]; s = s.replace(d, "")
fonts = '<link rel="stylesheet" href="fonts/fonts.css">'
assert s.count(fonts) == 1
s = s.replace(fonts, '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:wght@500;700;800&display=swap">')
open(dst, "w", encoding="utf8").write(s); print(dst, len(s.encode("utf8")), "bytes")
