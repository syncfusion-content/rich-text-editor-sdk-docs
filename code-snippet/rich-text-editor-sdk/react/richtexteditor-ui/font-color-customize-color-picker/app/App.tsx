import * as React from 'react';
import {
    RichTextEditorUIComponent, backgroundColorExtension, basicExtension, fontColorExtension,
    FontColorModel, BackgroundColorModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const fontColor: FontColorModel = {
    default: '#1D4ED8',
    columns: 4,
    modeSwitcher: true,
    preset: { 'Brand': ['#1D4ED8', '#0F766E', '#B45309', '#BE123C', '#111827', '#6B7280', '#FFFFFF', '#000000'] }
};

const backgroundColor: BackgroundColorModel = { mode: 'Picker', showRecentColors: false };

const toolbarSettings: ToolbarSettingsModel = { items: ['FontColor', 'BackgroundColor'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontColorExtension, backgroundColorExtension]}
            fontColor={fontColor}
            backgroundColor={backgroundColor}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
