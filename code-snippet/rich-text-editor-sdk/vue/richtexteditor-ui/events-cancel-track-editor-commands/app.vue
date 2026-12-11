<template>
    <ejs-richtexteditor-ui
        @beforeCommandExecute="onBeforeCommandExecute"
        @commandExecuted="onCommandExecuted">
    </ejs-richtexteditor-ui>
</template>

<script>
import { RichTextEditorUIComponent } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'bold' && args.source === 'keyboard') {
                args.cancel = true;
            }
        },
        onCommandExecuted(args) {
            console.log(`${args.command}: ${args.status}`);
        }
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
