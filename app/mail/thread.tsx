import { Text, View } from "verx";
import { createSignal } from "verx/reactive";
import { useToolbar } from "verx/navigation";

export const options = { title: "Thread", subtitle: "2 messages" };

export default function Thread() {
  const [flagged, setFlagged] = createSignal(false);
  useToolbar(() => [
    {
      id: "flag",
      title: "Flag",
      kind: "toggle",
      icon: flagged() ? "flag.fill" : "flag",
      on: flagged(),
      onChange: (on) => setFlagged(Boolean(on)),
    },
    {
      id: "more",
      title: "More",
      kind: "menu",
      icon: "ellipsis.circle",
      items: [
        { id: "reply", title: "Reply", symbol: "arrowshape.turn.up.left" },
        { id: "sep", title: "", role: "separator" },
        { id: "delete", title: "Delete", symbol: "trash", role: "destructive" },
      ],
    },
  ]);
  return (
    <View class="w-full h-full flex-col px-4 py-3 gap-2">
      <Text class="text-base text-slate-200">Thread</Text>
      <Text class="text-sm text-slate-400">Swipe from the left edge or tap Back.</Text>
    </View>
  );
}
