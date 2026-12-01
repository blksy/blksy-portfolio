import { Code2, MapPin, Languages, Gamepad2, ScanFace } from "lucide-react";

import GamingPanel from "../../ui/GamingPanel";
import { playerProfile } from "../../../../data/playerProfile";

function PlayerCard() {
  const profileDetails = [
    {
      label: "Specialization",
      value: playerProfile.specialization,
      icon: Code2,
    },
    {
      label: "Location",
      value: playerProfile.location,
      icon: MapPin,
    },
    {
      label: "Languages",
      value: playerProfile.languages.join(" / "),
      icon: Languages,
    },
    {
      label: "Interests",
      value: playerProfile.interests.join(" & "),
      icon: Gamepad2,
    },
  ];

  return (
    <GamingPanel variant="purple" glow className="w-full min-w-0">
      {/* Card header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2 text-primary">
          <ScanFace size={18} aria-hidden="true" />

          <h2 className="font-mono text-sm uppercase tracking-wider">
            Player Profile
          </h2>
        </div>

        <span className="font-mono text-xs text-muted">ID: BLKSY_01</span>
      </div>

      {/* Player identity */}
      <div className="flex flex-col items-center py-8 text-center">
        <div className="relative mb-6">
          <div
            aria-hidden="true"
            className="
              absolute -inset-3 rounded-full
              border border-dashed border-primary/30
            "
          />

          <div
            className="
              flex size-28 items-center justify-center
              rounded-full border border-primary/60
              bg-background shadow-[0_0_30px_#a855f730]
              sm:size-32
            "
          >
            <Code2 size={56} className="text-secondary" aria-hidden="true" />
          </div>

          {playerProfile.available && (
            <span
              aria-hidden="true"
              className="
                absolute right-1 bottom-1 size-4
                rounded-full border-2 border-surface
                bg-green-400
              "
            />
          )}
        </div>

        <p className="font-pixel text-xl text-foreground">
          {playerProfile.username}
        </p>

        <p className="mt-3 font-mono text-sm uppercase text-primary">
          {playerProfile.role}
        </p>

        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
          Developer Class
        </p>
      </div>

      {/* Profile details */}
      <dl className="space-y-4 border-y border-border py-5">
        {profileDetails.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1"
          >
            <dt className="flex items-center gap-2 font-mono text-xs uppercase text-muted">
              <Icon size={16} className="text-primary" aria-hidden="true" />

              {label}
            </dt>

            <dd className="text-sm text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Technology tags */}
      <div className="py-5">
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
          Primary Tech Stack
        </h3>

        <ul className="flex flex-wrap gap-2">
          {playerProfile.technologies.map((technology) => (
            <li
              key={technology}
              className="
                rounded-sm border border-border
                bg-surface-elevated px-3 py-1.5
                font-mono text-xs text-secondary
              "
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>

      {/* Availability */}
      <div
        className="
          flex flex-wrap items-center justify-between
          gap-2 rounded-md border border-green-400/20
          bg-green-400/5 p-3 font-mono text-xs
        "
      >
        <div className="flex items-center gap-2 text-green-400">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-green-400"
          />

          {playerProfile.available ? "OPEN TO WORK" : "CURRENTLY UNAVAILABLE"}
        </div>

        <span className="text-muted">STATUS: ONLINE</span>
      </div>
    </GamingPanel>
  );
}

export default PlayerCard;
