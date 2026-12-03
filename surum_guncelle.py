"""Yayın öncesi çalıştırın: python3 surum_guncelle.py
Önbellekteki dosyaların içeriğinden bir özet üretip sw.js içindeki VERSION'ı günceller;
böylece sürüm numarasını elle artırmayı unutmanız sorun olmaz."""
import hashlib, pathlib, re
d = pathlib.Path(__file__).parent
sw = (d / 'sw.js').read_text(encoding='utf-8')
h = hashlib.sha1()
for f in sorted(re.findall(r"'\./([^']+)'", sw)):
    h.update((d / f).read_bytes())
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{h.hexdigest()[:8]}';", sw)
(d / 'sw.js').write_text(sw, encoding='utf-8')
print('Yeni sürüm:', h.hexdigest()[:8])
