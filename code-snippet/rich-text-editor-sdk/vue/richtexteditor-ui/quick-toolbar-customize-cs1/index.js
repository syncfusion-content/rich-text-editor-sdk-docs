import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, imageExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :quickToolbarSettings="quickToolbarSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, imageExtension],
            quickToolbarSettings: {
                image: ['AltText', 'Caption', '|', 'Align', 'Display', 'WrapText', '|', 'Dimension', 'Replace', 'Remove']
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'Image'] }
        };
    }
});
