import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, RichTextEditorUI, basicExtension, editorDefineUIExtension,
    EditorUIExtensionContext, EditorUIExtensionInstance, EditorTemplateView, RichTextEditorUIModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

const wordCountBar = editorDefineUIExtension<{ template: string }>({
    name: 'wordCountBar',
    defaultOptions: { template: '<span>${words} words</span>' },
    create: (editor: RichTextEditorUI, context: EditorUIExtensionContext, options: { template: string }): EditorUIExtensionInstance => {
        const bar: HTMLElement = document.createElement('div');
        editor.element.appendChild(bar);
        const count = (): Object => ({ words: editor.getText().split(/\s+/).filter(Boolean).length });
        const view: EditorTemplateView = context.renderTemplate(options.template, count(), bar);
        const update = (): void => view.update(count());
        editor.addEventListener('change', update);
        return {
            destroy: (): void => {
                editor.removeEventListener('change', update);
                view.destroy();
                bar.remove();
            }
        };
    }
});

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui [extensions]='extensions'></ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, wordCountBar];
}
