---
layout: post
title: Print in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to print the content of the TypeScript Modern Rich Text Editor from the toolbar or from code, and how to cancel printing.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Print in TypeScript Modern Rich Text Editor

Load `printExtension`, which is also part of `standardExtension`, to print the editor content.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add the print toolbar item

```typescript
import { RichTextEditorUI, basicExtension, printExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, printExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Print'] }
});
editor.appendTo('#editor');
```

## Print editor content programmatically

Call `editor.ui.print()` from a click or another user action. It works in read-only and disabled editors too.

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
// Needs a <button id="printButton"></button> element on the page.
(document.getElementById('printButton') as HTMLButtonElement).addEventListener('click', () => {
    editor.ui.print();
});
```

N> Browsers open the print window only in response to a user action. The editor can't tell whether the user printed or canceled in the browser's print dialog.

## Cancel printing

Printing runs the `print` command. Cancel it in `beforeCommandExecute`.

```typescript
import {
    RichTextEditorUI, basicExtension, printExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, printExtension],
    beforeCommandExecute: (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'print' && editor.getText().trim() === '') {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
```

## See also

* [Import and export](../import-and-export)
* [Events](../events)
