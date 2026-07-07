import type { Metadata } from "next";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";
import "@/components/sections/legal/legal.css";

export const metadata: Metadata = {
  title: "Polityka prywatności | MDA Lakiernia",
  description:
    "Polityka prywatności i informacja o plikach cookies MDA Lakiernia Proszkowa (Wohyń). Kto jest administratorem danych, jakie dane zbieramy i jakie masz prawa (RODO).",
  robots: { index: false, follow: true },
};

export default function PolitykaPrywatnosci() {
  return (
    <>
      <main className="legal">
        <Topbar />
        <div className="legal-wrap">
          <span className="legal-kick">Informacje prawne</span>
          <h1>Polityka prywatności</h1>
          <p className="legal-updated">Ostatnia aktualizacja: 7 lipca 2026</p>

          <div className="legal-body">
            <section>
              <h2><span className="n">01</span>Administrator danych</h2>
              <p>
                Administratorem Twoich danych osobowych jest firma prowadząca lakiernię proszkową
                MDA, do której należy ta strona:
              </p>
              <div className="legal-data">
                <div className="row"><span className="k">Firma</span><span className="v">MDA Lakiernia Proszkowa Damian Maliszewski</span></div>
                <div className="row"><span className="k">Adres</span><span className="v">Piłsudskiego 43, 21-310 Wohyń, woj. lubelskie</span></div>
                <div className="row"><span className="k">NIP</span><span className="v">5381861232</span></div>
                <div className="row"><span className="k">REGON</span><span className="v">385594828</span></div>
                <div className="row"><span className="k">E-mail</span><span className="v"><a href="mailto:mdalakiernia@gmail.com">mdalakiernia@gmail.com</a></span></div>
                <div className="row"><span className="k">Telefon</span><span className="v"><a href="tel:+48798913095">+48 798 913 095</a>, <a href="tel:+48503545740">+48 503 545 740</a></span></div>
              </div>
            </section>

            <section>
              <h2><span className="n">02</span>Jakie dane zbieramy</h2>
              <p>Zbieramy tylko te dane, które sam nam przekazujesz, kontaktując się w sprawie wyceny lub zlecenia:</p>
              <ul>
                <li>imię lub nazwa, gdy podpisujesz wiadomość albo zamówienie,</li>
                <li>numer telefonu i adres e-mail, gdy chcesz, żebyśmy oddzwonili lub odpisali,</li>
                <li>treść wiadomości oraz zdjęcia elementów, które przesyłasz do wyceny,</li>
                <li>dane potrzebne do wystawienia dokumentu sprzedaży, gdy dochodzi do realizacji zlecenia.</li>
              </ul>
              <p>
                Formularz kontaktowy na stronie otwiera Twój własny program pocztowy z gotową treścią.
                Oznacza to, że wiadomość wysyłasz Ty ze swojej skrzynki, a strona nie przechowuje jej we
                własnej bazie.
              </p>
            </section>

            <section>
              <h2><span className="n">03</span>Cele i podstawy prawne przetwarzania</h2>
              <ul>
                <li><strong>Kontakt i wycena:</strong> odpowiedź na Twoje zapytanie (art. 6 ust. 1 lit. b i f RODO: podjęcie działań na Twoje żądanie oraz nasz uzasadniony interes w obsłudze zapytań).</li>
                <li><strong>Realizacja zlecenia:</strong> wykonanie usługi i rozliczenie (art. 6 ust. 1 lit. b i c RODO: umowa oraz obowiązki podatkowo-księgowe).</li>
                <li><strong>Dokumentacja realizacji:</strong> zdjęcia gotowych prac publikujemy w portfolio tylko za Twoją zgodą (art. 6 ust. 1 lit. a RODO).</li>
              </ul>
            </section>

            <section>
              <h2><span className="n">04</span>Jak długo przechowujemy dane</h2>
              <p>
                Korespondencję dotyczącą zapytań przechowujemy tak długo, jak jest to potrzebne do jej
                obsługi, a następnie przez czas przydatny dla naszego uzasadnionego interesu (np. ewentualne
                reklamacje). Dane z zrealizowanych zleceń i dokumentów księgowych przechowujemy przez okres
                wymagany przepisami podatkowymi (co do zasady 5 lat).
              </p>
            </section>

            <section>
              <h2><span className="n">05</span>Odbiorcy danych</h2>
              <p>
                Nie sprzedajemy Twoich danych. Możemy je powierzyć podmiotom, które wspierają nas w prowadzeniu
                działalności: dostawcy poczty e-mail, biuro rachunkowe, dostawca usług hostingowych strony.
                Każdy z nich przetwarza dane wyłącznie w zakresie niezbędnym do świadczonej nam usługi.
              </p>
            </section>

            <section>
              <h2><span className="n">06</span>Twoje prawa</h2>
              <p>W związku z przetwarzaniem danych masz prawo do:</p>
              <ul>
                <li>dostępu do swoich danych i otrzymania ich kopii,</li>
                <li>sprostowania danych, które są nieprawidłowe lub niekompletne,</li>
                <li>usunięcia danych oraz ograniczenia ich przetwarzania,</li>
                <li>wniesienia sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie,</li>
                <li>wycofania zgody w dowolnym momencie, gdy przetwarzanie odbywa się na jej podstawie,</li>
                <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).</li>
              </ul>
              <p>
                Aby skorzystać z tych praw, napisz na <a href="mailto:mdalakiernia@gmail.com">mdalakiernia@gmail.com</a> lub
                zadzwoń pod numer podany wyżej.
              </p>
            </section>

            <section id="cookies">
              <h2><span className="n">07</span>Pliki cookies</h2>
              <p>
                Strona korzysta wyłącznie z plików cookies niezbędnych do jej poprawnego działania oraz
                z pamięci przeglądarki potrzebnej do zapamiętania Twoich preferencji wyświetlania. Nie używamy
                cookies marketingowych ani nie profilujemy odwiedzających w celach reklamowych.
              </p>
              <p>
                Cookies możesz w każdej chwili usunąć lub zablokować w ustawieniach swojej przeglądarki.
                Zablokowanie plików niezbędnych może wpłynąć na działanie niektórych funkcji strony.
              </p>
            </section>

            <section>
              <h2><span className="n">08</span>Kontakt w sprawie danych</h2>
              <p>
                W każdej sprawie dotyczącej Twoich danych osobowych napisz na
                {" "}<a href="mailto:mdalakiernia@gmail.com">mdalakiernia@gmail.com</a> albo zadzwoń pod
                {" "}<a href="tel:+48798913095">+48 798 913 095</a>. Odpowiemy najszybciej, jak to możliwe.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
