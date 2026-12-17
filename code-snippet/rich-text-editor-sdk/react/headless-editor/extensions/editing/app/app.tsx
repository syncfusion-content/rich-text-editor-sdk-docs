import * as React from 'react';
import { useEffect, useRef } from 'react';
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
} from '@syncfusion/ej2-headless-editor';
import type { CounterStorage } from '@syncfusion/ej2-headless-editor';
import { ComboBox } from '@syncfusion/ej2-dropdowns';

function App(): React.ReactElement {
    const editorRef = useRef<HTMLDivElement | null>(null);
    const toolbarRef = useRef<HTMLDivElement | null>(null);
    const statusRef = useRef<HTMLDivElement | null>(null);
    const findInputRef = useRef<HTMLInputElement | null>(null);
    const replaceInputRef = useRef<HTMLInputElement | null>(null);
    const lineHeightRef = useRef<HTMLDivElement | null>(null);
    const editorInstanceRef = useRef<HeadlessEditor | null>(null);

    useEffect(() => {
        const headlessEditor: HeadlessEditor = HeadlessEditor.create({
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
            contentFormat: 'html',
            content:
                '<h2>Editing extensions</h2>' +
                '<p>Search for the word <strong>editor</strong> to try find and replace. ' +
                'The editor highlights each match.</p>' +
                '<p>Select this <em>formatted</em> text, choose <strong>Copy format</strong>, ' +
                'then select another paragraph and choose <strong>Paste format</strong>.</p>' +
                '<p>Choose a line height, or clear the formatting on a selection.</p>'
        });

        editorInstanceRef.current = headlessEditor;

        if (editorRef.current) {
            headlessEditor.mount(editorRef.current);
        }

        const lineHeightBox = new ComboBox({
            dataSource: ['1', '1.5', '2'],
            placeholder: 'Line height',
            cssClass: 'e-outline e-small',
            popupHeight: '230px',
            change: (): void => {
                if (lineHeightBox.value) {
                    headlessEditor.commands.setLineHeight({
                        lineHeight: lineHeightBox.value.toString()
                    });
                } else {
                    headlessEditor.commands.unsetLineHeight();
                }
            }
        });

        if (lineHeightRef.current) {
            lineHeightBox.appendTo(lineHeightRef.current);
        }

        const renderCounts = (): void => {
            const counter = headlessEditor.storage.counter as CounterStorage;

            if (statusRef.current) {
                statusRef.current.textContent =
                    `${counter.words()} words, ${counter.characters()} characters`;
            }
        };

        renderCounts();
        headlessEditor.on('documentChanged', renderCounts);

        return () => {
            lineHeightBox.destroy();
            headlessEditor.destroy();
            editorInstanceRef.current = null;
        };
    }, []);

    const keepSelection = (event: React.MouseEvent<HTMLDivElement>): void => {
        const target = event.target;

        if (target instanceof HTMLElement && target.tagName === 'BUTTON') {
            event.preventDefault();
        }
    };

    const setSearchTerm = (event: React.FormEvent<HTMLInputElement>): void => {
        editorInstanceRef.current?.commands.setSearchTerm(event.currentTarget.value);
    };

    const findNext = (): void => {
        editorInstanceRef.current?.commands.findNext();
    };

    const findPrevious = (): void => {
        editorInstanceRef.current?.commands.findPrevious();
    };

    const replace = (): void => {
        const value = replaceInputRef.current?.value ?? '';
        editorInstanceRef.current?.commands.replace(value);
    };

    const replaceAll = (): void => {
        const value = replaceInputRef.current?.value ?? '';
        editorInstanceRef.current?.commands.replaceAll(value);
    };

    const copyFormat = (): void => {
        editorInstanceRef.current?.commands.copyFormat();
    };

    const pasteFormat = (): void => {
        editorInstanceRef.current?.commands.pasteFormat();
    };

    const clearFormatting = (): void => {
        editorInstanceRef.current?.commands.clearFormatting();
    };

    return (
        <div id="container">
            <div id="toolbar" ref={toolbarRef} onMouseDown={keepSelection}>
                <input
                    id="find-input"
                    ref={findInputRef}
                    type="text"
                    placeholder="Find"
                    onInput={setSearchTerm}
                />
                <input
                    id="replace-input"
                    ref={replaceInputRef}
                    type="text"
                    placeholder="Replace with"
                />
                <button id="find-next" onClick={findNext}>Find next</button><button id="find-previous" onClick={findPrevious}>Find previous</button>
                <button id="replace" onClick={replace}>Replace</button>
                <button id="replace-all" onClick={replaceAll}>Replace all</button>
                <button id="copy-format" onClick={copyFormat}>Copy format</button>
                <button id="paste-format" onClick={pasteFormat}>Paste format</button>
                <button id="clear-formatting" onClick={clearFormatting}>Clear formatting</button>
                <div id="line-height" ref={lineHeightRef}></div>
            </div>

            <div id="headless-editor" ref={editorRef}></div>
            <div id="status" ref={statusRef}></div>
        </div>
    );
}

export default App;

ReactDOM.render(<App />, document.getElementById('container'));
