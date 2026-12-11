import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, editorDefineUIExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const wordCountBar = editorDefineUIExtension({
    name: 'wordCountBar',
    defaultOptions: { template: '<span>${words} words</span>' },
    create: (editor, context, options) => {
        const bar = document.createElement('div');
        editor.element.appendChild(bar);
        const count = () => ({ words: editor.getText().split(/\s+/).filter(Boolean).length });
        const view = context.renderTemplate(options.template, count(), bar);
        const update = () => view.update(count());
        editor.addEventListener('change', update);
        return {
            destroy: () => {
                editor.removeEventListener('change', update);
                view.destroy();
                bar.remove();
            }
        };
    }
});

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, wordCountBar]} />
    );
}

export default App;
