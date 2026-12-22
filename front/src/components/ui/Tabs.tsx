import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import './Tabs.css';

type Tab = { id: string; label: string; content: ReactNode };
type Props = { label: string; tabs: Tab[] };

const tabId = (id: string) => `tab-${id}`;
const panelId = (id: string) => `panel-${id}`;

// Suit le modèle WAI-ARIA : Tab entre dans la liste, puis les flèches passent d'un onglet à l'autre.
function Tabs({ label, tabs }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const activeTab = tabs[activeIndex];

  const handleKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const targets: Partial<Record<string, number>> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveIndex(next);
    listRef.current?.querySelectorAll('button')[next].focus();
  };

  return (
    <div className='tabs'>
      <div ref={listRef} className='tab-list' role='tablist' aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type='button'
            role='tab'
            id={tabId(tab.id)}
            className={index === activeIndex ? 'tab-list-item tab-list-active' : 'tab-list-item'}
            aria-selected={index === activeIndex}
            aria-controls={index === activeIndex ? panelId(tab.id) : undefined}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={handleKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        key={activeTab.id}
        className='tab-content'
        role='tabpanel'
        id={panelId(activeTab.id)}
        aria-labelledby={tabId(activeTab.id)}
      >
        {activeTab.content}
      </div>
    </div>
  );
}

export default Tabs;
