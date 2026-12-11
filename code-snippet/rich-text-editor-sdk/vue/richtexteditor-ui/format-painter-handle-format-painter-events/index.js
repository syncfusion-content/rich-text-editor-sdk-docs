import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @formatPainterStateChange="onFormatPainterStateChange">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension]
        };
    },
    methods: {
        onFormatPainterStateChange(args) {
            console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
        }
    }
});
