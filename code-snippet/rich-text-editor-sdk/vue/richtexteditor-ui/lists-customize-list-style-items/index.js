import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :listSettings="listSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            listSettings: {
                numberFormatListItems: [
                    { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
                    { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
                ],
                bulletFormatListItems: [
                    { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
                    { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
                ]
            },
            toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList'] }
        };
    }
});
