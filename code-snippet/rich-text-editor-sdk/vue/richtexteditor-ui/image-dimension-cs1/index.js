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
            :imageSettings="imageSettings"
            :quickToolbarSettings="quickToolbarSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, imageExtension],
            imageSettings: {
                uploadUrl: 'https://api.example.com/upload',
                imageUrl: '/uploads/',
                dimension: {
                    width: '300px',
                    height: 'auto',
                    minWidth: '50px',
                    maxWidth: '1000px',
                    minHeight: '50px',
                    maxHeight: '800px'
                }
            },
            quickToolbarSettings: {
                image: ['AltText', 'Caption', '|', 'Align', 'Display', 'WrapText', '|', 'Dimension', 'Replace', 'Remove']
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'Image'] }
        };
    }
});
