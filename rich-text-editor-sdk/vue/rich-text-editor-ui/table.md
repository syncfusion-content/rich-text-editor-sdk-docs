---
layout: post
title: Tables in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to insert tables, add and delete rows and columns, merge cells, set cell properties and apply table styles in the Vue Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Tables in Vue Modern Rich Text Editor

Load `tableExtension`, which is also part of `standardExtension`, and add the `Table` toolbar item to let users insert and edit tables.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Insert a table

Clicking **Table** opens a grid. The user points to the number of columns and rows and clicks to insert the table. Users can also press Ctrl + Shift + E (Cmd + Shift + E on macOS), or choose **Table** in the slash command popup, to open the Insert Table dialog and type the number of rows and columns.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-insert-table/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-insert-table/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-insert-table" %}

To insert a table from code:

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().insertTable({ rows: 3, columns: 4, withHeaderRow: true }).apply();
```

## Edit tables with the table quick toolbar

When the cursor is in a table, the table quick toolbar appears. Its default items are `Row`, `Column`, `CellBackgroundColor`, `Align`, `VerticalAlign`, `Styles` and `Remove`. You can add `MergeCells`, `CellProperties` and `TableProperties`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-edit-tables-table-quick-toolbar/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-edit-tables-table-quick-toolbar/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-edit-tables-table-quick-toolbar" %}

## Insert and delete rows and columns

The `Row` dropdown inserts a row above or below the current row or deletes it. The `Column` dropdown inserts a column to the left or right or deletes it.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().insertRowAfter().apply();
editor.commands().table().insertColumnRight().apply();
editor.commands().table().deleteRow().apply();
```

## Turn the header row and header column on or off

The **Header Row** switch in the `Row` dropdown and the **Header Column** switch in the `Column` dropdown turn the first row or first column into header cells.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().toggleHeaderRow().apply();
editor.commands().table().toggleHeaderColumn().apply();
```

## Show or hide table row numbers

Row numbers display the row position alongside each table row without modifying the table content. Use the **Row Numbers** switch in the `Row` dropdown of the table quick toolbar to show or hide row numbers.

Set `tableSettings.showRowNumbers` to `true` to display row numbers in newly inserted tables. Row numbers are disabled by default.

```javascript
// In the component's data
data() {
    return {
        tableSettings: { showRowNumbers: true }
    };
}
```

```html
<ejs-richtexteditorui :tableSettings="tableSettings"></ejs-richtexteditorui>
```

Changing `tableSettings.showRowNumbers` at runtime applies to tables inserted after the change.

## Freeze table header rows

Freeze Row keeps table header rows visible while scrolling through long tables in the editor.

Configure `tableSettings.freezeRowMode` to control freeze-row behavior. The default value is `pushOff`.

* **pushOff** keeps designated header rows visible during scrolling. The next header row pushes the previous header away, and the frozen header moves out of view when the table ends.
* **none** disables freeze-row behavior.

```javascript
// In the component's data
data() {
    return {
        tableSettings: { freezeRowMode: 'pushOff' }
    };
}
```

```html
<ejs-richtexteditorui height="400px" :tableSettings="tableSettings"></ejs-richtexteditorui>
```

> Freeze Row works when the editor has a fixed height and an internally scrollable content area. It does not activate when the editor expands with its content, such as with `height: 'auto'` or `height: '100%'` in an unconstrained layout. The `freezeRowMode` setting is applied during editor initialization.

## Merge and split table cells

The `MergeCells` item merges the selected cells. Its dropdown also merges the current cell with the cell above, to the right, below or to the left, and splits a merged cell horizontally or vertically. An option is disabled when the cells can't be merged or split.

## Set table properties

The `TableProperties` item opens a dialog for the whole table: width, background color, cell padding, cell spacing, and border width, style and color. The changes apply as one undo step.

## Set table cell properties

The `CellProperties` item opens a dialog for the selected cells. Only the fields you change are applied.

## Set the cell background color

`CellBackgroundColor` sets the background color of the selected cells.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().cellBackground('#E0F2FE').apply();
```

## Align table cell content

`Align` aligns the content of the selected cells horizontally, and `VerticalAlign` aligns it to the top, middle or bottom.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().verticalAlign('middle').apply();
```

## Apply table styles

The `Styles` dropdown applies a style to the whole table:

* **Dashed Borders** draws dashed cell borders.
* **Alternate Rows** shades every other row.

A style stays on the table when rows or columns are added.

## Resize table columns

Users can drag column borders to resize columns. Set `tableSettings.resize` to `false` to turn this off.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-resize-table-columns/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-resize-table-columns/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/table-resize-table-columns" %}

## Delete a table

Click `Remove` in the table quick toolbar, or call:

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().table().remove().apply();
```

## See also

* [Quick toolbar](./quick-toolbar)
* [Slash commands](./slash-command)
* [Keyboard shortcuts](./keyboard-shortcuts)
