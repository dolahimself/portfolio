import { chartScale, skillGroups } from "../content/skills";
import { RadarChart } from "./RadarChart";

export function SkillsGrid() {
  return (
    <section aria-labelledby="skills-heading" className="pt-20">
      <h2
        id="skills-heading"
        className="text-center text-4xl font-bold tracking-[-0.02em]"
      >
        Skills
      </h2>
      {/* {chartNote && <p className="mt-2 text-sm text-muted">{chartNote}</p>} */}
      <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="flex flex-col items-center">
            <h3 className="text-center text-xs font-bold tracking-[0.14em] text-accent uppercase">
              {group.title}
            </h3>
            <RadarChart
              title={group.title}
              axes={group.chart}
              scale={chartScale}
              className="mx-auto mt-4 max-w-[340px]"
            />
            <ul className="mt-6 space-y-3 text-center">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <span className="font-semibold text-ink">{skill.name}</span>
                  {skill.evidence && (
                    <span className="block text-sm text-muted">
                      {skill.evidence}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
