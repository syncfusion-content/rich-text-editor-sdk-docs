import {
    RichTextEditorUI, commentsExtension, standardExtension, BeforeSidebarOpenEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, commentsExtension],
    beforeSidebarOpen: (args: BeforeSidebarOpenEventArgs) => {
        console.log(`Opening ${args.panelId} in ${args.mode} layout`);
    }
});
editor.appendTo('#editor');
