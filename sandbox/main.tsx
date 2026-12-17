import { StrictMode, useMemo, useState, type ComponentType, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { withAppBridgeBlockStubs } from '@frontify/app-bridge/testing';
import type { BlockProps } from '@frontify/guideline-blocks-settings';

type BlockModule = { default: { block: ComponentType<BlockProps> } };

const modules = import.meta.glob<BlockModule>('../blocks/*/src/index.ts', { eager: true });
const mocks = import.meta.glob<Record<string, unknown>>('../blocks/*/mock.json', {
  eager: true,
  import: 'default',
});

const previews = Object.entries(modules).map(([path, module]) => {
  const name = path.split('/')[2];
  return { name, block: module.default.block, mock: mocks[`../blocks/${name}/mock.json`] };
});

function Preview({ name, block, mock }: { name: string; block: ComponentType<BlockProps>; mock: Record<string, unknown> }) {
  const initialEditMode = (mock.blockSettings as Record<string, unknown> | undefined)?.editMode !== false;
  const [editMode, setEditMode] = useState(initialEditMode);

  const [Block, bridge] = useMemo(() => {
    const settings = mock.blockSettings as Record<string, unknown> | undefined;
    return withAppBridgeBlockStubs(block, {
      ...mock,
      blockSettings: { ...settings, editMode: initialEditMode },
    });
  }, [block, mock, initialEditMode]);

  const changeEditMode = (checked: boolean) => {
    setEditMode(checked);
    void bridge.updateBlockSettings({ editMode: checked });
  };

  const guidelineFont = (mock.guideline as { fontFamily?: string } | undefined)?.fontFamily;
  const themeStyle = guidelineFont
    ? ({
        '--f-theme-settings-body-font-family': `'${guidelineFont}', system-ui, sans-serif`,
        '--f-theme-settings-heading1-font-family': `'${guidelineFont}', system-ui, sans-serif`,
        '--f-theme-settings-heading2-font-family': `'${guidelineFont}', system-ui, sans-serif`,
        '--f-theme-settings-heading3-font-family': `'${guidelineFont}', system-ui, sans-serif`,
        '--f-theme-settings-heading4-font-family': `'${guidelineFont}', system-ui, sans-serif`,
        '--f-theme-settings-quote-font-family': `'${guidelineFont}', system-ui, sans-serif`,
      } as CSSProperties)
    : undefined;

  return (
    <section>
      <h1 style={{ fontSize: 14, color: '#666' }}>Bloque: {name}</h1>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: 14 }}>
        <input type="checkbox" checked={editMode} onChange={(event) => changeEditMode(event.target.checked)} />
        Modo edición (editMode en el JSON)
      </label>
      <div style={themeStyle}>
        <Block />
      </div>
    </section>
  );
}

function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 32, display: 'grid', gap: 48 }}>
      {previews.map(({ name, block, mock }) => (
        <Preview key={name} name={name} block={block} mock={mock} />
      ))}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
