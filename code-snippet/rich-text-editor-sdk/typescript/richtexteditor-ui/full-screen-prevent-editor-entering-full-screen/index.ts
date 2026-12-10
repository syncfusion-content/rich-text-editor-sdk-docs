import {
    RichTextEditorUI, basicExtension, fullScreenExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fullScreenExtension],
    beforeCommandExecute: (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
