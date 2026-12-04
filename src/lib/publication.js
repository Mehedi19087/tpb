export const OFFICE_ADDRESS =
  "১০৫০, নয়াপাড়া, দনিয়া, মোতালেব টাওয়ার, শনির আখড়া, কদমতলী, ঢাকা-১২৩৬।";

export const PUBLICATION_CREDITS = [
  {
    id: "editor-publisher",
    role: "সম্পাদক ও প্রকাশক",
    name: "ফয়সাল হাসান পারভেজ",
    title: "এলএল.বি (অনার্স)",
    englishRole: "Editor & Publisher",
    englishName: "Faysal Hasan Parvaj",
    englishTitle: "LL.B. (honours)",
  },
  {
    id: "chief-adviser",
    role: "প্রধান উপদেষ্টা",
    name: "আজিজ বাচ্চু",
    englishRole: "Chief Adviser",
    englishName: "Aziz Bachchu",
  },
];

export function withPublicationCredits(members) {
  const normalize = (value) =>
    (value || "").normalize("NFC").trim().toLowerCase().replace(/\s*(?::|ঃ)+\s*$/, "");
  const credits = new Set(
    PUBLICATION_CREDITS.flatMap(({ role, englishRole, name, englishName }) =>
      [role, englishRole, name, englishName].map(normalize)
    )
  );
  return [
    ...PUBLICATION_CREDITS,
    ...members.filter(({ role, name }) =>
      !credits.has(normalize(role)) && !credits.has(normalize(name))
    ),
  ];
}
