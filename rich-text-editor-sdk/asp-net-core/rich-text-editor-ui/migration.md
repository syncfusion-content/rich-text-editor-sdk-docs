---
layout: post
title: Migrate from Rich Text Editor to ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to migrate from the Essential JS 2 Rich Text Editor to the ASP.NET Core Modern Rich Text Editor, including package, module, property, toolbar and event changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Migrate from Rich Text Editor to ASP.NET Core Modern Rich Text Editor

This page lists the changes you make when you move from the Essential<sup style="font-size:70%">&reg;</sup> JS 2 Rich Text Editor (`Syncfusion.AspNetCore.RichTextEditor`) to the Modern Rich Text Editor (`Syncfusion.AspNetCore.RichTextEditorUI`).

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Package and component name

The Modern Rich Text Editor is published in its own package, and its component has a new name. Update the package and the Tag Helper in your views.

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `Syncfusion.AspNetCore.RichTextEditor` | `Syncfusion.AspNetCore.RichTextEditorUI` |
| `<ejs-richtexteditor>` | `<ejs-richtexteditorui>` |

```cshtml
@* Before *@
<ejs-richtexteditor id="editor"></ejs-richtexteditor>

@* After *@
<ejs-richtexteditorui id="editor"></ejs-richtexteditorui>
```

## Module injection is replaced by extensions

The Rich Text Editor injects its feature modules for you. The Modern Rich Text Editor loads features with the `Extensions` property instead. With no `Extensions`, the editor loads the basic preset; use `EditorExtension.Standard` for the full feature set. See [Extensions](./extensions).

```cshtml
@* Before *@
<ejs-richtexteditor id="editor"></ejs-richtexteditor>

@* After *@
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor" extensions="@(new EditorExtension[] { EditorExtension.Standard })"></ejs-richtexteditorui>
```

## Content loading

Content is set with the `Value` property in the format named by `ValueFormat`: `'json'` (default), `'html'` or `'markdown'`. Content placed inside the host element is not loaded. See [Editor value](./editor-value).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/migration-content-loading/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/migration-content-loading/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Toolbar item name changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `StrikeThrough` | `Strikethrough` |
| `SuperScript` | `Superscript` |
| `SubScript` | `Subscript` |
| `CreateLink` | `Link` |
| `CreateTable` | `Table` |
| `Blockquote` | `Quote` |
| `Alignments` | `Alignment` |
| `OrderedList` | `NumberedList` |
| `UnorderedList` | `BulletList` |

## Table quick toolbar item changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `TableRows` | `Row` |
| `TableColumns` | `Column` |
| `TableHeader` | Header Row and Header Column switches in the `Row` and `Column` dropdowns |
| `BackgroundColor` | `CellBackgroundColor` |
| `Alignments` | `Align` |
| `TableCellVerticalAlign` | `VerticalAlign` |
| `TableRemove` | `Remove` |
| `TableEditProperties` | `TableProperties` |
| `TableCellProperties` | `CellProperties` |

## Property changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `insertImageSettings` | `ImageSettings` |
| `insertImageSettings.saveUrl` | `ImageSettings.UploadUrl` |
| `insertImageSettings.path` | `ImageSettings.ImageUrl` |
| `slashMenuSettings` | `SlashCommandSettings` |
| `enableTabKey` | `InteractionSettings.EnableTabKeyIndent` |
| `showCharCount`, `maxLength` | `EditorExtension.Counter` with `CounterSettings` |
| `importWord`, `exportWord`, `exportPdf` | `EditorExtension.ImportExport` with `ImportExportSettings` |
| `quickToolbarSettings.showOnRightClick` | Not available |

## Event changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `actionBegin` | `BeforeCommandExecute` |
| `actionComplete` | `CommandExecuted` |
| `change` | `Change`, raised after `SaveInterval` or on blur, with `value`, `action` and `affectedNodes` |

See [Events](./events).

## Running commands from code

Use `commands()` instead of `executeCommand()`:

```javascript
// Before
var oldEditor = document.getElementById('editor').ej2_instances[0];
oldEditor.executeCommand('bold');

// After
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().bold().apply();
```

## Features that work differently

* Each formatting tool, media type and tool is an extension. Add its extension and its toolbar item.
* Content is stored as a structured document, so HTML that the loaded extensions don't support is not kept.
* Iframe mode, inline (toolbar-less) editing mode, the Markdown editor mode and the File Manager are not part of the Modern Rich Text Editor. Use `valueFormat="Markdown"` to work with Markdown content.

## See also

* [Extensions](./extensions)
* [Editor value](./editor-value)
* [Toolbar](./toolbar/toolbar)
