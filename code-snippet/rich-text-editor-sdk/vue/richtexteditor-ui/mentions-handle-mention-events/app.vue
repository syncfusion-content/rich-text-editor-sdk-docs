<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :mentionSettings="mentionSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, mentionExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const members = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, mentionExtension],
            mentionSettings: {
                dataSource: members,
                fields: { text: 'name', value: 'id' },
                mentionClick: (args) => {
                    console.log(`Show the profile card of ${args.label} (${args.id})`);
                }
            }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
