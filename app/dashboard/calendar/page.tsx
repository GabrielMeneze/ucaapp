import { events } from "@/mock/mockData";
import { CalendarDays } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Calendário Acadêmico
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 md:text-base">
          Visualize provas, entregas de trabalhos e outros eventos importantes
          do seu semestre.
        </p>
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        {events.map((event, index) => (
          <div
            key={`${event.title}-${index.toString()}`}
            className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-medium text-slate-900">
                {event.title}
              </span>
              <span className="text-xs text-slate-500">{event.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

