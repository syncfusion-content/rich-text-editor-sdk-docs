---
layout: post
title: Migrate from Rich Text Editor to Angular Modern Rich Text Editor | Syncfusion
description: Learn how to migrate from the Essential JS 2 Rich Text Editor to the Angular Modern Rich Text Editor, including package, module, property, toolbar and event changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Migrate from Rich Text Editor to Angular Modern Rich Text Editor

This page lists the changes you make when you move from the Essential<sup style="font-size:70%">&reg;</sup> JS 2 Rich Text Editor (`@syncfusion/ej2-angular-richtexteditor`) to the Modern Rich Text Editor (`@syncfusion/ej2-angular-richtexteditor-ui`).

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Package and component name

The Modern Rich Text Editor is published in its own package, and its component has a new name. Update the package and the imports in your code.

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `@syncfusion/ej2-angular-richtexteditor` | `@syncfusion/ej2-angular-richtexteditor-ui` |
| `RichTextEditorModule`, `<ejs-richtexteditor>` | `RichTextEditorUIModule`, `<ejs-richtexteditor-ui>` |

```typescript
// Before
import { RichTextEditorModule } from '@syncfusion/ej2-angular-richtexteditor';

// After
import { RichTextEditorUIModule } from '@syncfusion/ej2-angular-richtexteditor-ui';
```

## Module injection is replaced by extensions

The Modern Rich Text Editor does not use feature services in `providers`. Features are loaded with the `extensions` property instead. With no `extensions`, the editor loads the basic preset; use `standardExtension` for the full feature set. See [Extensions](./extensions).

```typescript
// Before
import { RichTextEditorModule, ToolbarService, LinkService, ImageService, HtmlEditorService, QuickToolbarService, TableService } from '@syncfusion/ej2-angular-richtexteditor';
@Component({
    imports: [RichTextEditorModule],
    providers: [ToolbarService, LinkService, ImageService, HtmlEditorService, QuickToolbarService, TableService],
    template: `<ejs-richtexteditor></ejs-richtexteditor>`
})

// After
import { RichTextEditorUIModule, standardExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
@Component({
    imports: [RichTextEditorUIModule],
    template: `<ejs-richtexteditor-ui [extensions]='extensions'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions = [standardExtension];
}
```

## Content loading

Content is set with the `value` property in the format named by `valueFormat`: `'json'` (default), `'html'` or `'markdown'`. Content placed inside the component is not loaded. See [Editor value](./editor-value).

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/migration-content-loading/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/migration-content-loading/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/migration-content-loading" %}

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
| `insertImageSettings` | `imageSettings` |
| `insertImageSettings.saveUrl` | `imageSettings.uploadUrl` |
| `insertImageSettings.path` | `imageSettings.imageUrl` |
| `slashMenuSettings` | `slashCommandSettings` |
| `enableTabKey` | `interactionSettings.enableTabKeyIndent` |
| `showCharCount`, `maxLength` | `counterExtension` with `counterSettings` |
| `importWord`, `exportWord`, `exportPdf` | `importExportExtension` with `importExportSettings` |
| `quickToolbarSettings.showOnRightClick` | Not available |

## Event changes

| Rich Text Editor | Modern Rich Text Editor |
| --- | --- |
| `actionBegin` | `beforeCommandExecute` |
| `actionComplete` | `commandExecuted` |
| `change` | `change`, raised after `saveInterval` or on blur, with `value`, `action` and `affectedNodes` |

See [Events](./events).

## Running commands from code

Use `commands()` instead of `executeCommand()`:

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
// Before
oldEditor.executeCommand('bold');

// After
editor.commands().bold().apply();
```

## Features that work differently

* Each formatting tool, media type and tool is an extension. Add its extension and its toolbar item.
* Content is stored as a structured document, so HTML that the loaded extensions don't support is not kept.
* Iframe mode, inline (toolbar-less) editing mode, the Markdown editor mode and the File Manager are not part of the Modern Rich Text Editor. Use `valueFormat: 'markdown'` to work with Markdown content.

## See also

* [Extensions](./extensions)
* [Editor value](./editor-value)
* [Toolbar](./toolbar/toolbar)
