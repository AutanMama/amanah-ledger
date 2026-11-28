import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { mosque, people, ROLE_LABEL } from "../../data/seed";
import { usePrefs } from "../../context/PrefsContext";
import Wordmark from "../../components/brand/Wordmark";

const CAN = {
  treasurer: "Records donations and spending. Can't approve.",
  committee: "Approves or rejects spending above the limit.",
  chairman: "Records and approves, but never their own entries.",
  secretary: "Records donations and spending. Can't approve.",
};

export default function SignIn() {
  const { signIn } = usePrefs();
  const navigate = useNavigate();
  const from = useLocation().state?.from || "/desk";

  function choose(id) {
    signIn(id);
    navigate(from, { replace: true });
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_520px]">
      <div className="flex flex-col px-5 py-8 md:px-12 md:py-10">
        <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Public ledger
        </Link>
        <div className="mx-auto my-auto w-full max-w-[520px] py-12">
          <Wordmark />
          <h1 className="mt-8 text-[36px] leading-[1.05] font-bold">Committee desk</h1>
          <p className="mt-3 text-muted">
            {mosque.name} · {mosque.area}. This is a demo, so choose who to sign in as. Each role sees what it's allowed to do.
          </p>
          <ul className="mt-8 space-y-3">
            {people.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => choose(p.id)}
                  className="group flex w-full items-center justify-between gap-4 rounded-[10px] border border-line bg-card px-5 py-4 text-left hover:border-ink"
                >
                  <span>
                    <span className="block font-semibold">{p.name}</span>
                    <span className="label mt-1.5 block text-laterite">{ROLE_LABEL[p.role]}</span>
                    <span className="mt-2 block text-sm text-muted">{CAN[p.role]}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative hidden lg:block">
        <img src="/photos/entrance.webp" alt="Carved entrance of a mosque in Abuja with Arabic calligraphy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}
