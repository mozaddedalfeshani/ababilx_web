/* eslint-disable react/no-unescaped-entities -- legal prose */
import type { Metadata } from "next";
import DeletionGuide, { type GuideSection } from "@/components/legal/deletion-guide";
import { buildPageMetadata } from "@/lib/seo";

/** Exactly as on the Google Play listing: Play checks that the names match. */
const APP_NAME = "AbabilX - Chat, Calls & Work";
const LINK = "text-[#6366f1] hover:underline";
const EMAIL = (
  <a href="mailto:info@ababilx.com?subject=Child%20Safety" className={LINK}>
    info@ababilx.com
  </a>
);

export const metadata: Metadata = buildPageMetadata({
  title: "Child Safety Standards",
  description:
    "AbabilX's standards against child sexual abuse and exploitation (CSAE): what is prohibited, how to report it, and what we do.",
  path: "/child-safety",
});

const SECTIONS: GuideSection[] = [
  {
    title: "What is prohibited",
    intro: "Nobody may use AbabilX, in a chat, a group, a channel, a call or a profile, to:",
    items: [
      <>Create, share, ask for, store or link to <strong>child sexual abuse material (CSAM)</strong>, including drawn, edited or AI-generated material.</>,
      <><strong>Groom</strong> a child: build contact or trust with a child for sexual purposes.</>,
      <><strong>Sextort</strong> a child: threaten or pressure a child for sexual images, money or anything else.</>,
      <><strong>Sexualise</strong> a child in words, pictures, stickers or any other content.</>,
      <><strong>Traffic</strong> a child, or advertise, arrange or encourage the sexual exploitation of a child.</>,
    ],
  },
  {
    title: "How to report it",
    items: [
      <><strong>In the app, a message:</strong> long-press it and tap <strong>Report</strong>.</>,
      <><strong>In the app, a person or a group:</strong> open the chat, tap its name, then <strong>Report</strong>. You can block the person at the same time.</>,
      <><strong>By email:</strong> write to {EMAIL} with the subject "Child Safety". You do not need an account. Please describe what you saw, and <strong>do not attach or forward the images</strong>.</>,
      <><strong>If a child is in danger now,</strong> call your local police or emergency number first. In Bangladesh, call <strong>999</strong>, or the child helpline <strong>1098</strong>.</>,
    ],
  },
  {
    title: "What we do",
    items: [
      <>People on our team review reports. Child safety reports come first.</>,
      <>When a violation is confirmed we <strong>remove the content we can reach and ban the account</strong>, without a warning first.</>,
      <>We <strong>report confirmed CSAM</strong> to the National Center for Missing & Exploited Children (NCMEC) or the relevant regional or national authority, and keep the records the law requires.</>,
      <>We answer lawful requests from the authorities about child safety.</>,
    ],
  },
  {
    title: "Private chats",
    items: [
      <>Private chats are end-to-end encrypted, so we cannot read them or scan them. That is why reports matter: when you report a chat, the app sends us your copy of the recent messages so that we can review them.</>,
      <>AbabilX is for people aged 18 or older. If you believe a child is using it, please tell us.</>,
    ],
  },
];

export default function ChildSafetyPage() {
  return (
    <DeletionGuide
      title="Child safety standards"
      subtitle={`These standards apply to ${APP_NAME} (AbabilX Talk) and every other AbabilX service.`}
      highlight={{
        title: "Zero tolerance",
        body: (
          <>
            AbabilX strictly prohibits child sexual abuse and exploitation (CSAE) in any form. We
            remove it, ban the people behind it, and report it to the authorities.
          </>
        ),
      }}
      sections={SECTIONS}
      contact={
        <>
          Child safety contact for users, authorities and Google Play: {EMAIL}, with the subject
          "Child Safety".
        </>
      }
      updated="December 23, 2026"
    />
  );
}
