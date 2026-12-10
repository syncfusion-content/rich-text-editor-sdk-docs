<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, fullScreenExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
                args.cancel = true;
            }
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
