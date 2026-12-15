import { RichTextEditorUI, BeforeKeyActionEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    beforeKeyAction: (args: BeforeKeyActionEventArgs) => {
        if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
            args.cancel = true;
            submitMessage();
        }
    }
});
editor.appendTo('#editor');

function submitMessage(): void { /* send the content */ }
