"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const types = ["Website", "Game", "Experiment", "Branding or design", "Something else"];
const budgets = ["Not sure yet", "Under $1,000", "$1,000 to $5,000", "$5,000 to $15,000", "Over $15,000"];

type Errors = Partial<Record<"name" | "email" | "type" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "offline" | "failed";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found: Errors = {};
    if (!d.name.trim()) found.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) found.email = "Enter an email address like name@example.com.";
    if (!d.type) found.type = "Choose the closest match.";
    if (d.message.trim().length < 10) found.message = "Describe the project in a sentence or two.";
    setErrors(found);
    setStatus("idle");
    const first = Object.keys(found)[0];
    if (first) { (form.current!.elements.namedItem(first) as HTMLElement).focus(); return; }

    setText(`Name: ${d.name}\nEmail: ${d.email}\nProject type: ${d.type}\nBudget: ${d.budget || "Not given"}\n\n${d.message}`);
    setCopied("");
    if (!endpoint) {
      setStatus("offline");
    } else {
      setStatus("sending");
      try {
        const r = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(d),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus("sent");
        form.current!.reset();
      } catch {
        setStatus("failed");
      }
    }
    setTimeout(() => result.current?.focus(), 0);
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied("Copied"); }
    catch { setCopied("Copying was blocked. Select the text above instead."); }
  };

  const bind = (n: keyof Errors) => ({
    id: n, name: n, className: "field",
    "aria-invalid": Boolean(errors[n]) || undefined,
    "aria-describedby": errors[n] ? `${n}-error` : undefined,
    onChange: () => errors[n] && setErrors({ ...errors, [n]: undefined }),
  });
  const error = (n: keyof Errors) => errors[n] && <p id={`${n}-error`} className="type-small mt-2 text-[#ffb3a3]">{errors[n]}</p>;

  return (
    <div>
      <form ref={form} onSubmit={submit} noValidate className="grid gap-x-8 gap-y-9 md:grid-cols-2">
        <div><label htmlFor="name">Name</label><input {...bind("name")} autoComplete="name" />{error("name")}</div>
        <div><label htmlFor="email">Email</label><input {...bind("email")} type="email" autoComplete="email" />{error("email")}</div>
        <div>
          <label htmlFor="type">Project type</label>
          <select {...bind("type")} defaultValue=""><option value="" disabled>Choose one</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
          {error("type")}
        </div>
        <div>
          <label htmlFor="budget">Budget <span className="soft">(optional)</span></label>
          <select id="budget" name="budget" className="field" defaultValue=""><option value="">Choose a range</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message">Project description</label>
          <textarea {...bind("message")} rows={5} placeholder="" />
          {error("message")}
        </div>
        <div className="md:col-span-2">
          <button className="btn w-full sm:w-auto" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
        </div>
      </form>

      <div ref={result} tabIndex={-1} role="status" className="outline-none">
        {status === "sent" && <Panel title="Message sent">Thanks. We have it and will reply to the address you gave.</Panel>}
        {(status === "offline" || status === "failed") && (
          <Panel title="Your message was not sent">
            <p>
              {status === "offline"
                ? "This form isn’t connected to an inbox yet."
                : "The form service didn’t respond. Check your connection and try again, or email us."}{" "}
              Here is what you wrote, ready to paste into an email to {site.email}{site.emailIsPlaceholder ? " (a placeholder address for now)" : ""}.
            </p>
            <pre className="type-small my-5 max-h-56 overflow-auto whitespace-pre-wrap border-l-2 border-cobalt pl-4 font-sans [overflow-wrap:anywhere]">{text}</pre>
            <div className="flex flex-wrap items-center gap-5">
              <button type="button" className="btn btn-line" onClick={copy}>Copy message</button>
              <span aria-live="polite">{copied}</span>
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="mt-10 bg-graphite p-6 md:p-8"><p className="type-sub mb-2">{title}</p><div className="soft">{children}</div></div>;
}
