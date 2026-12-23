---
layout: post
title: Headless Editor in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how the ASP.NET Core Modern Rich Text Editor is built on the Syncfusion Headless Editor and when to use the Headless Editor directly.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Headless Editor Integration in ASP.NET Core Modern Rich Text Editor

The Modern Rich Text Editor is built in two layers:

* The **Headless Editor** (`@syncfusion/ej2-headless-editor`) is the editing engine. It has no UI of its own.
* The **Modern Rich Text Editor** (`@syncfusion/ej2-richtexteditor-ui`) adds the user interface: toolbar, quick toolbars, slash commands, dialogs, sidebar panels, themes and localization.

The Headless Editor is installed with the Modern Rich Text Editor, so you don't add it yourself.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## What the Headless Editor provides

| Area | Provided by the Headless Editor |
| --- | --- |
| Document | The document model, the schema of nodes and marks, and conversion to and from JSON, HTML and Markdown |
| Editing | Commands, input rules (Markdown-style auto-format), keyboard handling, undo and redo |
| Clipboard | The paste pipeline that paste cleanup plugs into |
| Search | The search, highlight and replace engine behind find and replace |
| Collaboration | Yjs integration, comment storage, tracked changes and version history storage |

The Modern Rich Text Editor turns these into features: each built-in extension pairs a Headless Editor extension with its toolbar items, dialogs and settings.

## How settings reach the Headless Editor

Several editor properties are passed to the Headless Editor when it is created, such as [InteractionSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettingsBuilder.html), [UndoRedoSteps](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoSteps) and [UndoRedoTimer](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoTimer), and the collaboration, comment, track changes and version history settings. Commands you run with `commands()` and from the UI go through the Headless Editor and raise `BeforeCommandExecute` and `CommandExecuted`.

## Choose between the Modern Rich Text Editor and the Headless Editor

| Use | When you want |
| --- | --- |
| Modern Rich Text Editor | A ready-made editor with toolbar, dialogs, themes and accessibility |
| Headless Editor | To build your own editing UI from scratch, with full control over the markup and styles |

## See also

* [Extensions](./extensions)
* [Editor value](./editor-value)
