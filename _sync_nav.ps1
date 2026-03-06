$ErrorActionPreference = 'Stop'
Set-Location "C:\Users\Usuario\OneDrive\Documentos\Escritorio\LadingPageP"

$files = Get-ChildItem -Filter *.html -File

$nav = @"
<nav class="global-nav">
  <div class="global-nav-inner">
    <a href="index.html" class="global-nav-logo"><span>LP</span> Guia Landing Pages</a>
    <ul class="global-nav-links">
      <li class="global-nav-item-dropdown">
        <a href="index.html#inicio" class="global-nav-trigger">Inicio</a>
        <ul class="global-nav-submenu">
          <li><a href="index.html#fases">Fases</a></li>
          <li><a href="index.html#temario">Temario</a></li>
          <li><a href="index.html#seo">SEO</a></li>
          <li><a href="index.html#precios">Precios</a></li>
          <li><a href="index.html#herramientas">Herramientas</a></li>
          <li><a href="index.html#metricas">Metricas</a></li>
          <li><a href="index.html#errores">Errores</a></li>
        </ul>
      </li>
      <li><a href="fase-01-briefing-estrategia.html" class="is-pill">Fase 01</a></li>
      <li><a href="fase-02-investigacion-seo-keywords.html" class="is-pill">Fase 02</a></li>
      <li><a href="fase-03-copywriting-contenido.html" class="is-pill">Fase 03</a></li>
      <li><a href="fase-04-wireframe-arquitectura-visual.html" class="is-pill">Fase 04</a></li>
      <li><a href="fase-05-diseno-ui-alta-fidelidad.html" class="is-pill">Fase 05</a></li>
      <li><a href="fase-06-desarrollo-frontend.html" class="is-pill">Fase 06</a></li>
      <li><a href="stack-ultimate.html" class="is-pill">Stack Ultimate</a></li>
    </ul>
  </div>
</nav>
"@

$changed = @()
foreach ($f in $files) {
  $content = Get-Content -Raw $f.FullName
  $new = $content

  $new = [regex]::Replace($new, '<nav class="global-nav">[\s\S]*?</nav>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $nav })
  $new = [regex]::Replace($new, '<nav class="nav">[\s\S]*?</nav>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $nav })

  if ($f.Name -eq 'index.html' -and $new -notmatch 'href="nav-unified.css"') {
    $new = $new -replace '(<link href="https://fonts.googleapis.com/css2\?family=Bebas\+Neue&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains\+Mono:wght@400;500;600&display=swap" rel="stylesheet">)', '$1`r`n<link rel="stylesheet" href="nav-unified.css">'
  }

  if ($new -ne $content) {
    Set-Content -Path $f.FullName -Value $new -NoNewline
    $changed += $f.Name
  }
}

"Changed files:" | Write-Output
$changed | Write-Output
