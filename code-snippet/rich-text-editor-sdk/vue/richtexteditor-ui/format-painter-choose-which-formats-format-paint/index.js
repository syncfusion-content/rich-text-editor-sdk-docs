import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :formatPainterSettings="formatPainterSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension],
            formatPainterSettings: {
                exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
            },
            toolbarSettings: { items: ['FormatPainter'] }
        };
    }
});
