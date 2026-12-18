import { StrictMode, useMemo, useRef, useState, type ComponentType, type CSSProperties } from 'react';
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

function EditModeToggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label="Modo edición"
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: 36,
        height: 20,
        padding: 0,
        border: 'none',
        borderRadius: 999,
        cursor: 'pointer',
        background: checked ? '#4ade80' : '#555555',
        transition: 'background 150ms ease',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: checked ? 18 : 2,
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#ffffff',
          transition: 'left 150ms ease',
        }}
      />
    </button>
  );
}

function Preview({ name, block, mock }: { name: string; block: ComponentType<BlockProps>; mock: Record<string, unknown> }) {
  const [editMode, setEditMode] = useState(true);
  // Ajustes editados en esta sesión: se conservan al recrear el stub (cambio de modo).
  const sessionSettings = useRef<Record<string, unknown>>({});

  const [Block] = useMemo(() => {
    const [Component, stub] = withAppBridgeBlockStubs(block, {
      ...mock,
      blockSettings: { ...(mock.blockSettings as Record<string, unknown> | undefined), ...sessionSettings.current },
      editorState: editMode,
    });
    stub.context('settings').subscribe((settings: Record<string, unknown>) => {
      sessionSettings.current = { ...settings };
    });
    return [Component];
  }, [block, mock, editMode]);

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
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 40,
          padding: '0 16px',
          background: '#000000',
          color: '#ffffff',
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 600 }}>Modo edición</span>
        <EditModeToggle checked={editMode} onChange={setEditMode} />
      </header>
      <div style={{ padding: 32 }}>
        <h1 style={{ fontSize: 14, color: '#666' }}>Bloque: {name}</h1>
        <div style={themeStyle}>
          <Block key={editMode ? 'edit' : 'view'} />
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', display: 'grid', gap: 48 }}>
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
