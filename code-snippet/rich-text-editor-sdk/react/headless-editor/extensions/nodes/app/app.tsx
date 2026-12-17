import * as React from 'react';
import { useRef, useEffect } from 'react';

import {
    HeadlessEditor,
    basicExtensions,
    tableExtension,
    calloutExtension,
    collapsibleExtension,
    subscriptExtension,
    superscriptExtension,
    linkExtension,
    mentionExtension,
    videoExtension,
    audioExtension,
    DocumentRoot,
    TextNode,
    taskListExtension,
    codeBlockExtension
} from '@syncfusion/ej2-headless-editor';

const initialDocument: DocumentRoot = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    children: [
        {
            type: 'heading', attrs: { level: 2, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Headless Editor Demo', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'paragraph', attrs: { align: null, indent: 0 },
            children: [
                { type: 'text', text: 'A short tour of the ', attrs: {}, children: [], marks: [] }  as TextNode,
                { type: 'text', text: 'block nodes', attrs: {}, children: [], marks: [{ type: 'bold', attrs: {} }] }  as TextNode,
                { type: 'text', text: ' and ', attrs: {}, children: [], marks: [] },
                { type: 'text', text: 'inline marks', attrs: {}, children: [], marks: [{ type: 'italic', attrs: {} }] }  as TextNode,
                { type: 'text', text: ' you can register through the built-in extensions.', attrs: {}, children: [], marks: [] }  as TextNode
            ],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Blockquote', attrs: {}, children: [], marks: [] }  as TextNode],
            marks: []
        },
        {
            type: 'blockquote', attrs: {},
            children: [{
                type: 'paragraph', attrs: { align: null, indent: 0 },
                children: [{ type: 'text', text: 'Blockquote blocks are used for quoted passages.', attrs: {}, children: [], marks: [] } as TextNode],
                marks: []
            }],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Lists', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'bulletList', attrs: {},
            children: [
                { type: 'listItem', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Bullet item one', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] },
                { type: 'listItem', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Bullet item two', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] }
            ],
            marks: []
        },
        {
            type: 'orderedList', attrs: {},
            children: [
                { type: 'listItem', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Step one', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] },
                { type: 'listItem', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Step two', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] }
            ],
            marks: []
        },
        {
            type: 'taskList', attrs: {},
            children: [
                { type: 'taskItem', attrs: { checked: true }, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Reviewed demo', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] },
                { type: 'taskItem', attrs: { checked: false }, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Add a custom extension', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] }
            ],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Callout', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'callout', attrs: { variant: 'info' },
            children: [{
                type: 'paragraph', attrs: { align: null, indent: 0 },
                children: [{ type: 'text', text: 'Callouts draw attention to a section of the document.', attrs: {}, children: [], marks: [] } as TextNode],
                marks: []
            }],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Code block', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'codeBlock', attrs: { language: 'typescript' },
            children: [{ type: 'text', text: "const editor = HeadlessEditor.create({ extensions: [basicExtensions] });", attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Inline marks', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'paragraph', attrs: { align: null, indent: 0 },
            children: [
                { type: 'text', text: 'Use ', attrs: {}, children: [], marks: [] } as TextNode,
                { type: 'text', text: 'bold', attrs: {}, children: [], marks: [{ type: 'bold', attrs: {} }] } as TextNode,
                { type: 'text', text: ', ', attrs: {}, children: [], marks: [] },
                { type: 'text', text: 'italic', attrs: {}, children: [], marks: [{ type: 'italic', attrs: {} }] } as TextNode,
                { type: 'text', text: ', and ', attrs: {}, children: [], marks: [] },
                { type: 'text', text: 'underline', attrs: {}, children: [], marks: [{ type: 'underline', attrs: {} }] } as TextNode,
                { type: 'text', text: ' for emphasis; ', attrs: {}, children: [], marks: [] },
                { type: 'text', text: 'strikethrough', attrs: {}, children: [], marks: [{ type: 'strikethrough', attrs: {} }] } as TextNode,
                { type: 'text', text: ' marks removals. E = mc', attrs: {}, children: [], marks: [] },
                { type: 'text', text: '2', attrs: {}, children: [], marks: [{ type: 'superscript', attrs: {} }] } as TextNode,
                { type: 'text', text: ', H', attrs: {}, children: [], marks: [] },
                { type: 'text', text: '2', attrs: {}, children: [], marks: [{ type: 'subscript', attrs: {} }] } as TextNode,
                { type: 'text', text: 'O. Inline ', attrs: {}, children: [], marks: [] },
                { type: 'text', text: 'code', attrs: {}, children: [], marks: [{ type: 'code', attrs: {} }] } as TextNode,
                { type: 'text', text: ' and ', attrs: {}, children: [], marks: [] } as TextNode,
                { type: 'text', text: 'links', attrs: {}, children: [], marks: [{
                    type: 'link', attrs: { href: 'https://ej2.syncfusion.com/documentation/block-editor/getting-started', title: null, target: null, rel: null }
                }] },
                { type: 'text', text: ' round out the set.', attrs: {}, children: [], marks: [] }
            ],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Table block', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'table', attrs: {},
            children: [
                { type: 'tableRow', attrs: {}, children: [
                    { type: 'tableHeader', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Name', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] },
                    { type: 'tableHeader', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Role', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] }
                ], marks: [] },
                { type: 'tableRow', attrs: {}, children: [
                    { type: 'tableCell', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Selma Rose', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] },
                    { type: 'tableCell', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Lead designer', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] }
                ], marks: [] },
                { type: 'tableRow', attrs: {}, children: [
                    { type: 'tableCell', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Andrew James', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] },
                    { type: 'tableCell', attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null, verticalAlign: null, backgroundColor: null, color: null, borderColor: null },
                      children: [{ type: 'paragraph', attrs: { align: null, indent: 0 },
                        children: [{ type: 'text', text: 'Engineer', attrs: {}, children: [], marks: [] } as TextNode], marks: [] }], marks: [] }
                ], marks: [] }
            ],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Collapsible block', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'collapsible', attrs: { collapsed: false },
            children: [
                { type: 'collapsibleHeader', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'Click to expand', attrs: {}, children: [], marks: [{ type: 'bold', attrs: {} }] } as TextNode],
                    marks: []
                }], marks: [] },
                { type: 'collapsibleBody', attrs: {}, children: [{
                    type: 'paragraph', attrs: { align: null, indent: 0 },
                    children: [{ type: 'text', text: 'This is a toggle block. Useful for FAQs or detailed sections.', attrs: {}, children: [], marks: [] } as TextNode],
                    marks: []
                }], marks: [] }
            ],
            marks: []
        },
        {
            type: 'heading', attrs: { level: 3, align: null, indent: 0 },
            children: [{ type: 'text', text: 'Divider', attrs: {}, children: [], marks: [] } as TextNode],
            marks: []
        },
        {
            type: 'horizontalRule', attrs: {}, children: [], marks: []
        },
        {
            type: 'paragraph', attrs: { align: null, indent: 0 },
            children: [
            ],
            marks: []
        }
    ],
    marks: []
};

function App(): React.ReactElement {
    const editorRef = useRef<HTMLDivElement>(null);
    const instanceRef = useRef<HeadlessEditor | null>(null);

    useEffect(() => {
        const editor: HeadlessEditor = HeadlessEditor.create({
            document: initialDocument,
            extensions: [
                basicExtensions,
                tableExtension,
                collapsibleExtension,
                calloutExtension,
                subscriptExtension,
                superscriptExtension,
                linkExtension,
                mentionExtension,
                videoExtension,
                audioExtension,
                taskListExtension,
                codeBlockExtension
            ]
        });
        instanceRef.current = editor;
        if (editorRef.current) {
            editor.mount(editorRef.current);
        }
        return () => {
            editor.destroy();
            instanceRef.current = null;
        };
    }, []);

    const insertMention = (): void => {
        instanceRef.current?.commands.insertMention({ id: 'user-1', label: 'Alice' });
    };

    const insertVideo = (): void => {
        instanceRef.current?.commands.insertVideo({
            src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
            sourceType: 'html5',
            title: 'Flower',
            controls: true
        });
    };

    const insertAudio = (): void => {
        instanceRef.current?.commands.insertAudio({
            src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
            title: 'Roar',
            controls: true
        });
    };

    return (
        <div id="container">
            <div className="editor-actions">
                <button id="insert-mention" type="button" onClick={insertMention}>Insert Mention</button>
                <button id="insert-video" type="button" onClick={insertVideo}>Insert Video</button>
                <button id="insert-audio" type="button" onClick={insertAudio}>Insert Audio</button>
            </div>
            <div id="headless-editor" ref={editorRef}></div>
        </div>
    );
}

export default App;
