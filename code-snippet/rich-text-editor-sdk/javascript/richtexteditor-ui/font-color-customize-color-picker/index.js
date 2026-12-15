var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension],
    fontColor: {
        default: '#1D4ED8',
        columns: 4,
        modeSwitcher: true,
        preset: { 'Brand': ['#1D4ED8', '#0F766E', '#B45309', '#BE123C', '#111827', '#6B7280', '#FFFFFF', '#000000'] }
    },
    backgroundColor: { mode: 'Picker', showRecentColors: false },
    toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
});
editor.appendTo('#editor');
