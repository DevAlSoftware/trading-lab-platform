import { joiner, operandLabel, OPERATORS } from "./summary";
import type { GroupDraft } from "./strategy";

export function RuleText({ group }: { group: GroupDraft }) {
  if (group.conditions.length === 0) return <>Sin regla: sale solo por stop u objetivo.</>;
  return (
    <>
      Cuando{" "}
      {group.conditions.map((c, index) => (
        <span key={c.id}>
          {index > 0 && ` ${joiner(group)} `}
          <strong className="text-bahia">{operandLabel(c.left)}</strong> {OPERATORS[c.op]}{" "}
          <strong className="text-bahia">{operandLabel(c.right)}</strong>
        </span>
      ))}
    </>
  );
}
