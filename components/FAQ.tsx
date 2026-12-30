import { Plus } from "lucide-react";

const questions = [
  {
    q: "Comment se déroule un cours ?",
    a: "On se retrouve en visio. L’élève peut venir avec un exercice, une leçon ou sa dernière copie. On part de ce qui lui pose problème et on s’entraîne ensemble.",
  },
  {
    q: "Qui donne les cours ?",
    a: "C’est moi qui assure toutes les séances. Je suis professeur certifié de mathématiques et j’enseigne au collège.",
  },
  {
    q: "Pour quelles classes ?",
    a: "J’accompagne les collégiens de la 6e à la 3e, y compris pour la préparation du brevet.",
  },
  {
    q: "Puis-je déplacer ou annuler un cours ?",
    a: "Vous pouvez en faire la demande dans votre espace de réservation. Prévenez-moi plus de 24 h à l’avance. Passé ce délai, le cours reste normalement dû, sauf motif légitime examiné au cas par cas.",
  },
  {
    q: "Comment fonctionne le paiement ?",
    a: "Vous réglez sur Stripe. DojoMath n’a pas accès au numéro complet de votre carte.",
  },
  {
    q: "Où vérifier si le paiement sera renouvelé ?",
    a: "Pour la formule Progression, Stripe précise si le paiement est ponctuel ou récurrent avant que vous confirmiez. Aucun prélèvement n’est effectué sans votre accord.",
  },
];

export default function FAQ() {
  return (
    <div className="mt-3">
      {questions.map(({ q, a }) => (
        <details key={q} name="questions" className="group border-t border-[#b88a3b]/30">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-[.96rem] font-medium leading-snug hover:text-[#6f1022] [&::-webkit-details-marker]:hidden">
            {q}
            <Plus aria-hidden="true" className="shrink-0 text-[#6f1022] transition-transform group-open:rotate-45" size={18} />
          </summary>
          <p className="pb-3 pr-4 text-[.94rem] leading-6 text-[#55453f]">{a}</p>
        </details>
      ))}
    </div>
  );
}
