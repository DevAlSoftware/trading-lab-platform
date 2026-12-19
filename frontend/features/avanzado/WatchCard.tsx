import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { Watch } from "@/lib/api/watch";

export function WatchCard({ watch, onToggle }: { watch: Watch; onToggle: () => void }) {
  return (
    <Card accent={watch.active ? "bahia" : "none"} className="gap-2 p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[19px] font-bold">{watch.name}</h3>
        <Tag tone={watch.active ? "bahia" : "neutral"}>
          {watch.active ? "Vigilando · modo práctica" : "En pausa"}
        </Tag>
      </div>
      <p className="text-sm text-bruma">{watch.rule}</p>
      <p className="text-sm text-bruma">Último aviso: {watch.lastAlert}</p>
      <Button
        variant="secondary"
        className="min-h-9 self-start px-3 py-1.5 text-sm"
        aria-label={`${watch.active ? "Pausar" : "Reanudar"} ${watch.name}`}
        onClick={onToggle}
      >
        {watch.active ? "Pausar" : "Reanudar"}
      </Button>
    </Card>
  );
}
