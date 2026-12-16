import { Text, View } from "verx";
import { Link } from "verx/navigation";

export const options = { title: "Drafts" };

export default function Drafts() {
  return (
    <View class="w-full h-full flex-col px-4 py-3 gap-3">
      <Text class="text-base text-slate-200">Drafts</Text>
      <Link href="/sheet/compose">
        <Text class="text-base text-sky-300">Compose (sheet)</Text>
      </Link>
    </View>
  );
}
