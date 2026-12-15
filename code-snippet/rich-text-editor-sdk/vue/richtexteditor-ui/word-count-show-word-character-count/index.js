import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, counterExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, counterExtension]
        };
    }
});
