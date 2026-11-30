import * as Icons from "lucide-react";

export default function ProgramCard({ program }) {
  const Icon = Icons[program.icon] || Icons.Heart;

  return (
    <div className="card flex flex-col h-full">
      {program.image ? (
        <div className="h-48 w-full overflow-hidden">
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="h-48 w-full bg-gradient-to-br from-brand-blue/10 to-brand-green/10 flex items-center justify-center">
          <Icon className="text-brand-blue" size={48} />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-brand-green uppercase">
          {program.category}
        </span>
        <h3 className="font-bold text-lg mt-1 mb-2">{program.title}</h3>
        <p className="text-slate-600 text-sm flex-grow">
          {program.description}
        </p>
      </div>
    </div>
  );
}
