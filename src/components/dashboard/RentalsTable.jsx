import { ArrowRight, Radio } from "lucide-react";
import { STATUS_LABELS, TARIFFS, rentalCost } from "@/data/rentals";
import { minutes, pln, timeOfDay } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const statusClasses = {
  active: "bg-success-soft text-success border-transparent",
  completed: "bg-muted text-muted-foreground border-transparent",
  cancelled: "bg-destructive/10 text-destructive border-transparent",
};

export function RentalsTable({ rentals, liveMinutes }) {
  return (
    <div className="card-surface overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Przejazd / Rower</TableHead>
              <TableHead>Użytkownik</TableHead>
              <TableHead>Trasa</TableHead>
              <TableHead className="text-right">Czas trwania</TableHead>
              <TableHead>Taryfa</TableHead>
              <TableHead className="text-right">Koszt</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentals.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">
                  Brak wypożyczeń spełniających wybrane filtry.
                </TableCell>
              </TableRow>
            )}

            {rentals.map((rental) => {
              const dur = liveMinutes(rental);
              const isActive = rental.status === "active";
              return (
                <TableRow key={rental.id}>
                  <TableCell>
                    <div className="font-medium">#{rental.bikeId}</div>
                    <div className="text-xs text-muted-foreground">
                      {rental.id} · start {timeOfDay(rental.startedAt)}
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{rental.user}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="whitespace-nowrap">{rental.startStation}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      {rental.endStation ? (
                        <span className="whitespace-nowrap">{rental.endStation}</span>
                      ) : (
                        <span className="text-muted-foreground">{isActive ? "W trakcie" : "—"}</span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{rental.city}</div>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    <span className={cn("inline-flex items-center gap-1.5", isActive && "text-success font-medium")}>
                      {isActive && <Radio className="h-3.5 w-3.5 animate-pulse" />}
                      {minutes(dur)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="whitespace-nowrap">
                      {TARIFFS[rental.tariff].name}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {pln(rentalCost(rental, dur))}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge className={cn("whitespace-nowrap", statusClasses[rental.status])}>
                      {STATUS_LABELS[rental.status]}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
