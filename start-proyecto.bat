@echo off
cd /d "%~dp0backend"
if not exist node_modules (
  echo Instalando dependencias...
  npm install
)
echo Iniciando servidor backend...
start cmd /k "node servidor.js"
echo Abre el archivo frontend\inicio.html o frontend\formulario.html en tu navegador.
