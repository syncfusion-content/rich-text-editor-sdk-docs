<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :mentionSettings="mentionSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, mentionExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const members = [
    { id: 'u1', name: 'Selma Rose', email: 'selma@example.com' },
    { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com' },
    { id: 'u3', name: 'Robert Chen', email: 'robert@example.com' }
];

const extensions = [basicExtension, mentionExtension];

const mentionSettings = {
    dataSource: members,
    fields: { text: 'name', value: 'id' },
    itemTemplate: '<div class="mention-item"><span class="name">${name}</span><span class="email">${email}</span></div>',
    noRecordsTemplate: '<span>No matching team members</span>'
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
