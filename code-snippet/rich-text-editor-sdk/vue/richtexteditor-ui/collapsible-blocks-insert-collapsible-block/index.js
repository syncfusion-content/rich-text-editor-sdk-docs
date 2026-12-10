import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, collapsibleExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, collapsibleExtension],
            toolbarSettings: { items: ['Formats', '|', 'Collapsible'] }
        };
    }
});
