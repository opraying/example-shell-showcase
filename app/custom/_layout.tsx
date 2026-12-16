import { createSignal, For } from "verx/reactive";
import { Text, View } from "verx";
import { ChromeScroll, Sidebar, Slot, Toolbar, Trailing, UnderChrome } from "verx/navigation";

export const options = {
  title: "Custom",
  icon: "slider.horizontal.3",
  order: 1,
  layout: "sidebar",
};

export default function Layout() {
  const [files, setFiles] = createSignal(["main.ts", "router.ts", "theme.ts"]);
  const [picked, setPicked] = createSignal("main.ts");
  const [info, setInfo] = createSignal(true);
  const [wrap, setWrap] = createSignal(false);
  const [sort, setSort] = createSignal("Name");
  const [last, setLast] = createSignal("none");

  const add = (): void => {
    const name = `file${files().length + 1}.ts`;
    setFiles([...files(), name]);
    setPicked(name);
  };

  return (
    <View class="flex-row w-full h-full bg-slate-950">
      <Toolbar
        items={[
          { icon: "plus", title: "New", onPress: () => (add(), setLast("New")) },
          {
            id: "wrap",
            kind: "toggle",
            icon: "text.word.spacing",
            title: "Wrap",
            on: wrap(),
            onChange: (on) => (setWrap(on === true), setLast(`Wrap ${on === true ? "on" : "off"}`)),
          },
          {
            id: "sort",
            kind: "menu",
            icon: "arrow.up.arrow.down",
            title: "Sort",
            items: [
              { id: "name", title: "Name" },
              { id: "date", title: "Date" },
            ],
            onChange: (i) => {
              const name = i === 1 ? "Date" : "Name";
              setSort(name);
              setLast(`Sort ${name}`);
            },
          },
        ]}
      />
      <Sidebar width={220}>
        {() => (
          <View class="w-full h-full flex-col px-3 py-3 gap-1">
            <Text class="text-xs text-slate-500">Files ({files().length})</Text>
            <For each={files()}>
              {(name) => (
                <View
                  onPress={() => setPicked(name)}
                  class={
                    picked() === name
                      ? "w-full px-2 py-1 rounded bg-blue-600"
                      : "w-full px-2 py-1 rounded"
                  }
                >
                  <Text class={picked() === name ? "text-sm text-white" : "text-sm text-slate-500"}>
                    {name}
                  </Text>
                </View>
              )}
            </For>
          </View>
        )}
      </Sidebar>
      <UnderChrome class="flex-1 h-full flex-col bg-slate-950" chrome="scroll">
        <ChromeScroll>
          <View class="flex-col px-4 py-3 gap-2">
            <Text class="text-sm text-slate-200">Editing {picked()}</Text>
            <Text class="text-sm text-slate-400">
              Last action: {last()} · wrap {wrap() ? "on" : "off"} · sort {sort()}
            </Text>
            <Slot />
          </View>
        </ChromeScroll>
      </UnderChrome>
      <Trailing width={240} open={info()} onOpenChange={setInfo}>
        {() => (
          <View class="w-full h-full flex-col px-3 py-3 gap-2 bg-slate-800">
            <Text class="text-xs text-slate-500">Custom Inspector</Text>
            <Text class="text-sm text-slate-200">{picked()}</Text>
            <Text class="text-sm text-slate-400">{files().length} files</Text>
          </View>
        )}
      </Trailing>
    </View>
  );
}
