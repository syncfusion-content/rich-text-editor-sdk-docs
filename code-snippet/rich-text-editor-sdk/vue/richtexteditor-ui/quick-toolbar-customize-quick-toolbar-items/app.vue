<template>
    <ejs-richtexteditor-ui :quickToolbarSettings="quickToolbarSettings"></ejs-richtexteditor-ui>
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
            quickToolbarSettings: {
                image: ['AltText', 'Caption', '|', 'Replace', 'Remove'],
                table: ['Row', 'Column', '|', 'MergeCells', 'CellProperties', 'TableProperties', '|', 'Remove']
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
