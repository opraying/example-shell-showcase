import { Text, View } from "verx";
import { Link } from "verx/navigation";

export const options = { title: "Inbox", order: 0 };

export default function Inbox() {
  return (
    <View class="flex-col gap-3">
      <Text class="text-sm text-slate-300">
        Three messages. Native sidebar + history toolbar + deep links across tabs.
      </Text>
      <Link href="/mail/thread">
        <Text class="text-sm text-sky-300">Deep link: /mail/thread</Text>
      </Link>
      <Link href="/sheet/compose">
        <Text class="text-sm text-sky-300">Deep link: /sheet/compose</Text>
      </Link>
    </View>
  );
}
