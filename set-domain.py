#!/usr/bin/env python3
"""Run once after you know your live address:  python3 set-domain.py https://your-site.vercel.app"""
import sys,re,pathlib
if len(sys.argv)!=2 or not sys.argv[1].startswith("https://"): sys.exit(__doc__)
u=sys.argv[1].rstrip("/")+"/"
p=pathlib.Path("index.html"); h=p.read_text(encoding="utf-8")
tags=f'<!-- domain -->\n<link rel="canonical" href="{u}">\n<meta property="og:url" content="{u}">\n<meta property="og:image" content="{u}assets/img/og-image.jpg">\n<meta name="twitter:image" content="{u}assets/img/og-image.jpg">\n<!-- /domain -->'
h,n=re.subn(r'<!-- domain tags: run set-domain.py -->|<!-- domain -->.*?<!-- /domain -->',lambda m:tags,h,flags=re.S)
if not n: sys.exit("Marker not found in index.html")
h=re.sub(r'"@id":"[^"#]*#(person|website)"',lambda m:f'"@id":"{u}#{m[1]}"',h)
h=re.sub(r'("name":"Maira Developer",)("url":"[^"]*",)?',lambda m:m[1]+f'"url":"{u}",',h)
p.write_text(h,encoding="utf-8")
pathlib.Path("sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>{u}</loc></url>\n</urlset>\n',encoding="utf-8")
pathlib.Path("robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {u}sitemap.xml\n",encoding="utf-8")
print("Done. Commit and push the changes.")
