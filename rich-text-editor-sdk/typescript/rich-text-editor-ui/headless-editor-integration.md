---
layout: post
title: Headless Editor in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how the TypeScript Modern Rich Text Editor is built on the Syncfusion Headless Editor and when to use the Headless Editor directly.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Headless Editor Integration in TypeScript Modern Rich Text Editor

The Modern Rich Text Editor is built in two layers:

* The **Headless Editor** (`@syncfusion/ej2-headless-editor`) is the editing engine. It has no UI of its own.
* The **Modern Rich Text Editor** (`@syncfusion/ej2-richtexteditor-ui`) adds the user interface: toolbar, quick toolbars, slash commands, dialogs, sidebar panels, themes and localization.

The Headless Editor is installed with the Modern Rich Text Editor, and the types you need are exported from `@syncfusion/ej2-richtexteditor-ui`, so you don't import it yourself for common tasks.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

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

Several editor properties are passed to the Headless Editor when it is created, such as [`interactionSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/interactionsettings), [`undoRedoSteps`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#undoredosteps) and [`undoRedoTimer`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#undoredotimer), and the collaboration, comment, track changes and version history settings. Commands you run with [`commands()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commands) and from the UI go through the Headless Editor and raise [`beforeCommandExecute`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforecommandexecute) and [`commandExecuted`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commandexecuted).

## Use Headless Editor extensions in the Modern Rich Text Editor

You can list a Headless Editor extension definition in [`extensions`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#extensions) next to the built-in extensions. The editor passes it to the Headless Editor unchanged. For extensions you write yourself, prefer `editorDefineExtension()`, which checks the fields; see [Custom extensions](./custom-extensions).

## Choose between the Modern Rich Text Editor and the Headless Editor

| Use | When you want |
| --- | --- |
| Modern Rich Text Editor | A ready-made editor with toolbar, dialogs, themes and accessibility |
| Headless Editor | To build your own editing UI from scratch, with full control over the markup and styles |

## See also

* [Extensions](./extensions)
* [Custom extensions](./custom-extensions)
* [Editor value](./editor-value)
