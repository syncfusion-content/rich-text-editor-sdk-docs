import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, resizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :resizeSettings="resizeSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, resizeExtension],
            resizeSettings: { direction: 'both' }
        };
    }
});
