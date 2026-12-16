import { createEffect, createSignal, onMount, For } from "verx/reactive";
import { Text, View } from "verx";
import { Input } from "verx/ui";
import {
  ChromeScroll,
  Slot,
  Trailing,
  Sidebar,
  UnderChrome,
  onToolbarItem,
  useHistory,
  setToolbar,
  setToolbarEnabled,
} from "verx/navigation";

export const options = { title: "Workspace", icon: "sidebar.left", order: 0, layout: "sidebar" };

export default function Layout() {
  const [trailing, setTrailing] = createSignal(true);
  const [sidebarOpen, setSidebarOpen] = createSignal(true);
  const [tool, setTool] = createSignal("Run");
  const [query, setQuery] = createSignal("");
  const lines = Array.from({ length: 24 }, (_, index) => index + 1);
  const history = useHistory();

  const syncHistoryButtons = (): void => {
    setToolbarEnabled({ "history:0": history.canBack(), "history:1": history.canForward() });
  };

  onMount(() => {
    setToolbar([
      { id: "scope", place: "leading", kind: "popup", options: ["Project", "Recent", "Bookmarks"] },
      { id: "history", place: "center", kind: "history" },
      { id: "mode", place: "center", kind: "segmented", options: ["Code", "Split"] },
      { id: "run", title: "Run", place: "center", kind: "button" },
      { id: "stop", title: "Stop", place: "center", kind: "button" },
      { id: "find", title: "Filter", place: "trailing", kind: "search" },
    ]);
    syncHistoryButtons();
    onToolbarItem((id) => {
      if (id === "history:0") history.back();
      else if (id === "history:1") history.forward();
      else if (id.startsWith("find:")) setQuery(id.slice(5));
      else if (id.startsWith("scope:")) {
        setTool(["Project", "Recent", "Bookmarks"][Number(id.slice(6))] ?? "Project");
      } else if (id.startsWith("mode:")) setTool(id.endsWith(":1") ? "Split" : "Code");
      else if (id === "run" || id === "stop") setTool(id === "run" ? "Run" : "Stop");
    });
  });

  createEffect(() => {
    history.canBack();
    history.canForward();
    syncHistoryButtons();
  });

  return (
    <View class="flex-row w-full h-full bg-slate-950">
      <Sidebar
        native
        query={query()}
        width={220}
        max={480}
        open={sidebarOpen()}
        onOpenChange={setSidebarOpen}
        header={
          <Input
            value={query()}
            onInput={setQuery}
            placeholder="Filter"
            class="w-full h-[28]"
          />
        }
      />
      <UnderChrome class="flex-1 h-full flex-col bg-slate-950" chrome="scroll">
        <ChromeScroll>
          <View class="flex-col px-4 py-3 gap-2">
            <Text class="text-xs text-slate-400">Active tool: {tool()}</Text>
            <Slot />
          </View>
        </ChromeScroll>
      </UnderChrome>
      <Trailing
        native
        width={220}
        min={180}
        max={420}
        open={trailing()}
        onOpenChange={setTrailing}
        class="h-full flex-row shrink-0 overflow-hidden min-w-0 bg-slate-800"
      >
        <ChromeScroll>
          <View class="flex-col px-3 py-3 gap-2">
            <Text class="text-xs text-slate-500">Trailing Inspector</Text>
            <For each={lines}>
              {(line) => (
                <Text class="text-sm text-slate-200">
                  Inspector row {line}. Scrolls under its own chrome header.
                </Text>
              )}
            </For>
          </View>
        </ChromeScroll>
      </Trailing>
    </View>
  );
}
