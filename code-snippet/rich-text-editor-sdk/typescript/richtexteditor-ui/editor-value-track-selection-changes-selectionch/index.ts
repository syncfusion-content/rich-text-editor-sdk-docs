import { RichTextEditorUI, SelectionChangedEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    selectionChanged: (args: SelectionChangedEventArgs) => {
        if (!args.empty) {
            console.log(`Selected: "${args.text}" (${args.from}-${args.to})`);
        }
    }
});
editor.appendTo('#editor');
