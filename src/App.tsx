import {
  ACADEMIC_PAPER_THEME,
  DARK_THEME,
  HIGH_CONTRAST_THEME,
  LIGHT_THEME,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {Player, PlayerRef} from '@remotion/player';
import {BookOpen, Check, ChevronDown, ChevronRight, Contrast, Copy, Film, Layers, Moon, RotateCcw, Search, Sun} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {LIBRARY_GROUPS, LIBRARY_SUBGROUPS, SHOWCASE_ITEMS, ShowcaseItem} from './showcase/registry';

type ShowcaseThemeId = 'dark' | 'light' | 'paper' | 'high-contrast';
type ShowcaseAspectId = '16:9' | '9:16' | '1:1';

const ASPECT_PRESETS: Record<
  ShowcaseAspectId,
  {label: string; width: number; height: number; frameClass: string}
> = {
  '16:9': {label: '16:9', width: 1920, height: 1080, frameClass: 'w-full aspect-video'},
  '9:16': {
    label: '9:16',
    width: 1080,
    height: 1920,
    frameClass: 'w-full max-w-[360px] mx-auto aspect-[9/16]',
  },
  '1:1': {
    label: '1:1',
    width: 1080,
    height: 1080,
    frameClass: 'w-full max-w-[540px] mx-auto aspect-square',
  },
};

const THEME_PRESETS: Record<
  ShowcaseThemeId,
  {label: string; theme: typeof DARK_THEME; containerClass: string}
> = {
  dark: {label: 'Dark', theme: DARK_THEME, containerClass: 'bg-slate-950'},
  light: {label: 'Light', theme: LIGHT_THEME, containerClass: 'bg-slate-50'},
  paper: {label: 'Academic Paper', theme: ACADEMIC_PAPER_THEME, containerClass: 'bg-stone-50'},
  'high-contrast': {label: 'High Contrast', theme: HIGH_CONTRAST_THEME, containerClass: 'bg-black'},
};

export default function App() {
  const [selectedId, setSelectedId] = useState<string>('example-probability-statistics');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewTheme, setPreviewTheme] = useState<ShowcaseThemeId>('dark');
  const [previewAspect, setPreviewAspect] = useState<ShowcaseAspectId>('16:9');
  const [renderMode, setRenderMode] = useState<'player' | 'static'>('player');
  const [staticFrame, setStaticFrame] = useState<number>(120);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LIBRARY_GROUPS.map((group) => [group.id, false]))
  );
  const [openSubgroups, setOpenSubgroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LIBRARY_SUBGROUPS.map((subgroup) => [subgroup.id, false]))
  );
  const playerRef = useRef<PlayerRef>(null);
  const staticContainerRef = useRef<HTMLDivElement>(null);
  const [staticContainerWidth, setStaticContainerWidth] = useState<number>(960);

  const activeItem: ShowcaseItem = useMemo(
    () => SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? SHOWCASE_ITEMS[0],
    [selectedId]
  );

  const supportsStaticMode = activeItem.libraryId !== 'examples';
  const effectiveRenderMode = supportsStaticMode ? renderMode : 'player';
  const effectiveAspect: ShowcaseAspectId = activeItem.supportsMultiAspect
    ? previewAspect
    : '16:9';
  const previewWidth = activeItem.supportsMultiAspect
    ? ASPECT_PRESETS[effectiveAspect].width
    : activeItem.width;
  const previewHeight = activeItem.supportsMultiAspect
    ? ASPECT_PRESETS[effectiveAspect].height
    : activeItem.height;
  const previewFrameClass = activeItem.supportsMultiAspect
    ? ASPECT_PRESETS[effectiveAspect].frameClass
    : 'w-full aspect-video';

  useEffect(() => {
    const el = staticContainerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      return;
    }
    const updateSize = () => {
      setStaticContainerWidth(el.clientWidth || 960);
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [effectiveRenderMode, activeItem.id, effectiveAspect]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return LIBRARY_GROUPS.map((group) => {
      const items = SHOWCASE_ITEMS.filter((item) => {
        if (item.libraryId !== group.id) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.summary.toLowerCase().includes(normalizedQuery) ||
          item.packageName.toLowerCase().includes(normalizedQuery) ||
          item.subgroupLabel.toLowerCase().includes(normalizedQuery)
        );
      });

      const subgroups = LIBRARY_SUBGROUPS.filter((subgroup) => subgroup.libraryId === group.id)
        .map((subgroup) => ({
          ...subgroup,
          items: items.filter((item) => item.subgroupId === subgroup.id),
        }))
        .filter((subgroup) => subgroup.items.length > 0);

      return {...group, items, subgroups};
    }).filter((group) => group.items.length > 0);
  }, [normalizedQuery]);

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [groupId]: !(prev[groupId] ?? false),
    }));
  };

  const toggleSubgroup = (subgroupId: string) => {
    setOpenSubgroups((prev) => ({
      ...prev,
      [subgroupId]: !(prev[subgroupId] ?? false),
    }));
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeItem.usageCode);
      setCopiedId(activeItem.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === activeItem.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleReplay = () => {
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
  };

  const handleSeekToScene = (frame: number) => {
    playerRef.current?.seekTo(frame);
    playerRef.current?.play();
  };

  const isCopied = copiedId === activeItem.id;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Independently Scrollable Sidebar Navigation */}
      <aside className="w-full lg:w-80 lg:shrink-0 lg:h-screen lg:sticky lg:top-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
        <div className="px-5 py-4 border-b border-slate-200 shrink-0">
          <div className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            Remotion Libraries
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Inline Style · Inline SVG · LaTeX
          </div>
        </div>

        <div className="p-4 border-b border-slate-200 shrink-0">
          <label htmlFor="component-search" className="sr-only">
            Search components
          </label>
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              id="component-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components or groups..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <nav
          className="p-3 space-y-1.5 overflow-y-auto flex-1 max-h-[45vh] lg:max-h-none overscroll-contain"
          aria-label="Component libraries"
        >
          {filteredGroups.length === 0 ? (
            <div className="px-3 py-6 text-sm text-slate-500">
              <p>No matching components found.</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-2 text-sky-700 font-medium hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => {
              const isGroupExpanded = normalizedQuery.length > 0 || (openGroups[group.id] ?? false);
              return (
                <div key={group.id} className="pb-1">
                  <button
                    type="button"
                    aria-expanded={isGroupExpanded}
                    onClick={() => toggleGroup(group.id)}
                    className="w-full px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {isGroupExpanded ? (
                        <ChevronDown size={14} className="text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight size={14} className="text-slate-400 shrink-0" />
                      )}
                      <span className="truncate">{group.label}</span>
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                      {group.items.length}
                    </span>
                  </button>

                  {isGroupExpanded && (
                    <div className="mt-1 space-y-1 pl-3">
                      {group.subgroups.map((subgroup) => {
                        const isSubgroupExpanded =
                          normalizedQuery.length > 0 || (openSubgroups[subgroup.id] ?? false);
                        return (
                          <div key={subgroup.id}>
                            <button
                              type="button"
                              aria-expanded={isSubgroupExpanded}
                              title={subgroup.label}
                              onClick={() => toggleSubgroup(subgroup.id)}
                              className="w-full px-2 py-1.5 rounded-md flex items-center justify-between gap-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
                            >
                              <span className="flex items-center gap-1.5 min-w-0">
                                {isSubgroupExpanded ? (
                                  <ChevronDown size={13} className="text-slate-400 shrink-0" />
                                ) : (
                                  <ChevronRight size={13} className="text-slate-400 shrink-0" />
                                )}
                                <span className="truncate">{subgroup.label}</span>
                              </span>
                              <span className="font-mono text-[11px] text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                                {subgroup.items.length}
                              </span>
                            </button>

                            {isSubgroupExpanded && (
                              <ul className="mt-0.5 space-y-0.5 pl-3 ml-2 border-l border-slate-200/80">
                                {subgroup.items.map((item) => {
                                  const isActive = item.id === activeItem.id;
                                  return (
                                    <li key={item.id}>
                                      <button
                                        type="button"
                                        onClick={() => setSelectedId(item.id)}
                                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-sky-600 ${
                                          isActive
                                            ? 'bg-sky-50 text-sky-800'
                                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                                        }`}
                                      >
                                        {item.name}
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb on left, primary action on right */}
        <header className="bg-white border-b border-slate-200 px-6 lg:px-10 py-3.5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm text-slate-500 min-w-0 truncate">
            <span className="whitespace-nowrap">
              {activeItem.libraryId === 'examples' ? 'Examples' : 'Libraries'}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-slate-600 whitespace-nowrap">
              {activeItem.packageName}
            </span>
            <span aria-hidden="true" className="hidden md:inline">/</span>
            <span className="hidden md:inline text-slate-500 whitespace-nowrap truncate">
              {activeItem.subgroupLabel}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-slate-900 whitespace-nowrap truncate">
              {activeItem.name}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {isCopied ? <Check size={14} /> : <Copy size={14} />}
            <span>{isCopied ? 'Copied' : 'Copy Usage'}</span>
          </button>
        </header>

        {/* Component Workbench */}
        <main className="flex-1 px-6 lg:px-10 py-8 max-w-6xl w-full mx-auto space-y-10">
          {/* Title & Unboxed Metadata */}
          <section className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {activeItem.name}
            </h1>
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              {activeItem.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums pt-1">
              <span>{activeItem.filePath}</span>
              <span aria-hidden="true">·</span>
              <span>
                {previewWidth}×{previewHeight}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeItem.fps} fps</span>
              <span aria-hidden="true">·</span>
              <span>{activeItem.durationInFrames} frames</span>
            </div>
          </section>

          {/* Live Player / Static React Preview */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900">
                {effectiveRenderMode === 'player'
                  ? 'Live Preview (@remotion/player)'
                  : 'Static React Preview (No Remotion Player)'}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {activeItem.supportsMultiAspect && (
                  <div
                    role="group"
                    aria-label="Preview Aspect Ratio"
                    className="inline-flex items-center rounded-md border border-slate-200 bg-white overflow-hidden"
                  >
                    {(['16:9', '9:16', '1:1'] as const).map((ratioId) => {
                      const active = effectiveAspect === ratioId;
                      return (
                        <button
                          key={ratioId}
                          type="button"
                          onClick={() => setPreviewAspect(ratioId)}
                          className={`px-2.5 py-1.5 text-xs font-mono font-medium transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-sky-700 text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {ratioId}
                        </button>
                      );
                    })}
                  </div>
                )}
                {supportsStaticMode && (
                  <button
                    type="button"
                    onClick={() =>
                      setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    {effectiveRenderMode === 'player' ? (
                      <Layers size={13} />
                    ) : (
                      <Film size={13} />
                    )}
                    <span>
                      {effectiveRenderMode === 'player' ? 'Static React' : 'Remotion Player'}
                    </span>
                  </button>
                )}
                <div
                  role="group"
                  aria-label="Preview Theme"
                  className="inline-flex items-center rounded-md border border-slate-200 bg-white overflow-hidden"
                >
                  {(
                    [
                      {id: 'dark', label: 'Dark', icon: <Moon size={12} />},
                      {id: 'light', label: 'Light', icon: <Sun size={12} />},
                      {id: 'paper', label: 'Paper', icon: <BookOpen size={12} />},
                      {id: 'high-contrast', label: 'Contrast', icon: <Contrast size={12} />},
                    ] as const
                  ).map((opt) => {
                    const active = previewTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreviewTheme(opt.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt.icon}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {effectiveRenderMode === 'player' && (
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw size={13} />
                    <span>Replay</span>
                  </button>
                )}
              </div>
            </div>

            {effectiveRenderMode === 'static' && (
              <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600">
                <label htmlFor="static-frame-slider" className="font-medium whitespace-nowrap">
                  Pinned Frame:
                </label>
                <input
                  id="static-frame-slider"
                  type="range"
                  min={0}
                  max={Math.max(1, activeItem.durationInFrames - 1)}
                  value={Math.min(staticFrame, activeItem.durationInFrames - 1)}
                  onChange={(e) => setStaticFrame(Number(e.target.value))}
                  className="flex-1 min-w-32 accent-sky-600"
                />
                <span className="font-mono tabular-nums text-slate-900 w-12 text-right">
                  {Math.min(staticFrame, activeItem.durationInFrames - 1)}
                </span>
                <button
                  type="button"
                  onClick={() => setStaticFrame(120)}
                  className="px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium whitespace-nowrap"
                >
                  Settled (120)
                </button>
              </div>
            )}

            <div
              ref={staticContainerRef}
              className={`relative ${previewFrameClass} rounded-xl overflow-hidden border border-slate-200 ${
                THEME_PRESETS[previewTheme].containerClass
              }`}
            >
              <VideoThemeProvider theme={THEME_PRESETS[previewTheme].theme}>
                {effectiveRenderMode === 'player' ? (
                  <Player
                    key={`${activeItem.id}-${effectiveAspect}`}
                    ref={playerRef}
                    component={activeItem.demoComponent}
                    durationInFrames={activeItem.durationInFrames}
                    compositionWidth={previewWidth}
                    compositionHeight={previewHeight}
                    fps={activeItem.fps}
                    controls
                    loop
                    autoPlay
                    style={{width: '100%', height: '100%'}}
                  />
                ) : (
                  <StaticFrameProvider
                    frame={Math.min(staticFrame, activeItem.durationInFrames - 1)}
                    width={previewWidth}
                    height={previewHeight}
                    fps={activeItem.fps}
                    durationInFrames={activeItem.durationInFrames}
                  >
                    <div
                      style={{
                        width: previewWidth,
                        height: previewHeight,
                        transform: `scale(${staticContainerWidth / previewWidth})`,
                        transformOrigin: 'top left',
                      }}
                    >
                      <activeItem.demoComponent />
                    </div>
                  </StaticFrameProvider>
                )}
              </VideoThemeProvider>
            </div>

            {effectiveRenderMode === 'player' && activeItem.scenes && activeItem.scenes.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-slate-500 mr-1">
                  Slides:
                </span>
                {activeItem.scenes.map((scene) => (
                  <button
                    key={`${activeItem.id}-scene-${scene.frame}`}
                    type="button"
                    onClick={() => handleSeekToScene(scene.frame)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-sky-50 hover:text-sky-800 hover:border-sky-200 rounded-md transition-colors whitespace-nowrap"
                  >
                    {scene.label}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Usage Snippet */}
          <section className="pt-2 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between pt-4">
              <h2 className="text-sm font-semibold text-slate-900">Usage Example</h2>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {isCopied ? <Check size={13} /> : <Copy size={13} />}
                <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <pre className="p-5 rounded-xl bg-slate-900 text-slate-100 text-xs sm:text-sm leading-relaxed overflow-x-auto border border-slate-800">
              <code>{activeItem.usageCode}</code>
            </pre>
          </section>

          {/* Props Reference Table */}
          <section className="pt-2 border-t border-slate-200 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 pt-4">
              {activeItem.libraryId === 'examples' ? 'Scenes & Composition Specs' : 'Props Reference'}
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4 whitespace-nowrap">Prop</th>
                    <th className="py-3 px-4 whitespace-nowrap">Type</th>
                    <th className="py-3 px-4 whitespace-nowrap">Default</th>
                    <th className="py-3 px-4">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {activeItem.props.map((prop) => (
                    <tr key={prop.name} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                        {prop.name}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-sky-700 whitespace-nowrap">
                        {prop.type}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {prop.defaultValue}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{prop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
