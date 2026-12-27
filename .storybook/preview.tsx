import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { DialogHost, ToastHost, useDropdownDismiss } from '../src';
import { applyUiVersion } from '../stories/uiVersion';

/** バージョンの切り替えは、見本のない文書のページ（トークンなど）にも反映するため、decorator ではなく通知で受け取る */
for (const event of [SET_GLOBALS, GLOBALS_UPDATED]) {
  addons.getChannel().on(event, ({ globals }: { globals: Record<string, unknown> }) => applyUiVersion(globals.ui));
}

/** ツールバーの「バージョン」で共通 UI の v2・v1、「表示」でライト・ダーク（<html data-theme>）を切り替える */
const preview: Preview = {
  globalTypes: {
    ui: {
      description: '共通 UI のバージョン',
      toolbar: {
        title: 'バージョン',
        icon: 'versions',
        items: [
          { value: 'v2', title: 'バージョン：v2（最新）' },
          { value: 'v1', title: 'バージョン：v1（1.14.0）' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'ライト・ダーク',
      toolbar: {
        title: '表示',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'ライト' },
          { value: 'dark', title: 'ダーク' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { ui: 'v2', theme: 'light' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    viewport: {
      options: {
        phone: { name: 'スマートフォン（390px）', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        tablet: { name: 'タブレット（768px）', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
        desktop: { name: 'パソコン（1280px）', styles: { width: '1280px', height: '860px' }, type: 'desktop' },
      },
    },
    options: { storySort: { order: ['はじめに', 'カタログ', 'トークン', '画面の型', '部品', 'クラス', 'クラス（管理画面）'] } },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
      useEffect(() => {
        document.documentElement.dataset.theme = theme;
      }, [theme]);
      return (
        <>
          <Story />
          {!context.parameters.noDialogHost && <><DialogHost /><ToastHost /><DropdownDismiss /></>}
        </>
      );
    },
  ],
};
export default preview;

/** 画面の枠（<AppShell>・<ConsoleShell>）を使わない見本でも、ドロップダウンの外側を押すと閉じるようにする */
function DropdownDismiss() {
  useDropdownDismiss();
  return null;
}
