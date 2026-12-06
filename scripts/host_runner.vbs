' ========================================================
' Aapla Kayda AI System - 100% Silent Background Host Runner
' Launches host_watchdog.js via node.exe with ZERO console popup
' ========================================================
Dim objShell, fso, scriptDir, projectDir, watchdogPath, nodeExe
Set objShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
projectDir = fso.GetParentFolderName(scriptDir)
watchdogPath = fso.BuildPath(scriptDir, "host_watchdog.js")

If fso.FileExists("C:\Program Files\nodejs\node.exe") Then
  nodeExe = """C:\Program Files\nodejs\node.exe"""
Else
  nodeExe = "node.exe"
End If

objShell.CurrentDirectory = projectDir
objShell.Run nodeExe & " """ & watchdogPath & """", 0, False

Set objShell = Nothing
Set fso = Nothing
