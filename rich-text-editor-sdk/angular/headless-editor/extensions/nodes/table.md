---
layout: post
title: Table Extension in Angular Headless Editor | Syncfusion
description: Learn how to configure the Table extension in the Angular Headless Editor, including options, cell merging, attributes, grippers, and commands.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Table in Angular Headless Editor

The `tableExtension` registers the `table`, `tableRow`, `tableCell`, and `tableHeader` block container nodes for rendering and editing tables as `<table>`, `<tr>`, `<td>`, and `<th>`.

## Register the extension

```html
<div #editor></div>
```

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, tableExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({ extensions: [tableExtension] });
    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}
```

## Node attributes

### table

| Attribute | Description | Default |
|-----------|-------------|---------|
| `width` | CSS width of the table. | `null` |
| `backgroundColor` | CSS color value for the table background. | `null` |
| `cellPadding` | Padding inside every cell. Also rendered as the legacy `cellpadding` HTML attribute. | `null` |
| `cellSpacing` | Space between cells. Also rendered as the legacy `cellspacing` HTML attribute. | `null` |
| `borderColor` | CSS color value for the table border. | `null` |
| `borderWidth` | CSS width of the table border. | `null` |
| `borderStyle` | Border style (`none`, `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, or `hidden`). | `null` |
| `headerColumns` | Zero-based indexes of the columns that are header columns (for example, `[0]`). | `null` |
| `freezeRowMode` | How header rows behave when the table scrolls (`pushOff` or `none`). | The `freezeRowMode` option |
| `showRowNumbers` | When `true`, body rows are numbered. | The `showRowNumbers` option |

### tableRow

| Attribute | Description | Default |
|-----------|-------------|---------|
| `isHeader` | When `true`, the row is a header row. | `false` |

### tableCell and tableHeader

| Attribute | Description | Default |
|-----------|-------------|---------|
| `colspan` | Number of columns the cell spans. | `1` |
| `rowspan` | Number of rows the cell spans. | `1` |
| `colwidth` | Array of column widths in pixels (for example, `[120, 200, 80]`). | `null` |
| `align` | Horizontal text alignment of the cell (`left`, `center`, `right`, or `justify`). | `null` |
| `verticalAlign` | Vertical text alignment of the cell (`top`, `middle`, or `bottom`). | `null` |
| `backgroundColor` | CSS color value for the cell background. | `null` |
| `color` | CSS color value for the cell text. | `null` |
| `borderColor` | CSS color value for the cell border. | `null` |
| `borderWidth` | CSS width of the cell border. | `null` |
| `borderStyle` | Border style (`none`, `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, or `hidden`). | `null` |
| `width` | CSS width of the cell. | `null` |
| `height` | CSS height of the cell. | `null` |
| `padding` | CSS padding of the cell. | `null` |

A cell renders as a `tableHeader` when any row or column it covers is a header row or header column.

## Configure table options

The `table` extension exposes options that control table behavior:

| Option | Description | Default |
|--------|-------------|---------|
| `resize` | When `true`, table columns can be resized by dragging the column separator handles in the header row. | `true` |
| `enableGrippers` | When `true`, hovering a table shows grippers beside the hovered row and column and at the top-left corner. Clicking a gripper selects that row, column, or the whole table. Requires a mounted view. | `true` |
| `enableQuickInsert` | When `true`, hovering a table boundary shows controls for inserting a row or column at that boundary. When `false`, the controls are not rendered. | `true` |
| `withHeaderRow` | When `true`, the first row of every table created with `insertTable` is a header row. Existing, loaded, and pasted tables are not changed. | `false` |
| `withHeaderColumn` | When `true`, the first column of every table created with `insertTable` is a header column. Existing, loaded, and pasted tables are not changed. | `false` |
| `freezeRowMode` | Default freeze behavior for all tables (`'pushOff'` or `'none'`). A table's own `freezeRowMode` attribute takes precedence. | `'none'` |
| `showRowNumbers` | Default row numbering for all tables. A table's own `showRowNumbers` attribute takes precedence. | `false` |
| `htmlAttributes` | Static HTML attributes (for example, `class`, `data-*`, or `aria-*`) applied to the rendered `<table>` element. | `{}` |
| `gripperSelect` | Callback that runs when a gripper click selects, or clears the selection of, a row, column, or table. | - |
| `gripperHover` | Callback that runs when the hovered row, column, or table changes. | - |

```html
<div #editor></div>
```

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, tableExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      extensions: [
        tableExtension.configure({
          resize: true,
          enableGrippers: true,
          enableQuickInsert: true,
          withHeaderRow: true,
          freezeRowMode: 'pushOff',
          showRowNumbers: true
        })
      ]
    });
    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}
```

## Table layout

### Header row and header column

Set `withHeaderRow` or `withHeaderColumn` to create new tables with a header row or header column. The options apply only to tables created with `insertTable`. Use `toggleHeaderRow` and `toggleHeaderColumn` to change an existing table.

### Row numbers

Set `showRowNumbers` to number the body rows of every table, or call `toggleRowNumbers` to change a single table. Header rows are not numbered, and numbering starts at 1 on the first body row.

### Freeze rows

Set `freezeRowMode` to `'pushOff'` to keep the active header row visible at the top of the scrollable container while the table scrolls. The next header row replaces it, and the bottom edge of the table pushes it out. Body rows never freeze. Use `setFreezeRowMode` to change a single table. Freezing requires a mounted view.

## Table grippers

When `enableGrippers` is `true`, grippers appear beside the hovered row and column and at the top-left corner of the table. Clicking a gripper selects that row, column, or the whole table as a cell selection. Clicking the same gripper again returns the selection to a caret.

The `gripperSelect` and `gripperHover` callbacks report gripper activity. You can also subscribe with `this.editor.on`.

| Event | Payload |
|-------|---------|
| `gripperSelect` | `gripper` (`'row'`, `'column'`, or `'table'`), `tablePath`, `row`, `col`, `selected`, `selection`, and `cells`. |
| `gripperHover` | `tablePath`, `row`, and `col`. All three are `null` when the pointer leaves the table. |

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, tableExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<div #editor></div>`
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      extensions: [
        tableExtension.configure({
          gripperSelect: (args) => console.log(args.gripper, args.selected),
          gripperHover: (args) => console.log(args.row, args.col)
        })
      ]
    });
    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}
```

## Quick insert

When `enableQuickInsert` is `true`, hovering a row or column boundary shows a preview line and an insert button. Clicking the button inserts a row or column at that boundary. The controls use `insertRowBefore`, `insertRowAfter`, `insertColumnBefore`, and `insertColumnAfter` with a `cellPath` payload.

## Commands

### Table structure

| Command | Description |
|---------|--------------|
| `insertTable({ rows, columns })` | Inserts a new table at the current cursor position with the specified number of `rows` and `columns` (minimum 1). Each cell is initialized with an empty paragraph. |
| `deleteTable()` | Removes the table under the cursor from the document. |
| `insertRowBefore({ cellPath }?)` | Inserts a new empty row above the current row. Pass `cellPath` to insert above the row of a specific cell. |
| `insertRowAfter({ cellPath }?)` | Inserts a new empty row below the current row. Pass `cellPath` to insert below the row of a specific cell. |
| `deleteRow()` | Removes the table row under the cursor. |
| `insertColumnBefore({ cellPath }?)` | Inserts a new empty column to the left of the current column. Pass `cellPath` to insert before the column of a specific cell. |
| `insertColumnAfter({ cellPath }?)` | Inserts a new empty column to the right of the current column. Pass `cellPath` to insert after the column of a specific cell. |
| `deleteColumn()` | Removes the table column under the cursor. |
| `mergeCells({ direction, neighborCount, mergeAll }?)` | Merges cells into one cell. Without a payload, merges the current cell selection. With `direction` (`'right'`, `'left'`, `'top'`, or `'bottom'`), merges the current cell with `neighborCount` neighbors (default `1`). Set `mergeAll` to `true` to merge every eligible neighbor in that direction. Header and body cells can be merged together. |
| `splitCell({ direction }?)` | Splits a cell. Without a payload, a merged cell splits into all of its original grid cells. With `direction` (`'horizontal'` for two side-by-side cells, `'vertical'` for two stacked cells), splits an unmerged cell in two. |

### Cell content and formatting

| Command | Description |
|---------|--------------|
| `insertParagraphInCell()` | Inserts a new paragraph block inside the current table cell without splitting the cell structure. Pressing <kbd>Enter</kbd> inside a cell adds a paragraph within that cell. |
| `setCellAttributes({ ...attributes })` | Sets one or more attributes on every cell in the current cell selection, or on the cell under the cursor, in a single transaction. Pass a map such as `{ backgroundColor: '#f0f8ff', align: 'center' }`. Set a value to `null` to clear the attribute. Supported attributes include `align`, `verticalAlign`, `backgroundColor`, `color`, `borderColor`, `borderWidth`, `borderStyle`, `width`, `height`, and `padding`. `colspan`, `rowspan`, and `colwidth` are rejected. Use `mergeCells` and `splitCell` to change spans. |
| `toggleHeaderRow({ target }?)` | Toggles a row between a body row and a header row. `target` is `'current'` (default) for the row containing the cursor, or `'first'` for the first row. |
| `toggleHeaderColumn({ target }?)` | Toggles a column between body cells and header cells. `target` is `'current'` (default) or `'first'`. |

### Table attributes and layout

| Command | Description |
|---------|--------------|
| `setTableAttributes({ ...attributes })` | Sets one or more attributes on the table that contains the cursor, in a single transaction. Pass a map such as `{ borderColor: '#cccccc', borderStyle: 'solid' }`. Set a value to `null` to clear the attribute. |
| `setFreezeRowMode({ freezeMode })` | Sets the freeze behavior of the current table. `freezeMode` is `'pushOff'` or `'none'`. |
| `toggleRowNumbers()` | Turns row numbering on or off for the current table. |

### Cell navigation

| Command | Description |
|---------|--------------|
| `moveToNextCell()` | Moves the cursor to the next table cell. If the cursor is in the last cell, a new row is appended automatically. |
| `moveToPreviousCell()` | Moves the cursor to the previous table cell. |

```ts
// Insert a 3x3 table at the cursor
this.editor.commands.insertTable({ rows: 3, columns: 3 });

// Add a new row below the current row
this.editor.commands.insertRowAfter();

// Convert the current row into a header row
this.editor.commands.toggleHeaderRow();

// Apply background color and alignment to the selected cells
this.editor.commands.setCellAttributes({ backgroundColor: '#f0f8ff', align: 'center' });

// Clear the background color
this.editor.commands.setCellAttributes({ backgroundColor: null });

// Merge the current cell with the next two cells on its right
this.editor.commands.mergeCells({ direction: 'right', neighborCount: 2 });

// Split a merged cell back into its grid cells
this.editor.commands.splitCell();

// Number the rows and freeze the header row of the current table
this.editor.commands.toggleRowNumbers();
this.editor.commands.setFreezeRowMode({ freezeMode: 'pushOff' });

// Move to the next cell
this.editor.commands.moveToNextCell();
```

### Custom cell attributes

`setCellAttributes` also accepts attributes that another extension adds to `tableCell` or `tableHeader`. The attribute is stored in the document. It reaches the HTML output only when the extension that adds it also provides `renderHTML` and `parseHTML`. The table's own style mapping covers only the built-in attributes. Without those hooks, the attribute stays in the document model and is not serialized to HTML.

An unknown attribute name, an invalid value, or a value outside an allowed set makes `canExecute` return `false`, and `execute` throws an error.

### Migrate from `setCellAttribute`

`setCellAttributes` replaces `setCellAttribute({ attribute, value })`. Pass the attribute names as keys of one object.

```ts
// Before
this.editor.commands.setCellAttribute({ attribute: 'backgroundColor', value: '#f0f8ff' });

// After
this.editor.commands.setCellAttributes({ backgroundColor: '#f0f8ff' });
```

## Keyboard shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Insert Paragraph in Cell | <kbd>Enter</kbd> | <kbd>Enter</kbd> |
| Select Table Content | <kbd>Ctrl</kbd> + <kbd>A</kbd> | <kbd>Cmd</kbd> + <kbd>A</kbd> |

<kbd>Ctrl</kbd> + <kbd>A</kbd> selects progressively: the cell content, then the cell, then the row, then the table, then the whole document.

`indentOutdentExtension` provides the <kbd>Tab</kbd> and <kbd>Shift</kbd> + <kbd>Tab</kbd> handlers, so register it to use them. Inside a table cell, <kbd>Tab</kbd> moves to the next cell and adds a row when the cursor is in the last cell. This works whether or not `enableTabKey` is set. When the table is inside a list item, <kbd>Tab</kbd> indents the list item instead.
