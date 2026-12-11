<template>
    <ejs-richtexteditor-ui
        :listSettings="listSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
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
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
