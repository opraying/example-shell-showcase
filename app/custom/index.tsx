import { createSignal } from "verx/reactive";
import { Text, View } from "verx";
import { Toolbar, UnderChrome } from "verx/navigation";

export const options = { title: "Editor" };

export default function Editor() {
  const [n, setN] = createSignal(0);
  return (
    <UnderChrome class="w-full flex-col" chrome="pad">
      <View class="flex-col gap-2">
        <Toolbar
          items={[{ icon: "square.and.arrow.down", title: "Save", onPress: () => setN(n() + 1) }]}
        />
        <Text class="text-sm text-slate-300">
          Custom sidebar + inspector content. Per-tab Save pressed {n()} times.
        </Text>
      </View>
    </UnderChrome>
  );
}
