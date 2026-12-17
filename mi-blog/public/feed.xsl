<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/">
<html lang="es">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex"/>
<title><xsl:value-of select="/rss/channel/title"/> · RSS</title>
<style>
  body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;margin:0;background:#12111f;color:#f3f1ff;line-height:1.55}
  main{max-width:760px;margin:0 auto;padding:32px 16px 64px}
  h1{margin:0 0 8px;font-size:2rem}
  .caja{background:#1d1a35;border:2px solid #7c62ff;border-radius:14px;padding:16px;margin:20px 0}
  code{background:#0c0b17;border-radius:6px;padding:2px 8px;word-break:break-all}
  a{color:#c8f031}
  ol{list-style:none;padding:0;display:grid;gap:12px}
  li{background:#1d1a35;border:1px solid #3a3470;border-radius:12px;padding:14px}
  li a.t{font-weight:700;font-size:1.1rem;text-decoration:none}
  small{color:#b7b2dd}
</style>
</head>
<body>
<main>
  <h1><xsl:value-of select="/rss/channel/title"/></h1>
  <p><xsl:value-of select="/rss/channel/description"/></p>
  <div class="caja">
    <strong>Esto es un feed RSS.</strong> Sirve para recibir los artículos nuevos en tu lector de noticias (Feedly, Inoreader, NetNewsWire…).
    Copia esta dirección y pégala en tu lector:
    <p><code><xsl:value-of select="/rss/channel/atom:link/@href"/></code></p>
    <p>¿No usas lectores? Mejor <a href="/newsletter">recibe un correo a la semana</a> o <a href="/blog">lee el blog</a>.</p>
  </div>
  <h2>Últimos artículos</h2>
  <ol>
    <xsl:for-each select="/rss/channel/item">
      <li>
        <a class="t"><xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute><xsl:value-of select="title"/></a><br/>
        <small><xsl:value-of select="substring(pubDate, 6, 11)"/></small><br/>
        <xsl:value-of select="description"/>
      </li>
    </xsl:for-each>
  </ol>
</main>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
