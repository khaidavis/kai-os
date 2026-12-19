import { skills } from "@/lib/portfolio";

export default function SkillsApp() {
  return (
    <ul>
      {skills.map((p) => (
        <li key={p.area} className="flex flex-col gap-0.5 border-b-2 border-line px-[18px] py-3 last:border-b-0">
          <span className="font-mono text-[11px] font-semibold tracking-widest opacity-80">{p.area}</span>
          <span className="text-lg font-black">{p.mix}</span>
          <span className="text-[13px] italic opacity-80">{p.name}</span>
        </li>
      ))}
    </ul>
  );
}
