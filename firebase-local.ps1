$env:XDG_CONFIG_HOME = (Resolve-Path ".").Path + "\.firebase-config"
New-Item -ItemType Directory -Force -Path $env:XDG_CONFIG_HOME | Out-Null
& ".\.tools\firebase\node_modules\.bin\firebase.cmd" @args
