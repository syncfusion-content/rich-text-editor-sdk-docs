---
layout: post
title: Migrate to ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to migrate from the Essential JS 2 Rich Text Editor to the ASP.NET MVC Modern Rich Text Editor, with package, property and event changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Migrate from Rich Text Editor to ASP.NET MVC Modern Rich Text Editor

This page lists the changes you make when you move from the Essential<sup style="font-size:70%">&reg;</sup> JS 2 Rich Text Editor (`Syncfusion.AspNetMvc.RichTextEditor`) to the Modern Rich Text Editor (`Syncfusion.AspNetMvc.RichTextEditorUI`).

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Package and component name

The Modern Rich Text Editor is published in its own package, and its component has a new name. Update the package and the HTML helper in your views.

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `Syncfusion.AspNetMvc.RichTextEditor` | `Syncfusion.AspNetMvc.RichTextEditorUI` |
| `RichTextEditor` | `RichTextEditorUI` |

```cshtml
@* Before *@
@Html.EJS().RichTextEditor("editor").Render()

@* After *@
@Html.EJS().RichTextEditorUI("editor").Render()
```

## Module injection is replaced by extensions

The Rich Text Editor injects its feature modules for you. The Modern Rich Text Editor loads features with the [`Extensions`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Extensions) property instead. With no `Extensions`, the editor loads the basic preset; use `EditorExtension.Standard` for the full feature set. See [Extensions](./extensions).

```cshtml
@* Before *@
@Html.EJS().RichTextEditor("editor").Render()

@* After *@
@using Syncfusion.EJ2.RichTextEditorUI

@Html.EJS().RichTextEditorUI("editor").Extensions(new EditorExtension[] { EditorExtension.Standard }).Render()
```

## Content loading

Content is set with the [`Value`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Value) property in the format named by [`ValueFormat`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ValueFormat): `'json'` (default), `'html'` or `'markdown'`. Content placed inside the host element is not loaded. See [Editor value](./editor-value).

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/migration-content-loading/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/migration-content-loading/controller.cs %}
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
| `insertImageSettings` | [`ImageSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html) |
| `insertImageSettings.saveUrl` | [`ImageSettings.UploadUrl`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettings_UploadUrl) |
| `insertImageSettings.path` | [`ImageSettings.ImageUrl`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettings_ImageUrl) |
| `slashMenuSettings` | [`SlashCommandSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html) |
| `enableTabKey` | [`InteractionSettings.EnableTabKeyIndent`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIInteractionSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIInteractionSettings_EnableTabKeyIndent) |
| `showCharCount`, `maxLength` | `EditorExtension.Counter` with [`CounterSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICounterSettings.html) |
| `importWord`, `exportWord`, `exportPdf` | `EditorExtension.ImportExport` with [`ImportExportSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImportExportSettings.html) |
| `quickToolbarSettings.showOnRightClick` | Not available |

## Event changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `actionBegin` | `BeforeCommandExecute` |
| `actionComplete` | `CommandExecuted` |
| `change` | [`Change`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Change), raised after [`SaveInterval`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_SaveInterval) or on blur, with `value`, `action` and `affectedNodes` |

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
* Iframe mode, inline (toolbar-less) editing mode, the Markdown editor mode and the File Manager are not part of the Modern Rich Text Editor. Use `.ValueFormat(ValueFormat.Markdown)` to work with Markdown content.

## See also

* [Extensions](./extensions)
* [Editor value](./editor-value)
* [Toolbar](./toolbar/toolbar)
