import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, tableExtension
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
            extensions: [basicExtension, tableExtension],
            quickToolbarSettings: {
                table: ['Row', 'Column', '|', 'MergeCells', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|',
                    'CellProperties', 'TableProperties', 'Styles', '|', 'Remove']
            },
            toolbarSettings: { items: ['Table'] }
        };
    }
});
