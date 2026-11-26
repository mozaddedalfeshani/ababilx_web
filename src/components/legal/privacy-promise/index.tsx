const PROMISES = [
  {
    title: "End-to-end encrypted",
    body: "Messages, photos, voice notes and files are locked on your device, each message with its own key that is deleted once read (a double ratchet, as in Signal). No government, no military, no hacker — not even us — can open them.",
  },
  {
    title: "Delivered, then deleted",
    body: "Our servers keep a message only until your phones have it. No chat history on our side to leak, seize, or hand over.",
  },
  {
    title: "No email, no phone needed",
    body: "Start New Chat with nothing but your phone. Email and phone number are always optional.",
  },
  {
    title: "Privacy mode",
    body: "One switch. Nobody sees you online, typing, or reading, nobody can find you by search, and nobody can add you to a group.",
  },
  {
    title: "Ghost Chat & Local Share",
    body: "Phone to phone, never through our servers, never stored. One tap on the flame wipes a Ghost Chat from both phones.",
  },
  {
    title: "No ads, no trackers",
    body: "No selling your data. Ever. Delete a chat or your account anytime.",
  },
];

/** The trust summary above the legal documents; the full terms follow it. */
export default function PrivacyPromise() {
  return (
    <section
      aria-labelledby="privacy-promise-title"
      className="mb-8 rounded-xl border border-[#312e81] bg-[#0c0c14] p-6"
    >
      <h2
        id="privacy-promise-title"
        className="text-2xl font-bold text-[#f8fafc]"
      >
        Your chats stay private
      </h2>
      <p className="mt-1 text-[#94a3b8]">
        <strong className="text-[#f1f5f9]">World-class</strong> secured
        messaging, built so you can trust it.
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {PROMISES.map((p) => (
          <li
            key={p.title}
            className="rounded-lg border border-[#1e293b] bg-[#050508] p-4"
          >
            <p className="font-semibold text-[#e2e8f0]">{p.title}</p>
            <p className="mt-1 text-sm text-[#94a3b8]">{p.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-[#94a3b8]">
        What we can and cannot see, and where these protections stop, is
        spelled out in Sections 2 and 3 of the Privacy Policy below.
      </p>
    </section>
  );
}
