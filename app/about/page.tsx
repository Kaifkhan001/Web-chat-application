// components/AboutSection.tsx
import React from "react";
import Image from "next/image";

type Detail = { label: string; value: string };
type Props = {
  name?: string;
  title?: string;
  bio?: string;
  details?: Detail[];
};

export default function AboutSection({
  name = "Kaif Khan",
  title = "Full-Stack Developer",
  bio = "I build interfaces and backend services. I enjoy simple, usable product design and clean code.",
  details = [
    { label: "Email", value: "kaifkhanksi7544@gmail.com" },
    { label: "Location", value: "Mumbai, India" },
    { label: "Role", value: "Student · Web Developer" },
  ],
}: Props) {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <section
        aria-labelledby="about-heading"
        className="grid gap-8 py-16 md:grid-cols-2 items-center"
      >
        {/* Text area */}
        <div>
          <h1 id="about-heading" className="text-3xl md:text-4xl font-extrabold leading-tight">
            {name}
          </h1>
          <p className="mt-2 text-sm md:text-base text-slate-300">{title}</p>

          <p className="mt-6 text-slate-200 max-w-prose">{bio}</p>

          <ul className="mt-6 grid gap-3 max-w-sm">
            {details.map((d) => (
              <li key={d.label} className="flex gap-3">
                <span className="min-w-[96px] text-sm font-medium text-slate-400">
                  {d.label}
                </span>
                <span className="text-sm text-slate-200 break-words">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image area: fills its box and is responsive. On mobile this appears below text. */}
        <div className=" w-full  rounded-xl  items-center grid grid-cols-1 justify-between shadow-lg mx-auto p-8 md:p-0 md:px-8">
          <Image
            src={"/profile.webp"}
            alt={"Profile portrait of Kaif Khan"}
            className="w-[18rem] h-full rounded-full" 
            width={200}
            height={200}
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </section>
    </main>
  );
}
