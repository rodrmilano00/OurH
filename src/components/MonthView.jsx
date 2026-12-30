import { useEffect, useState } from "react";
import { pad } from "../utils/dates.js";
import MonthMasthead from "./MonthMasthead.jsx";
import Letter from "./Letter.jsx";
import Gallery from "./Gallery.jsx";
import Countdown from "./Countdown.jsx";
import Smoke from "./Smoke.jsx";
import Field from "./Field.jsx";
import Snow from "./Snow.jsx";
import { IconArrowLeft, IconArrowRight } from "./icons.jsx";

export default function MonthView({
  hidden,
  months,
  active,
  now,
  fill,
  reduceMotion,
  onSelectMonth,
  onOpenPhoto,
}) {
  const [shown, setShown] = useState(active);
  const [shownUnlocked, setShownUnlocked] = useState(
    () => months[active]?.unlocked
  );
  const [swapping, setSwapping] = useState(false);
  /* "Leer más": revela la identidad/canción real del mes (mes 3) */
  const [revealed, setRevealed] = useState(false);
  /* El reveal también se resetea al ocultarse la vista: al volver,
     el mes arranca otra vez en su identidad base (smiths) */
  useEffect(() => setRevealed(false), [shown, hidden]);

  /* Cambio de capítulo (o apertura del candado): fundido de 150 ms
     antes de pintar el contenido nuevo. */
  useEffect(() => {
    const unlocked = months[active]?.unlocked;
    if (shown === active && shownUnlocked === unlocked) return;
    if (reduceMotion) {
      setShown(active);
      setShownUnlocked(unlocked);
      return;
    }
    setSwapping(true);
    const t = setTimeout(() => {
      setShown(active);
      setShownUnlocked(unlocked);
      setSwapping(false);
    }, 150);
    return () => clearTimeout(t);
  }, [active, shown, shownUnlocked, months, reduceMotion]);

  const shownMonth = months[shown];
  const prev = shown > 0 ? months[shown - 1] : null;
  const next = shown < months.length - 1 ? months[shown + 1] : null;
  const reveal = revealed ? shownMonth?.reveal : null;
  const viewTheme = reveal?.theme || shownMonth?.theme;
  const viewMonth =
    reveal && shownMonth
      ? {
          ...shownMonth,
          theme: viewTheme,
          title: reveal.title || shownMonth.title,
          song: reveal.song || shownMonth.song,
          letter: reveal.letter || shownMonth.letter,
        }
      : shownMonth;

  /* Al revelar, el tema del marco (header/pie) cambia con la pestaña */
  useEffect(() => {
    if (!revealed || !viewTheme) return;
    document.body.setAttribute("data-theme", viewTheme);
  }, [revealed, viewTheme]);

  return (
    <section
      className={
        "view month-view" + (viewTheme ? ` month-view--${viewTheme}` : "")
      }
      id="view-month"
      aria-labelledby="card-title"
      hidden={hidden}
    >
      {viewTheme === "bocanada" && <Smoke reduceMotion={reduceMotion} />}
      {viewTheme === "azul" && !hidden && (
        <Field reduceMotion={reduceMotion} />
      )}
      {viewTheme === "sprite" && !hidden && (
        <Snow reduceMotion={reduceMotion} />
      )}
      <div className="wrap">
        <article
          className={
            "month" +
            (viewTheme ? ` month--${viewTheme}` : "") +
            (swapping ? " is-out" : "")
          }
          id="month-card"
          data-month={shown}
        >
          {viewMonth &&
            (viewMonth.unlocked ? (
              <>
                <MonthMasthead month={viewMonth} />
                <div className="month__rule" aria-hidden="true"></div>
                <Letter
                  key={viewMonth.index + "-" + (revealed ? "r" : "s")}
                  text={fill(viewMonth.letter, viewMonth)}
                  clamp={!shownMonth?.reveal || revealed}
                  footer={
                    shownMonth?.reveal && !revealed ? (
                      <div className="revealcta">
                        <button
                          className="ghostbtn revealcta__btn"
                          type="button"
                          onClick={() => {
                            /* El giro de identidad usa el mismo fundido
                               del cambio de capítulo */
                            if (reduceMotion) {
                              setRevealed(true);
                              return;
                            }
                            setSwapping(true);
                            setTimeout(() => {
                              setRevealed(true);
                              setSwapping(false);
                            }, 150);
                          }}
                        >
                          <span>{shownMonth.reveal.cta || "Leer más"}</span>
                        </button>
                      </div>
                    ) : null
                  }
                />
                <Gallery
                  month={shownMonth}
                  fill={fill}
                  onOpenPhoto={onOpenPhoto}
                />
                <footer className="chapter__foot">
                  <div className="chapter__nav">
                    <button
                      className="ghostbtn"
                      type="button"
                      id="card-prev"
                      disabled={!prev || !prev.unlocked}
                      onClick={() => prev && onSelectMonth(prev.index)}
                    >
                      <IconArrowLeft />
                      <span>
                        {prev ? `Mes ${pad(prev.number)}` : "Primer mes"}
                      </span>
                    </button>
                    <button
                      className="ghostbtn"
                      type="button"
                      id="card-next"
                      disabled={!next || !next.unlocked}
                      onClick={() => next && onSelectMonth(next.index)}
                    >
                      <span>
                        {next ? `Mes ${pad(next.number)}` : "Último mes"}
                      </span>
                      <IconArrowRight />
                    </button>
                  </div>
                </footer>
              </>
            ) : (
              <>
                <MonthMasthead month={shownMonth} locked />
                <div className="month__rule" aria-hidden="true"></div>
                <div className="locked">
                  {shownMonth.manualLock ? (
                    <div className="locked__cd">
                      <div className="cd">
                        <span className="cd__num">?</span>
                        <span className="cd__key">por abrir</span>
                      </div>
                    </div>
                  ) : (
                    <Countdown
                      prefix="locked"
                      target={shownMonth.date}
                      now={now}
                    />
                  )}
                  <a className="ghostbtn" href="#inicio">
                    <IconArrowLeft />
                    <span>Volver al inicio</span>
                  </a>
                </div>
              </>
            ))}
        </article>
      </div>
    </section>
  );
}
