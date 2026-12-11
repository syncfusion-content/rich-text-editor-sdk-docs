import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :keyBindings="keyBindings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, fullScreenExtension],
            keyBindings: { 'full-screen': 'ctrl+shift+g' }
        };
    }
});
