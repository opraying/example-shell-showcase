import { Text, View } from "verx";
import { Link, useToolbar } from "verx/navigation";

export const options = { title: "Inbox", largeTitle: true };

export default function Inbox() {
  useToolbar(() => [{ id: "compose", title: "Compose", icon: "square.and.pencil" }]);
  return (
    <View class="w-full h-full flex-col px-4 py-3 gap-3">
      <Text class="text-base text-slate-200">Inbox</Text>
      <Link href="/mail/thread">
        <Text class="text-base text-sky-300">Open thread</Text>
      </Link>
    </View>
  );
}
