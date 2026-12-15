var editor = ej.headlesseditor.HeadlessEditor.create({
    extensions: [
        ej.headlesseditor.basicExtensions,
        ej.headlesseditor.inlineStylesExportExtension
    ],
    content: '<h2>Inline Styles</h2><p>This content is exported with <strong>inline styles</strong>.</p>',
    contentFormat: 'html'
});

var container = document.getElementById('headless-editor');
var output = document.getElementById('output');

function showOutput(value) {
    if (output) {
        output.textContent = value;
    }
}

function showError(error) {
    showOutput('Export failed: ' + (error instanceof Error ? error.message : String(error)));
}

if (container) {
    editor.mount(container);
}

/* Default styles: the bundled Tailwind 3 content styles are applied */

var defaultButton = document.getElementById('get-default');

if (defaultButton) {
    defaultButton.addEventListener('click', function () {
        editor.getHtmlWithInlineStyles().then(showOutput).catch(showError);
    });
}

/* Custom inline CSS: applied after the bundled default styles */

var customButton = document.getElementById('get-custom');

if (customButton) {
    customButton.addEventListener('click', function () {
        editor.getHtmlWithInlineStyles({
            inlineCss: 'h2 { color: green; }'
        }).then(function (html) {
            showOutput(html === '' ? 'Nothing was exported.' : html);
        }).catch(showError);
    });
}

/* Failure handling: a stylesheet URL that cannot be loaded rejects the promise */

var failButton = document.getElementById('get-failure');

if (failButton) {
    failButton.addEventListener('click', function () {
        editor.getHtmlWithInlineStyles({
            stylesheets: ['https://example.invalid/missing.css']
        }).then(showOutput).catch(showError);
    });
}
