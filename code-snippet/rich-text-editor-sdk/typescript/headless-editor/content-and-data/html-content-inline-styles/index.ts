import { HeadlessEditor, basicExtensions, inlineStylesExportExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, inlineStylesExportExtension],
    content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
    contentFormat: 'html'
});

const container = document.getElementById('headless-editor');
const output = document.getElementById('output');

function showOutput(value: string): void {
    if (output) {
        output.textContent = value;
    }
}

if (container) {
    editor.mount(container);
}

/* Default styles: the bundled Tailwind 3 content styles are applied */

const defaultButton = document.getElementById('get-default');

if (defaultButton) {
    defaultButton.addEventListener('click', async () => {
        try {
            showOutput(await editor.getHtmlWithInlineStyles());
        } catch (error) {
            showOutput('Export failed: ' + (error instanceof Error ? error.message : String(error)));
        }
    });
}

/* Custom inline CSS: applied after the bundled default styles */

const customButton = document.getElementById('get-custom');

if (customButton) {
    customButton.addEventListener('click', async () => {
        try {
            const html: string = await editor.getHtmlWithInlineStyles({
                inlineCss: 'h2 { color: green; }'
            });
            showOutput(html === '' ? 'Nothing was exported.' : html);
        } catch (error) {
            showOutput('Export failed: ' + (error instanceof Error ? error.message : String(error)));
        }
    });
}

/* Failure handling: a stylesheet URL that cannot be loaded rejects the promise */

const failButton = document.getElementById('get-failure');

if (failButton) {
    failButton.addEventListener('click', async () => {
        try {
            showOutput(await editor.getHtmlWithInlineStyles({ stylesheets: ['https://example.invalid/missing.css'] }));
        } catch (error) {
            showOutput('Export failed: ' + (error instanceof Error ? error.message : String(error)));
        }
    });
}
