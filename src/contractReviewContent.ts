import { Language } from "./types";

export interface ContractReviewContent {
  hero: {
    breadcrumb?: {
      homeLabel: string;
      currentLabel: string;
    };
    label: string;
    headingLines: [string, string];
    subheading: string;
    body: string[];
    trustLine?: string;
    feeLabel: string;
    feeValue: string;
    contactLabel: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    copyAriaLabel: string;
  };
  approach: {
    label: string;
    heading: string;
    body: string[];
    closingStatement: string;
  };
  scope: {
    label: string;
    heading: string;
    intro: string;
    items: {
      num: string;
      title: string;
      body: string;
    }[];
  };
  example: {
    label: string;
    heading: string;
    context: string;
    originalLabel: string;
    originalDraft: string;
    redlineLabel: string;
    redlineSegments: {
      type: "text" | "del" | "ins";
      content: string;
    }[];
    explanationHeading: string;
    explanationParagraphs: string[];
    note: string;
  };
  contractTypes: {
    label: string;
    heading: string;
    intro: string;
    categories: string[];
    closing: string;
  };
  fees: {
    label: string;
    heading: string;
    intro: string;
    tiers: {
      code: string;
      title: string;
      fee: string;
      description: string;
    }[];
    closing: string;
  };
  process: {
    label: string;
    heading: string;
    steps: {
      num: string;
      title: string;
      body: string;
    }[];
  };
  partner: {
    label: string;
    heading: string;
    name: string;
    role: string;
    locationLabel: string;
    body: string[];
    profileLinkLabel: string;
    profileLinkHref: string;
  };
  faq: {
    label: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    label: string;
    heading: string;
    subheading: string;
    body: string;
    name: string;
    role: string;
    emailLabel: string;
    email: string;
    addressLabel: string;
    addressLines: string[];
    closingNote: string;
  };
}

export const contractReviewContent: Record<Language, ContractReviewContent> = {
  DE: {
    hero: {
      label: "COMMERCIAL LAW · CONTRACT REVIEW",
      headingLines: ["Mit KI erstellt.", "Anwaltlich geprüft."],
      subheading: "Ihr Entwurf. Meine juristische Erfahrung.",
      body: [
        "Sie haben mit ChatGPT, Claude oder einer anderen KI einen Vertrag für Ihr Unternehmen erstellt?",
        "Ich prüfe Ihren Entwurf persönlich, überarbeite die rechtlich und wirtschaftlich relevanten Stellen und erläutere Ihnen, worauf es ankommt.",
        "Persönliche anwaltliche Beratung. Zum vorab vereinbarten Festpreis."
      ],
      feeLabel: "HONORAR",
      feeValue: "Ab 500 € netto",
      contactLabel: "KONTAKT",
      email: "info@vardalegal.com",
      copyLabel: "Kopieren",
      copiedLabel: "Kopiert",
      copyAriaLabel: "E-Mail-Adresse info@vardalegal.com kopieren"
    },
    approach: {
      label: "02 / BERATUNGSANSATZ",
      heading: "Warum von vorne anfangen, wenn bereits ein Entwurf vorliegt?",
      body: [
        "Immer mehr Unternehmen nutzen künstliche Intelligenz, um ihre Verträge selbst vorzubereiten. Das kann eine sinnvolle und wirtschaftlich vernünftige Vorgehensweise sein.",
        "Ob die einzelnen Regelungen rechtlich wirksam sind, die wirtschaftlichen Interessen Ihres Unternehmens berücksichtigen und auch dann funktionieren, wenn etwas nicht nach Plan läuft, ist eine andere Frage.",
        "Hier setzt meine Beratung an. Ich prüfe den von Ihnen erstellten Vertragsentwurf, behalte gute Regelungen bei und ändere, was geändert werden sollte."
      ],
      closingStatement:
        "Sie müssen nicht für die Erstellung eines neuen Vertrags bezahlen, wenn Ihr bestehender Entwurf eine brauchbare Grundlage bietet."
    },
    scope: {
      label: "03 / LEISTUNGSUMFANG",
      heading: "Worauf es bei der Prüfung ankommt.",
      intro:
        "Bei der anwaltlichen Vertragsprüfung geht es nicht nur um die rechtliche Wirksamkeit einzelner Klauseln. Entscheidend ist auch, ob der Vertrag Ihren wirtschaftlichen Interessen entspricht und sich in der Praxis sinnvoll umsetzen lässt.",
      items: [
        {
          num: "01",
          title: "Rechtliche Wirksamkeit",
          body: "Sind die Regelungen rechtlich wirksam und durchsetzbar? Entspricht der Entwurf den einschlägigen Anforderungen des deutschen Rechts?"
        },
        {
          num: "02",
          title: "Wirtschaftliche Risiken",
          body: "Welche Verpflichtungen gehen Sie ein? Wo tragen Sie Risiken, die Sie möglicherweise nicht tragen wollen?"
        },
        {
          num: "03",
          title: "Fehlende Regelungen",
          body: "Was passiert, wenn die Zusammenarbeit nicht wie geplant verläuft? Welche für Ihr Unternehmen wichtigen Situationen regelt der Entwurf nicht ausreichend?"
        },
        {
          num: "04",
          title: "Konkrete Überarbeitung",
          body: "Ich überarbeite die relevanten Stellen im Vertragsentwurf und erläutere Ihnen die wesentlichen Änderungen und meine Empfehlung."
        }
      ]
    },
    example: {
      label: "04 / BEISPIEL",
      heading: "Was anwaltliche Prüfung konkret verändert.",
      context:
        "Ein Unternehmen erbringt laufende Dienstleistungen für einen Geschäftskunden. Der Vertragsentwurf sieht vor, dass der Kunde die Zusammenarbeit jederzeit mit sofortiger Wirkung beenden kann.",
      originalLabel: "URSPRÜNGLICHER ENTWURF",
      originalDraft:
        "Der Auftraggeber kann den Vertrag jederzeit mit sofortiger Wirkung kündigen. Bereits erbrachte Leistungen werden vergütet.",
      redlineLabel: "ANWALTLICHE ÜBERARBEITUNG",
      redlineSegments: [
        { type: "text", content: "Der Auftraggeber kann den Vertrag " },
        { type: "del", content: "jederzeit mit sofortiger Wirkung" },
        { type: "text", content: " " },
        { type: "ins", content: "ordentlich mit einer Frist von drei Monaten zum Monatsende" },
        { type: "text", content: " kündigen. " },
        { type: "del", content: "Bereits erbrachte Leistungen werden vergütet." },
        { type: "text", content: " " },
        {
          type: "ins",
          content:
            "Die vertraglichen Vergütungsansprüche bis zum Wirksamwerden der Kündigung sowie das Recht zur Kündigung aus wichtigem Grund bleiben unberührt."
        }
      ],
      explanationHeading: "Warum diese Änderung relevant sein kann.",
      explanationParagraphs: [
        "Die ursprüngliche Klausel berücksichtigt nicht, dass der Dienstleister Personal und Kapazitäten für die Vertragslaufzeit eingeplant haben könnte. Eine angemessene Kündigungsfrist kann dazu beitragen, dieses wirtschaftliche Risiko zu begrenzen.",
        "Welche Regelung im konkreten Fall sinnvoll und rechtlich tragfähig ist, hängt insbesondere vom Vertragstyp, den Interessen der Parteien und der vereinbarten Risikoverteilung ab."
      ],
      note: "Fiktives, vereinfachtes Beispiel zur Veranschaulichung des Beratungsansatzes. Keine zur Übernahme bestimmte Musterklausel."
    },
    contractTypes: {
      label: "05 / VERTRAGSARTEN",
      heading: "Verträge, mit denen Unternehmen arbeiten.",
      intro:
        "Ich prüfe insbesondere Vertragsentwürfe aus dem laufenden Geschäftsbetrieb sowie Verträge im Zusammenhang mit der Gründung und Entwicklung von Unternehmen.",
      categories: [
        "Dienstleistungsverträge",
        "Beratungs- und Freelancer-Verträge",
        "Geheimhaltungsvereinbarungen (NDA)",
        "Kooperationsverträge",
        "SaaS- und IT-Verträge",
        "Lizenzverträge",
        "Liefer- und Kundenverträge",
        "Allgemeine Geschäftsbedingungen (AGB)",
        "Vertriebsverträge",
        "Gesellschaftervereinbarungen"
      ],
      closing:
        "Die Prüfung erfolgt auf Grundlage des deutschen Rechts. Bei komplexeren Vertragswerken stimme ich Leistungsumfang und Honorar individuell mit Ihnen ab."
    },
    fees: {
      label: "06 / HONORAR",
      heading: "Klarer Auftrag. Fester Preis.",
      intro:
        "Vor Beginn der Prüfung wissen Sie, welche Leistungen Sie erhalten und was diese kosten.",
      tiers: [
        {
          code: "01 / CONTRACT REVIEW",
          title: "Überschaubare Vertragsentwürfe",
          fee: "500 € netto",
          description:
            "Für geeignete, überschaubare Vertragsentwürfe umfasst die Prüfung konkrete Änderungsvorschläge im Dokument, die Einordnung der wesentlichen rechtlichen und wirtschaftlichen Risiken sowie eine kurze persönliche Besprechung."
        },
        {
          code: "02 / EXTENDED REVIEW",
          title: "Komplexere Vertragsentwürfe",
          fee: "Ab 950 € netto",
          description:
            "Für umfangreichere oder wirtschaftlich besonders bedeutsame Vertragsentwürfe. Der Leistungsumfang kann insbesondere eine vertiefte Prüfung, eine überarbeitete Vertragsfassung, die Priorisierung von Verhandlungspunkten und eine persönliche Besprechung umfassen."
        }
      ],
      closing:
        "Welcher Leistungsumfang für Ihren Vertrag sinnvoll ist, klären wir vor der Mandatierung. Maßgeblich sind insbesondere die rechtliche Komplexität, die wirtschaftliche Bedeutung und der Umfang des Vertrags. Alle Honorare verstehen sich zzgl. gesetzlicher Umsatzsteuer."
    },
    process: {
      label: "07 / ABLAUF",
      heading: "Vom Entwurf zur Entscheidung.",
      steps: [
        {
          num: "01",
          title: "Kontakt aufnehmen",
          body: "Sie schildern mir per E-Mail kurz, um welchen Vertrag es geht und was Sie damit erreichen möchten."
        },
        {
          num: "02",
          title: "Auftrag und Honorar klären",
          body: "Nach Prüfung der Mandatsannahme stimmen wir Leistungsumfang, Honorar, Bearbeitungszeit und die Übermittlung der Vertragsunterlagen ab."
        },
        {
          num: "03",
          title: "Vertrag prüfen",
          body: "Ich prüfe Ihren Entwurf persönlich und überarbeite die rechtlich und wirtschaftlich relevanten Stellen im vereinbarten Umfang."
        },
        {
          num: "04",
          title: "Ergebnis besprechen",
          body: "Sie wissen, was geändert wurde, warum es geändert wurde und worauf es für Ihre Entscheidung ankommt."
        }
      ]
    },
    partner: {
      label: "08 / IHR ANSPRECHPARTNER",
      heading: "Ihr Vertrag wird von einem Wirtschaftsanwalt geprüft. Persönlich.",
      name: "Dr. Konstantin Filbinger",
      role: "Rechtsanwalt · Gründer von Varda Legal",
      locationLabel: "München",
      body: [
        "Vor der Gründung von Varda habe ich als Teil internationaler Kanzleiteams an komplexen gesellschaftsrechtlichen Mandaten, Transaktionen und strategischen Technologieprojekten gearbeitet.",
        "Heute berate ich mit Varda Gründer, Gesellschafter und Unternehmen direkt. Dazu gehört auch die Prüfung von Verträgen, die meine Mandanten selbst oder mithilfe von KI vorbereitet haben.",
        "Entscheidend ist für mich nicht, wer den ersten Entwurf geschrieben hat. Entscheidend ist, ob der Vertrag für Ihr Unternehmen funktioniert."
      ],
      profileLinkLabel: "MEHR ÜBER KONSTANTIN →",
      profileLinkHref: "/#konstantin"
    },
    faq: {
      label: "09 / HÄUFIGE FRAGEN",
      heading: "Was Sie vorab wissen sollten.",
      items: [
        {
          question: "Kann ich einen mit ChatGPT erstellten Vertrag anwaltlich prüfen lassen?",
          answer:
            "Ja. Varda Legal prüft Vertragsentwürfe, die Unternehmen selbst mit ChatGPT, Claude, Gemini oder anderen KI-Anwendungen erstellt haben. Die anwaltliche Prüfung erfolgt persönlich durch Rechtsanwalt Dr. Konstantin Filbinger auf Grundlage des deutschen Rechts."
        },
        {
          question: "Was kostet die anwaltliche Prüfung eines KI-generierten Vertrags?",
          answer:
            "Für geeignete, überschaubare B2B-Vertragsentwürfe bietet Varda Legal eine Vertragsprüfung zum Festpreis von 500 Euro netto an. Komplexere Vertragsentwürfe können im Rahmen eines Extended Reviews ab 950 Euro netto geprüft werden. Der konkrete Leistungsumfang und das Honorar werden vor der Mandatierung vereinbart."
        },
        {
          question: "Sind KI-generierte Verträge rechtswirksam?",
          answer:
            "Ein Vertrag ist nicht allein deshalb unwirksam, weil sein Entwurf mithilfe künstlicher Intelligenz erstellt wurde. Entscheidend sind insbesondere sein Inhalt, die rechtlichen Anforderungen, die Vereinbarungen der Parteien und gegebenenfalls die gesetzlich vorgeschriebene Form."
        },
        {
          question: "Muss mein Vertrag vollständig neu erstellt werden?",
          answer:
            "Nicht notwendigerweise. Brauchbare Regelungen können bestehen bleiben. Soweit der Entwurf ungeeignet ist oder wesentliche Regelungen fehlen, besprechen wir die erforderlichen Änderungen und den damit verbundenen Aufwand."
        },
        {
          question: "Erhalte ich einen überarbeiteten Vertrag oder nur eine Einschätzung?",
          answer:
            "Sie erhalten konkrete Änderungsvorschläge im Vertragsdokument sowie eine Einordnung der wesentlichen rechtlichen und wirtschaftlichen Risiken entsprechend dem vereinbarten Leistungsumfang. Die Ergebnisse werden persönlich mit Ihnen besprochen."
        },
        {
          question: "Prüft Varda Legal auch englischsprachige Verträge?",
          answer:
            "Ja. Varda Legal prüft deutsch- und englischsprachige Wirtschaftsverträge auf Grundlage des deutschen Rechts."
        },
        {
          question: "Wer prüft meinen Vertrag?",
          answer:
            "Die anwaltliche Prüfung erfolgt persönlich durch Rechtsanwalt Dr. Konstantin Filbinger, Gründer der Wirtschaftskanzlei Varda Legal in München."
        },
        {
          question: "Bietet Varda Legal die Vertragsprüfung deutschlandweit an?",
          answer:
            "Ja. Unternehmen, Gründer und Selbstständige können die Vertragsprüfung unabhängig von ihrem Standort in Deutschland anfragen. Die Zusammenarbeit kann vollständig digital erfolgen."
        },
        {
          question: "Prüft Varda Legal auch Verträge, die nicht mit KI erstellt wurden?",
          answer:
            "Ja. Auch selbst erstellte Vertragsentwürfe ohne KI-Unterstützung sowie Entwürfe von Geschäftspartnern können anwaltlich geprüft werden."
        },
        {
          question: "Wie lange dauert eine Vertragsprüfung?",
          answer:
            "Die Bearbeitungszeit hängt insbesondere vom Umfang, der rechtlichen Komplexität und der aktuellen Verfügbarkeit ab. Der Zeitrahmen wird vor der Beauftragung abgestimmt."
        },
        {
          question: "Wie übermittle ich meinen Vertrag?",
          answer:
            "Nehmen Sie zunächst per E-Mail unter info@vardalegal.com Kontakt auf und schildern Sie kurz Ihr Anliegen. Nach Prüfung der Mandatsannahme stimmen wir ab, wie Sie vertrauliche Vertragsdokumente übermitteln können."
        }
      ]
    },
    contact: {
      label: "10 / KONTAKT",
      heading: "Sie haben bereits einen Entwurf?",
      subheading: "Lassen Sie uns darüber sprechen.",
      body: "Schildern Sie mir kurz, um welchen Vertrag es geht und was Sie damit erreichen möchten. Ich melde mich persönlich bei Ihnen und teile Ihnen mit, welchen Leistungsumfang ich empfehle und mit welchem Honorar Sie rechnen können.",
      name: "Dr. Konstantin Filbinger",
      role: "Rechtsanwalt · Varda Legal",
      emailLabel: "E-MAIL",
      email: "info@vardalegal.com",
      addressLabel: "KANZLEISITZ",
      addressLines: ["Auenstraße 21", "80469 München"],
      closingNote:
        "Bitte senden Sie zunächst eine kurze Beschreibung Ihres Anliegens. Die Übermittlung vertraulicher Vertragsunterlagen stimmen wir anschließend ab."
    }
  },
  EN: {
    hero: {
      breadcrumb: {
        homeLabel: "HOME",
        currentLabel: "CONTRACT REVIEW"
      },
      label: "COMMERCIAL LAW · CONTRACT REVIEW",
      headingLines: ["Drafted with AI.", "Reviewed by a lawyer."],
      subheading: "Your draft. My legal expertise.",
      body: [
        "Have you used ChatGPT, Claude or another AI tool to draft a contract for your business?",
        "I personally review your draft, make the necessary amendments and explain the legal and commercial implications for your business.",
        "Personal legal advice. A fee agreed in advance."
      ],
      trustLine: "FOR BUSINESSES · GERMAN AND ENGLISH · THROUGHOUT GERMANY",
      feeLabel: "FEE",
      feeValue: "From €500 excl. VAT",
      contactLabel: "CONTACT",
      email: "info@vardalegal.com",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyAriaLabel: "Copy email address info@vardalegal.com"
    },
    approach: {
      label: "02 / APPROACH",
      heading: "Why start again when you already have a draft?",
      body: [
        "More and more businesses are using artificial intelligence to prepare their own contracts. This can be a sensible and commercially sound approach.",
        "Whether the individual provisions are legally effective, protect your commercial interests and work when things do not go according to plan is a different question.",
        "This is where my advice comes in. I review the contract you have prepared, retain provisions that work and amend those that need to change."
      ],
      closingStatement:
        "There is no need to pay for an entirely new contract if your existing draft provides a sound basis for the work."
    },
    scope: {
      label: "03 / SCOPE OF REVIEW",
      heading: "What matters when reviewing a contract.",
      intro:
        "Legal contract review is not simply about whether individual clauses are enforceable. A contract also needs to reflect your commercial interests and work in practice.",
      items: [
        {
          num: "01",
          title: "Legal effectiveness",
          body: "Are the provisions legally effective and enforceable? Does the draft meet the relevant requirements of German law?"
        },
        {
          num: "02",
          title: "Commercial risks",
          body: "What obligations are you assuming? Are you taking on risks that you would rather avoid?"
        },
        {
          num: "03",
          title: "Missing provisions",
          body: "What happens if the business relationship does not develop as planned? Which situations that matter to your business are insufficiently addressed?"
        },
        {
          num: "04",
          title: "Specific amendments",
          body: "I amend the relevant provisions in the draft and explain the principal changes and my recommendation."
        }
      ]
    },
    example: {
      label: "04 / EXAMPLE",
      heading: "What a legal review changes in practice.",
      context:
        "A business provides ongoing services to a commercial customer. The draft contract allows the customer to terminate the arrangement at any time with immediate effect.",
      originalLabel: "ORIGINAL DRAFT",
      originalDraft:
        "The customer may terminate the agreement at any time with immediate effect. Services already provided shall be paid for.",
      redlineLabel: "ILLUSTRATIVE LEGAL REVISION",
      redlineSegments: [
        { type: "text", content: "The customer may terminate the agreement " },
        { type: "del", content: "at any time with immediate effect" },
        { type: "text", content: " " },
        {
          type: "ins",
          content: "for convenience by giving three months' notice, effective at the end of a calendar month"
        },
        { type: "text", content: ". " },
        { type: "del", content: "Services already provided shall be paid for." },
        { type: "text", content: " " },
        {
          type: "ins",
          content:
            "The contractual entitlement to remuneration until termination takes effect and the right to terminate for cause remain unaffected."
        }
      ],
      explanationHeading: "Why this amendment may matter.",
      explanationParagraphs: [
        "The original clause does not take into account that the service provider may have allocated staff and capacity for the duration of the agreement. An appropriate notice period can help mitigate this commercial risk.",
        "The appropriate and legally effective provision will depend, among other things, on the type of contract, the parties' interests and the agreed allocation of risk."
      ],
      note: "A fictional, simplified example illustrating the approach to legal review. Not intended as a model clause for use in other contracts."
    },
    contractTypes: {
      label: "05 / TYPES OF CONTRACTS",
      heading: "The contracts businesses rely on.",
      intro:
        "I review contracts used in day-to-day business operations, as well as agreements relating to the establishment and development of companies.",
      categories: [
        "Services agreements",
        "Consultancy and freelance agreements",
        "Non-disclosure agreements (NDAs)",
        "Cooperation agreements",
        "SaaS and IT agreements",
        "Licence agreements",
        "Supply and customer agreements",
        "General terms and conditions",
        "Distribution agreements",
        "Shareholders' agreements"
      ],
      closing:
        "Contracts are reviewed on the basis of German law. For more complex agreements, I agree the scope of work and fees with you individually."
    },
    fees: {
      label: "06 / FEES",
      heading: "A clear scope. A fixed fee.",
      intro:
        "Before the review begins, you know what work will be carried out and what it will cost.",
      tiers: [
        {
          code: "01 / CONTRACT REVIEW",
          title: "Straightforward contract drafts",
          fee: "€500 excl. VAT",
          description:
            "For suitable, straightforward contracts, the review includes specific amendments to the draft, an assessment of the principal legal and commercial risks and a brief discussion with me."
        },
        {
          code: "02 / EXTENDED REVIEW",
          title: "More complex contract drafts",
          fee: "From €950 excl. VAT",
          description:
            "For longer or commercially more significant agreements. Depending on the agreed scope, the work may include a more detailed review, a revised contract draft, prioritisation of negotiation points and a personal discussion."
        }
      ],
      closing:
        "The appropriate scope of work is agreed before engagement, taking into account the legal complexity, commercial significance and length of the agreement. All fees are exclusive of applicable VAT."
    },
    process: {
      label: "07 / PROCESS",
      heading: "From draft to decision.",
      steps: [
        {
          num: "01",
          title: "Get in touch",
          body: "Send me a brief email explaining the type of contract and what you want to achieve."
        },
        {
          num: "02",
          title: "Agree the scope and fee",
          body: "Subject to engagement acceptance, we agree the scope of work, fee, timing and arrangements for sharing the relevant documents."
        },
        {
          num: "03",
          title: "Review the contract",
          body: "I personally review your draft and amend the legally and commercially relevant provisions within the agreed scope."
        },
        {
          num: "04",
          title: "Discuss the outcome",
          body: "You understand what has changed, why it has changed and what matters for your decision."
        }
      ]
    },
    partner: {
      label: "08 / YOUR LAWYER",
      heading: "Your contract is reviewed by a commercial lawyer. Personally.",
      name: "Dr. Konstantin Filbinger",
      role: "German-qualified lawyer · Founder of Varda Legal",
      locationLabel: "Munich",
      body: [
        "Before founding Varda, I worked as part of international law firm teams on complex corporate matters, transactions and strategic technology projects.",
        "Through Varda, I now advise founders, shareholders and businesses directly. This includes reviewing contracts that my clients have prepared themselves or drafted using AI.",
        "What matters to me is not who wrote the first draft. What matters is whether the contract works for your business."
      ],
      profileLinkLabel: "MORE ABOUT KONSTANTIN →",
      profileLinkHref: "/en/#konstantin"
    },
    faq: {
      label: "09 / FREQUENTLY ASKED QUESTIONS",
      heading: "What you should know before getting in touch.",
      items: [
        {
          question: "Can I have a contract drafted with ChatGPT reviewed by a German lawyer?",
          answer:
            "Yes. Varda Legal reviews contract drafts that businesses have prepared themselves using ChatGPT, Claude, Gemini or other AI tools. The legal review is carried out personally by German-qualified lawyer Dr. Konstantin Filbinger on the basis of German law."
        },
        {
          question: "How much does a legal review of an AI-generated contract cost?",
          answer:
            "For suitable, straightforward B2B contracts, Varda Legal offers a legal review for a fixed fee of €500 excluding VAT. More complex contracts can be reviewed under an Extended Review starting at €950 excluding VAT. The precise scope and fee are agreed before engagement."
        },
        {
          question: "Are AI-generated contracts legally valid?",
          answer:
            "A contract is not invalid simply because its draft was prepared using artificial intelligence. Its validity depends, among other things, on its contents, the applicable legal requirements, the parties' agreement and any mandatory formal requirements."
        },
        {
          question: "Does my contract need to be drafted again from scratch?",
          answer:
            "Not necessarily. Provisions that work can be retained. Where the draft is unsuitable or important provisions are missing, we discuss the necessary amendments and the work involved."
        },
        {
          question: "Will I receive an amended contract or merely a legal assessment?",
          answer:
            "You receive specific amendment proposals within the contract document and an assessment of the principal legal and commercial risks, in accordance with the agreed scope of work. The results are discussed with you personally."
        },
        {
          question: "Can Varda Legal review contracts written in English?",
          answer:
            "Yes. Varda Legal reviews commercial contracts written in German and English on the basis of German law."
        },
        {
          question: "Who reviews my contract?",
          answer:
            "Your contract is reviewed personally by Dr. Konstantin Filbinger, a German-qualified lawyer and founder of Varda Legal, a commercial law boutique based in Munich."
        },
        {
          question: "Does Varda Legal offer contract review services throughout Germany?",
          answer:
            "Yes. Businesses, founders and self-employed professionals can request a contract review regardless of where they are based in Germany. The engagement can be handled entirely remotely."
        },
        {
          question: "Does Varda Legal also review contracts that were not drafted using AI?",
          answer:
            "Yes. Contracts drafted independently without AI assistance, as well as drafts received from business partners, can also be reviewed."
        },
        {
          question: "How long does a contract review take?",
          answer:
            "Timing depends primarily on the length and legal complexity of the contract, as well as current availability. The timeframe is agreed before engagement."
        },
        {
          question: "How do I share my contract?",
          answer:
            "First, send a brief description of your matter to info@vardalegal.com. Following engagement acceptance checks, we agree how confidential contract documents should be shared."
        }
      ]
    },
    contact: {
      label: "10 / CONTACT",
      heading: "Already have a draft?",
      subheading: "Let's discuss it.",
      body: "Send me a brief description of the contract and what you want to achieve. I will respond personally and let you know what scope of work I recommend and what fee you can expect.",
      name: "Dr. Konstantin Filbinger",
      role: "German-qualified lawyer · Varda Legal",
      emailLabel: "EMAIL",
      email: "info@vardalegal.com",
      addressLabel: "MUNICH OFFICE",
      addressLines: ["Auenstraße 21", "80469 Munich, Germany"],
      closingNote:
        "Please initially send a brief description of your matter. We will then agree how confidential contract documents should be shared."
    }
  }
};
