import { people, ROLE_LABEL } from "../../data/seed";
import { dateTime } from "../../lib/format";
import { usePrefs } from "../../context/PrefsContext";

const byId = (id) => people.find((p) => p.id === id);

function Signature({ heading, person, time, empty }) {
  return (
    <div>
      <p className="label text-muted">{heading}</p>
      <div className="mt-2 border-b-2 border-ink/70 pb-1.5">
        {person ? <span className="text-[17px] font-semibold">{person.name}</span> : <span className="text-muted">{empty}</span>}
      </div>
      {person && (
        <p className="mt-1.5 text-sm text-muted">
          {ROLE_LABEL[person.role]} · {dateTime(time)}
        </p>
      )}
    </div>
  );
}

export default function SignaturePair({ entry }) {
  const { t } = usePrefs();
  const secondHeading = entry.status === "rejected" ? t.rejectedBy : t.approvedBy;
  const secondEmpty = entry.status === "pending" ? t.pending : t.oneSignature;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Signature heading={t.recordedBy} person={byId(entry.recordedBy)} time={entry.recordedAt} />
      <Signature heading={secondHeading} person={byId(entry.decidedBy)} time={entry.decidedAt} empty={secondEmpty} />
    </div>
  );
}
