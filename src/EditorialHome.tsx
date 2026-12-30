import React from "react";
import { staticContentData } from "./staticContent";
const de = staticContentData.DE;
export default function EditorialHome({
  onLegal,
}: {
  onLegal: (page: "impressum" | "datenschutz") => void;
}) {
  return (
    <div className="editorial" id="home">
      <header id="oben">
        <a href="/">
          <b>Varda Legal</b>
        </a>
        <nav>
          <a href="#ma">M&A</a>
          <a href="#struktur">Corporate & Startups</a>
          <a href="#tech">Commercial & Tech</a>
          <a href="#ich">Konstantin</a>
          <a href="#mag">Quarterly</a>
          <a href="/vertragspruefung/">Vertragsprüfung</a>
          <a href="/en/" lang="en" aria-label="English">
            EN
          </a>
          <a className="navlink" href="#kontakt">
            Kontakt　↗
          </a>
        </nav>
        <details
          className="mob"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a"))
              e.currentTarget.open = false;
          }}
        >
          <summary>Menü</summary>
          <div>
            <a href="#ma">M&A</a>
            <a href="#struktur">Corporate & Startups</a>
            <a href="#tech">Commercial & Tech</a>
            <a href="#ich">Konstantin</a>
            <a href="#mag">Quarterly</a>
            <a href="/vertragspruefung/">Vertragsprüfung</a>
            <a href="/en/" lang="en" aria-label="English">
              EN
            </a>
            <a href="#kontakt">Kontakt</a>
          </div>
        </details>
      </header>
      <main>
        <article>
          <span className="eyebrow">
            Rechtsanwalt　·　Corporate &nbsp; / &nbsp; M&A &nbsp; / &nbsp; Tech
          </span>
          <h1>
            „Was würden Sie
            <br />
            an meiner Stelle
            <br />
            <em>tun?“</em>
          </h1>
          <p>
            <span className="ich">Ich</span> sage Ihnen klar, was ich an Ihrer
            Stelle tun würde und warum. Sie erfahren auch, welche Risiken
            bleiben und wo ich nachverhandeln würde.
          </p>
          <div className="action">
            <a href="#kontakt">
              <strong>Anliegen besprechen　↗</strong>
            </a>
            <a href="#arbeit">So arbeitet Varda　→</a>
          </div>
        </article>
        <img
          fetchPriority="high"
          className="photo"
          alt="Dr. Konstantin Filbinger"
          src="/editorial/hero.webp"
        />
      </main>
      <div className="wrap exp">
        <div>Dr. Konstantin Filbinger · Rechtsanwalt</div>
        <span>
          <em>9</em> Jahre Berufserfahrung
        </span>
        <span>
          <em>Über 55</em> Transaktionen begleitet
        </span>
      </div>
      <div className="wrap row line" id="ma">
        <img loading="lazy" className="ill" src="/editorial/knot.webp" alt="" />
        <section>
          <span className="eyebrow">M&A　·　Unternehmensverkauf</span>
          <h2>Und nach dem Verkauf?</h2>
          <p>
            Einer will am nächsten Morgen die Schlüssel abgeben. Eine andere
            will noch drei Jahre mit ihrem Team weiterarbeiten. Beide haben
            dasselbe Angebot auf dem Tisch. Mein Rat wäre ein anderer.
          </p>
          <p>
            Wer bleibt, sollte früh klären, was er künftig noch entscheiden
            darf. Besonders dann, wenn ein Teil des Kaufpreises davon abhängt,
            wie sich das Unternehmen entwickelt.
          </p>
          <details>
            <summary>Kauf und Verkauf über Grenzen hinweg</summary>
            <p>
              Ich berate Käufer und Verkäufer vom ersten Angebot bis zum
              Vollzug. Sitzt eine Partei im Ausland, stimme ich die deutschen
              Themen mit den beteiligten Kanzleien ab. Wer verhandelt was,
              welche Freigaben fehlen und was muss bis wann entschieden sein?
            </p>
          </details>
        </section>
      </div>
      <div className="dark" id="transaktion">
        <div className="wrap">
          <span className="eyebrow">Verkauf von klima&so an PYURE</span>
          <h2>
            „Ich hatte während des ganzen Prozesses nie das Gefühl, allein im
            Cockpit zu sitzen.“
          </h2>
          <small>Gesellschafter von klima&amp;so</small>
          <details>
            <summary>Die ganze Rückmeldung</summary>
            <p>{de.transactionDesc}</p>
            {de.testimonialQuotes.map((q) => (
              <p key={q}>{q}</p>
            ))}
          </details>
        </div>
      </div>
      <div className="wrap row" id="struktur">
        <section>
          <span className="eyebrow">Gründung & Beteiligung</span>
          <h2>Wie einfach geht’s?</h2>
          <p>
            Sie gründen zu zweit. Braucht jetzt schon jeder eine eigene Holding?
            Bevor wir weitere Gesellschaften aufsetzen, will ich wissen, was Sie
            mit den Gewinnen vorhaben und wen Sie später beteiligen möchten.
          </p>
          <p>
            Mit Ihrer Steuerberatung vergleichen wir die steuerlichen Folgen und
            den laufenden Aufwand. Dann entscheiden wir, welche Struktur sich
            für Sie lohnt.
          </p>
          <details>
            <summary>
              Startups &amp; Scale-ups · Wenn ein Investor dazukommt
            </summary>
            <p>
              Wer darf künftig bei einer Einstellung, einem Kredit oder dem
              Verkauf mitentscheiden? Wir spielen die Beschlüsse durch, die Sie
              im nächsten Jahr tatsächlich fassen wollen. Dann verhandeln wir
              die Zustimmungsrechte.
            </p>
          </details>
        </section>
        <img
          loading="lazy"
          className="ill"
          src="/editorial/corporate.webp"
          alt=""
        />
      </div>
      <div className="wrap row line" id="tech">
        <img loading="lazy" className="ill" src="/editorial/tech.webp" alt="" />
        <section>
          <span className="eyebrow">Commercial & Tech　·　Vertragsprüfung</span>
          <h2>Was haben Sie dem Kunden versprochen?</h2>
          <p>
            Ihr größter Kunde möchte die Software exklusiv nutzen. Meint er die
            Lösung, die Sie für ihn entwickelt haben? Oder auch die Bausteine,
            die Sie beim nächsten Kunden wieder brauchen?
          </p>
          <p>
            Bevor ich die Klausel formuliere, möchte ich wissen, was Sie morgen
            noch verkaufen wollen.
          </p>
          <details>
            <summary>{de.mandatesList[3].title}</summary>
            <p>{de.mandatesList[3].body}</p>
          </details>
          <a className="link" href="/vertragspruefung/">
            Zur Vertragsprüfung　↗
          </a>
        </section>
      </div>
      <div className="soft" id="arbeit">
        <div className="wrap work">
          <img
            loading="lazy"
            src="/editorial/desk.webp"
            alt="Konstantin Filbinger am Schreibtisch"
          />
          <section>
            <span className="eyebrow">So arbeite ich</span>
            <h2>Was muss bis Freitag entschieden sein?</h2>
            <p>
              Am Freitag sitzen Sie dem Käufer gegenüber. Er will, dass Sie noch
              zwei Jahre im Unternehmen bleiben. Sie wollen in sechs Monaten
              raus.
            </p>
            <p>
              Meine erste Frage wäre, wofür er Sie so lange braucht. Geht es um
              die drei wichtigsten Kunden? Dann würde ich ihm die gemeinsame
              Übergabe dieser Kunden anbieten und einen festen Termin für Ihren
              Ausstieg verhandeln.
            </p>
            <p>
              Was wir dafür im Vertrag ändern müssen, formuliere ich direkt.
              Auftrag und Honorar klären wir vorab.
            </p>
          </section>
        </div>
      </div>
      <div className="wrap row" id="mag">
        <img
          loading="lazy"
          className="cover"
          src="/editorial/quarterly.webp"
          alt="VARDA Quarterly – Das höhere Angebot"
        />
        <section>
          <span className="eyebrow">
            Varda Quarterly　·　Ausgabe 1　·　2027
          </span>
          <h2>Das höhere Angebot</h2>
          <p>
            Martin Keller verkauft sein Unternehmen. Ein Käufer bietet bis zu 30
            Millionen Euro. Beim anderen hätte Martin am Tag des Verkaufs eine
            Million mehr auf dem Konto.
          </p>
          <p className="note">Welches Angebot würden Sie annehmen?</p>
          <p>
            Eine fiktive Verhandlung und die Frage, wer nach dem Verkauf noch
            Einfluss auf den Kaufpreis hat.
          </p>
          <a className="link" href="/quarterly/das-hoehere-angebot.pdf" download="Varda-Quarterly-1-2027-Das-hoehere-Angebot.pdf">Ausgabe herunterladen ↓ (PDF · 26 Seiten · 1,3 MB)</a>
        </section>
      </div>
      <div className="wrap row line bio" id="ich">
        <section>
          <span className="eyebrow">Rechtsanwalt　·　München</span>
          <h2>Dr. Konstantin Filbinger</h2>
          <p className="teaching">
            Ich kenne die Standards internationaler Großkanzleien. Und ich kenne
            den Mittelstand.
          </p>
          <p>
            Meine Mandanten profitieren davon, dass ich weiß, wann es sich
            lohnt, den Aufwand einer Großtransaktion zu betreiben. Und wann
            nicht.
          </p>
          <p>
            In neun Jahren habe ich mehr als 55 Transaktionen begleitet. Beim
            Verkauf von klima&amp;so an PYURE war ich mit Varda der
            federführende Anwalt der Verkäufer.
          </p>
          <p>
            Bei THEOPARK habe ich in einer mittelständischen
            Transaktionsboutique gearbeitet. Bei Ashurst war ich Teil der Teams,
            die Siemens Energy beim Verkauf von Geschäftsbereichen und FNZ beim
            Kauf der Fondsdepot Bank beraten haben.
          </p>
          <p>
            Meine letzte Station vor der Gründung von Varda war PwC Legal. Bei
            HWF habe ich gelernt, bei W&amp;I-Versicherungen genau hinzusehen,
            welche Risiken der Käufer am Ende selbst trägt.
          </p>
          <p>
            Am Berlin College of Business and Technology unterrichte ich
            internationale Studierende auf Englisch. Im Bachelor lehre ich{" "}
            <i>Private Law</i>, im Master{" "}
            <i>International Business Law and Tax Strategy</i>.
          </p>
          <p>
            Ich zeige meinen Studierenden, welche Spielräume das Recht ihnen
            lässt und wie sie sich mit klugen Entscheidungen Optionen
            offenhalten. Wer heute einen Investor an Bord holt, sollte wissen,
            wen er morgen für die nächste Finanzierungsrunde um Zustimmung
            bitten muss.
          </p>
          <details>
            <summary>Weitere Erfahrung bei Ashurst</summary>
            {de.experienceCases.map((c) => (
              <p key={c.num}>
                {c.parties} · {c.summary}
                <br />
                {c.attribution}
              </p>
            ))}
          </details>
          <details>
            <summary>Referendariat</summary>
            <p>
              Während meines Referendariats war ich bei CMS und absolvierte
              meine Anwaltsstation bei Freshfields in München.
            </p>
          </details>
        </section>
        <figure>
          <img
            loading="lazy"
            id="draw"
            className="ill"
            src="/editorial/drawing.webp"
            alt="Gezeichnetes Porträt von Konstantin Filbinger"
          />
        </figure>
      </div>
      <div className="dark end" id="kontakt">
        <div className="wrap">
          <span className="eyebrow">Kontakt</span>
          <h2>Was haben Sie vor?</h2>
          <a href="mailto:info@vardalegal.com">info@vardalegal.com ↗</a>
          <a href="tel:+4915560961182">+49 155 60961182</a>
          <a href={de.contactWhatsappHref}>
            WhatsApp {de.contactWhatsappDisplay} ↗
          </a>
          <p>
            {de.contactWhatsappNotice} {de.contactConfidentialityNote}
          </p>
          <div className="bottom line">
            <b>Varda Legal</b>
            <div>Auenstraße 21 · 80469 München</div>
            <a href="#navigator">Navigator</a>
            <button onClick={() => onLegal("impressum")}>Impressum</button>
            <button onClick={() => onLegal("datenschutz")}>Datenschutz</button>
            <a href="#oben">Nach oben　↑</a>
          </div>
        </div>
      </div>
    </div>
  );
}
