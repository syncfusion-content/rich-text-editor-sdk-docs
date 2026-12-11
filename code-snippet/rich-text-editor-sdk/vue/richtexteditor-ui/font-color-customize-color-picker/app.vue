<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :fontColor="fontColor"
        :backgroundColor="backgroundColor"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, backgroundColorExtension, basicExtension, fontColorExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, fontColorExtension, backgroundColorExtension],
            fontColor: {
                default: '#1D4ED8',
                columns: 4,
                modeSwitcher: true,
                preset: { 'Brand': ['#1D4ED8', '#0F766E', '#B45309', '#BE123C', '#111827', '#6B7280', '#FFFFFF', '#000000'] }
            },
            backgroundColor: { mode: 'Picker', showRecentColors: false },
            toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
