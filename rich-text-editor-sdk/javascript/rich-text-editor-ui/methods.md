---
layout: post
title: Methods in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to control the JavaScript Modern Rich Text Editor from code with the commands API, feature APIs, content methods, focus and selection methods.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Methods in JavaScript Modern Rich Text Editor

This page lists the methods you can call on the editor instance. In the samples, `editor` is a `RichTextEditorUI` instance created as shown in [Basic setup](./editor-configuration/basic-setup).

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Run editor commands with commands()

[`commands()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commands) returns a command builder. Choose a command, set its options and call `apply()`. `apply()` returns a promise that resolves with the result of the command and never rejects.

```javascript
editor.commands().bold().apply();
editor.commands().fontColor().color('#1D4ED8').apply();
editor.commands().link().url('https://www.syncfusion.com').text('Syncfusion').apply();
editor.commands().table().insertTable({ rows: 2, columns: 3 }).apply();

editor.commands().heading2().apply().then(function (result) {
    console.log(result.status, result.documentChanged);
});
```

| Area | Commands |
| --- | --- |
| Text styles | `bold`, `italic`, `underline`, `strikethrough`, `subscript`, `superscript`, `inlineCode`, `uppercase`, `lowercase` |
| Fonts and colors | `fontName().family()`, `fontSize().size()`, `fontColor().color()`, `backgroundColor().color()`, `lineHeight().lineHeight()` |
| Blocks | `paragraph`, `heading1`–`heading4`, `blockQuote`, `codeBlock().language()`, `callout().callout()`, `collapsible().triggerType().level()`, `horizontalRule`, `setTextAlign().align()`, `indent`, `outdent` |
| Lists | `numberedList`, `bulletList`, `setListStyle().listType()`, `toggleTaskList` |
| Insert | `link()`, `image()`, `video()`, `audio()`, `table()`, `insertContent().content()` |
| Formatting tools | `clearFormat`, `copyFormat`, `pasteFormat`, `stopFormatPainter`, `clearCopiedFormat` |
| History | `undo`, `redo` |

The `result` has `command`, `status` (`success`, `noop`, `cancelled`, `aborted` or `failed`), `documentChanged` and, for some failures, `reason`.

## Use feature APIs with editor.ui

Features that are not single commands have their own API on `editor.ui`. Each is `undefined` when its extension is not loaded.

| API | Methods |
| --- | --- |
| `editor.ui.fullScreen` | `enter()`, `exit()`, `toggle()` |
| `editor.ui.sourceCode` | `show()`, `hide()`, `toggle()` |
| `editor.ui.importExport` | `exportPdf()`, `exportWord()`, `exportHtml()`, `exportMarkdown()` |
| `editor.ui.counter` | `getCharacterCount()`, `getWordCount()` |
| `editor.ui.print()` | Prints the content |
| `editor.ui.comment` | See [Comments](./collaboration/comments) |
| `editor.ui.trackChanges` | See [Track changes](./collaboration/track-changes) |
| `editor.ui.versionHistory` | See [Version history](./collaboration/version-history) |

## Get and set content

| Method | Description |
| --- | --- |
| [`getDocument()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#getdocument) | Returns the content as an `EditorDocument` object |
| [`getHtml()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#gethtml) | Returns the content as HTML |
| [`getText()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#gettext) | Returns the plain text |
| [`getMarkdown()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#getmarkdown) | Returns the content as Markdown. Requires `markdownExtension` |
| [`save()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#save) | Writes the current content to `value` without raising `change` |
| `reset()` | Restores the initial value |

See [Editor value](./editor-value).

## Manage focus and selection

Use these methods to move focus into or out of the editor and to select content from code.

| Method | Description |
| --- | --- |
| [`focusIn()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#focusin) | Moves focus into the editor and raises [`focus`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#focus) |
| [`focusOut()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#focusout) | Removes focus from the editor, raises any pending `change` and raises [`blur`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#blur) |
| [`selectRange(range)`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#selectrange) | Selects a DOM `Range` in the editor |

```javascript
var paragraph = editor.element.querySelector('p');
if (paragraph) {
    var range = document.createRange();
    range.selectNodeContents(paragraph);
    editor.selectRange(range);
}
```

## Other methods

| Method | Description |
| --- | --- |
| [`updateToolbarItems(updates)`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#updatetoolbaritems) | Adds, removes, shows, hides, enables or disables toolbar items. See [Toolbar](./toolbar/toolbar) |
| [`closeDialog(type)`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#closedialog) | Closes an insert dialog. See [Dialogs](./dialogs) |
| [`executeAIPrompt(prompt, context?)`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#executeaiprompt) | Sends a prompt to AI Assist. See [AI Assist](./ai-assist) |
| `destroy()` | Removes the editor and frees its resources |

The editor also has the common Syncfusion component methods, such as [`appendTo()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#appendto), [`dataBind()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#databind) and [`refresh()`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#refresh).

## See also

* [Events](./events)
* [Editor value](./editor-value)
