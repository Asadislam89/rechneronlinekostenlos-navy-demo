import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/CalcShell";
import { SITE, socialMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung von RechnerOnlineKostenlos — welche Daten wir erfassen, wofür wir sie nutzen und welche Rechte Sie haben.",
  alternates: { canonical: `${SITE.url}/datenschutzerklaerung` },
  ...socialMeta("/datenschutzerklaerung", "Datenschutzerklärung", "Datenschutzerklärung von RechnerOnlineKostenlos — welche Daten wir erfassen, wofür wir sie nutzen und welche Rechte Sie haben."),
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Startseite", href: "/" }, { label: "Datenschutzerklärung" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">Datenschutzerklärung</h1>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-navy-900/80 dark:text-white/80">
        <section>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            1. Datenschutz auf einen Blick
          </h2>
          <h3 className="mt-3 font-bold text-navy-900 dark:text-white">Allgemeine Hinweise</h3>
          <p className="mt-1">
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was
            mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website
            besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
            persönlich identifiziert werden können. Ausführliche Informationen
            zum Thema Datenschutz entnehmen Sie unserer unter diesem Text
            aufgeführten Datenschutzerklärung.
          </p>
          <h3 className="mt-3 font-bold text-navy-900 dark:text-white">
            Datenerfassung auf dieser Website
          </h3>
          <p className="mt-1">
            <strong>Wer ist für die Datenerfassung auf dieser Website verantwortlich?</strong>{" "}
            Die Datenverarbeitung auf dieser Website erfolgt durch den
            Websitebetreiber. Dessen Kontaktdaten können Sie dem{" "}
            <Link href="/impressum" className="underline hover:text-gold-600 dark:hover:text-gold-300">
              Impressum
            </Link>{" "}
            dieser Website entnehmen.
          </p>
          <p className="mt-1">
            <strong>Wie erfassen wir Ihre Daten?</strong> Ihre Daten werden zum
            einen dadurch erhoben, dass Sie uns diese mitteilen, z. B. wenn Sie
            uns per E-Mail kontaktieren. Andere Daten werden automatisch oder
            nach Ihrer Einwilligung beim Besuch der Website durch unsere
            IT-Systeme erfasst. Das sind vor allem technische Daten (z. B.
            Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die
            Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website
            betreten.
          </p>
          <p className="mt-1">
            <strong>Wofür nutzen wir Ihre Daten?</strong> Ein Teil der Daten wird
            erhoben, um eine fehlerfreie Bereitstellung der Website zu
            gewährleisten. Eine Analyse Ihres Nutzerverhaltens findet nicht
            statt.{" "}
            <strong>
              Alle Berechnungen auf dieser Website (z. B. Brutto-Netto-Rechner,
              Prozentrechner, Taschenrechner) laufen ausschließlich in Ihrem
              Browser ab; eingegebene Werte werden dabei nicht an unsere Server
              gesendet oder gespeichert.
            </strong>
          </p>
          <p className="mt-1">
            <strong>Welche Rechte haben Sie bezüglich Ihrer Daten?</strong> Sie
            haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft,
            Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu
            erhalten. Sie haben außerdem ein Recht, die Berichtigung oder
            Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur
            Datenverarbeitung erteilt haben, können Sie diese Einwilligung
            jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht,
            unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer
            personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein
            Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">2. Hosting</h2>
          <p className="mt-2">
            Wir hosten die Inhalte unserer Website bei einem externen
            Hosting-Anbieter. Wenn Sie unsere Website besuchen, erfasst der
            Anbieter verschiedene Logfiles inklusive Ihrer IP-Adresse. Die
            Verwendung des Hosting-Anbieters erfolgt auf Grundlage von Art. 6
            Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an einer
            möglichst zuverlässigen Darstellung unserer Website.
          </p>
          <p className="mt-2">
            Unser Hosting-Anbieter ist die Vercel Inc., 440 N Barranca
            Avenue #4133, Covina, CA 91723, USA. Dabei können Daten in die USA
            übertragen werden. Die Vercel Inc. ist nach dem EU-U.S. Data
            Privacy Framework zertifiziert, das ein angemessenes
            Datenschutzniveau für die Übermittlung in die USA gewährleistet
            (Art. 44 ff. DSGVO).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            3. Cookies und lokale Speicherung
          </h2>
          <p className="mt-2">
            Diese Website setzt keine Cookies — auch keine Tracking-Cookies —
            und sendet keine Daten an Werbenetzwerke. Nur zwei Einstellungen
            werden lokal in Ihrem Browser gespeichert (localStorage): Ihr
            gewähltes Farbschema (hell/dunkel) und der Vermerk, dass Sie den
            Hinweis zur lokalen Speicherung gesehen haben. Diese Daten
            verlassen Ihr Gerät nicht. Über den Link „Einstellungen
            zurücksetzen“ in der Fußzeile können Sie sie jederzeit löschen;
            der Hinweis erscheint dann erneut. Sollten künftig Statistik- oder
            Marketing-Dienste eingesetzt werden, fragen wir vorher Ihre
            Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
          </p>
          <p className="mt-2">
            Der Hilfe-Assistent (Chat-Schaltfläche unten rechts) kann Ihre
            Fragen zur Beantwortung an einen KI-Dienst senden: Die von Ihnen
            eingegebene Frage und die letzten Nachrichten des laufenden Chats
            werden dann an Anthropic (USA) übermittelt, damit dort eine
            Antwort erstellt wird. Wir selbst speichern Ihre Fragen nicht,
            werten sie nicht aus und setzen dafür keine Cookies. Bitte
            schreiben Sie keine persönlichen Daten (z. B. Name, Adresse,
            Steuer-ID oder Bankdaten) in den Chat. Ist der KI-Dienst nicht
            verfügbar, antwortet der Assistent mit fest hinterlegten
            Antworten direkt in Ihrem Browser, ohne dass Ihre Frage gesendet
            wird. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Beantwortung
            Ihrer Anfrage); die Übermittlung in die USA erfolgt auf Grundlage
            von Art. 44 ff. DSGVO. Alle Berechnungen der Rechner laufen
            weiterhin ausschließlich in Ihrem Browser; Ihre Rechner-Eingaben
            werden nicht gesendet.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            4. Kontaktaufnahme und Speicherdauer
          </h2>
          <p className="mt-2">
            Das Kontaktformular öffnet Ihr E-Mail-Programm (mailto); die
            Nachricht wird erst durch Sie versendet und bei uns nicht über ein
            Webformular gespeichert. Unsere Kontaktadresse ist ein
            Gmail-Postfach (Google); Ihre E-Mail wird daher von Google
            verarbeitet, wobei eine Übermittlung in die USA möglich ist. Google
            ist nach dem EU-U.S. Data Privacy Framework zertifiziert. E-Mails,
            die Sie uns senden, speichern wir nur so lange, wie es zur
            Bearbeitung Ihres Anliegens nötig ist, und löschen sie danach,
            sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            Server-Logfiles (u. a. IP-Adresse, Zeitpunkt, aufgerufene Seite)
            entstehen nur beim Hosting-Anbieter (siehe Abschnitt 2); wir selbst
            haben darauf keinen Zugriff, werten sie nicht aus und speichern
            keine eigenen Logfiles. Der Anbieter löscht seine Logfiles nach
            seinen eigenen Aufbewahrungsfristen.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            5. Ihre Rechte und Beschwerderecht
          </h2>
          <p className="mt-2">
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung,
            Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch
            gegen die Verarbeitung Ihrer personenbezogenen Daten. Erteilte
            Einwilligungen können Sie jederzeit mit Wirkung für die Zukunft
            widerrufen. Außerdem steht Ihnen ein Beschwerderecht bei der
            zuständigen Datenschutz-Aufsichtsbehörde zu. Wenden Sie sich dazu
            einfach per E-Mail an uns:{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="underline hover:text-gold-600 dark:hover:text-gold-300"
            >
              {SITE.email}
            </a>
            .
          </p>
        </section>

        <p className="text-xs text-navy-900/75 dark:text-white/75">
          Stand: {SITE.updated}
        </p>
      </div>
    </div>
  );
}
