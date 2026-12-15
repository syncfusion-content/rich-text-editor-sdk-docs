import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, counterExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :counterSettings="counterSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, counterExtension],
            counterSettings: {
                characters: { limit: 500, autoTrim: true },
                words: { limit: 100 }
            }
        };
    }
});
