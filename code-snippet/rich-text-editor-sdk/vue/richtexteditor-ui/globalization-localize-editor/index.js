import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';
import { L10n } from '@syncfusion/ej2-base';

Vue.use(RichTextEditorUIPlugin);

L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            bold: 'Fett',
            italic: 'Kursiv',
            underline: 'Unterstrichen',
            strikethrough: 'Durchgestrichen'
        }
    }
});

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            locale="de-DE"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            toolbarSettings: { items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough'] }
        };
    }
});
