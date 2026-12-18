<template>
    <div id="container">
        <div id="toolbar" @mousedown="preserveEditorSelection">
            <div>
                <input v-model="searchTerm" class="e-input" type="text" placeholder="Find" aria-label="Find" />
                <button class="e-btn e-small" type="button" @click="findPrevious">Previous</button>
                <button class="e-btn e-small" type="button" @click="findNext">Next</button>
            </div>
            <div>
                <input v-model="replaceTerm" class="e-input" type="text" placeholder="Replace with" aria-label="Replace with" />
                <button class="e-btn e-small" type="button" @click="replace">Replace</button>
                <button class="e-btn e-small" type="button" @click="replaceAll">Replace all</button>
            </div>
            <div>
                <button class="e-btn e-small" type="button" @click="copyFormat">Copy format</button>
                <button class="e-btn e-small" type="button" @click="pasteFormat">Paste format</button>
                <button class="e-btn e-small" type="button" @click="clearFormatting">Clear formatting</button>
            </div>
            <div ref="lineHeightElement"></div>
        </div>
        <div id="headless-editor" ref="editorElement"></div>
        <div id="status" aria-live="polite">{{ status }}</div>
    </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import {
    HeadlessEditor,
    basicExtensions,
    textAlignExtension,
    indentOutdentExtension,
    placeholderExtension,
    findReplaceExtension,
    counterExtension,
    formatPainterExtension,
    clearFormattingExtension,
    lineHeightExtension
} from "@syncfusion/ej2-headless-editor";
import { ComboBox } from "@syncfusion/ej2-dropdowns";

const initialContent = '<h2>Editing extensions</h2>' +
    '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
    'The editor highlights each match.</p>' +
    '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
    'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
    '<p>Choose a line height, or clear the formatting on a selection.</p>';

const editorElement = ref(null);
const lineHeightElement = ref(null);
const searchTerm = ref("");
const replaceTerm = ref("");
const status = ref("");
let headlessEditor;
let lineHeightBox;

function renderCounts() {
    const counter = headlessEditor.storage.counter;
    status.value = `${counter.words()} words, ${counter.characters()} characters`;
}

function preserveEditorSelection(event) {
    if (event.target.tagName === "BUTTON") {
        event.preventDefault();
    }
}

function findPrevious() {
    headlessEditor.commands.findPrevious();
}

function findNext() {
    headlessEditor.commands.findNext();
}

function replace() {
    headlessEditor.commands.replace(replaceTerm.value);
}

function replaceAll() {
    headlessEditor.commands.replaceAll(replaceTerm.value);
}

function copyFormat() {
    headlessEditor.commands.copyFormat();
}

function pasteFormat() {
    headlessEditor.commands.pasteFormat();
}

function clearFormatting() {
    headlessEditor.commands.clearFormatting();
}

watch(searchTerm, (value) => {
    if (headlessEditor) {
        headlessEditor.commands.setSearchTerm(value);
    }
});

onMounted(() => {
    headlessEditor = HeadlessEditor.create({
        extensions: [
            basicExtensions,
            textAlignExtension,
            indentOutdentExtension,
            placeholderExtension,
            findReplaceExtension,
            counterExtension,
            formatPainterExtension,
            clearFormattingExtension,
            lineHeightExtension
        ],
        enableTabKey: true,
        contentFormat: "html",
        content: initialContent
    });
    headlessEditor.mount(editorElement.value);

    lineHeightBox = new ComboBox({
        dataSource: ["1", "1.5", "2"],
        placeholder: "Line height",
        cssClass: "e-outline e-small",
        popupHeight: "230px",
        change: () => {
            if (lineHeightBox.value) {
                headlessEditor.commands.setLineHeight({
                    lineHeight: lineHeightBox.value.toString()
                });
            } else {
                headlessEditor.commands.unsetLineHeight();
            }
        }
    });
    lineHeightBox.appendTo(lineHeightElement.value);

    renderCounts();
    headlessEditor.on("documentChanged", renderCounts);
});

onBeforeUnmount(() => {
    if (lineHeightBox) {
        lineHeightBox.destroy();
    }
    if (headlessEditor && typeof headlessEditor.destroy === "function") {
        headlessEditor.destroy();
    }
});
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/base/base.css";
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/headless-editor/index.css";
@import "../node_modules/@syncfusion/ej2-dropdowns/styles/tailwind3.css";
</style>
