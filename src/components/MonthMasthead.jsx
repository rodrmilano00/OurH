import { pad } from "../utils/dates.js";
import { IconLock } from "./icons.jsx";
import SongPlayer from "./SongPlayer.jsx";

export default function MonthMasthead({ month, locked }) {
  return (
    <header className="masthead">
      <div className="masthead__side">
        <p className="masthead__num od-nowrap">{pad(month.number)}</p>
        {!locked && (
          <SongPlayer
            key={`${month.number}-${month.song?.src || month.song?.title}`}
            song={month.song}
          />
        )}
      </div>
      <div className="masthead__copy">
        <h2 className="masthead__title" id="card-title">
          {month.title}
        </h2>
        {locked ? (
          <p className="masthead__date">
            {month.manualLock ? (
              <>
                Este disco todavía no está en el plato. Sonará cuando llegue
                su mes.
              </>
            ) : (
              <>
                Llega al plato el{" "}
                <span className="od-nowrap">{month.dateLabel}</span>. Hasta
                entonces no se ve ni la carta ni las fotos.
              </>
            )}
          </p>
        ) : (
          <p className="masthead__date">
            {month.dateLabel}
            {month.place && (
              <>
                {" "}
                <span className="masthead__sep" aria-hidden="true">
                  ·
                </span>{" "}
                <span className="masthead__place">{month.place}</span>
              </>
            )}
          </p>
        )}
        {!locked && month.song && (
          <p className="masthead__song mono">
            {month.song.title} · {month.song.artist} · {month.song.album} (
            {month.song.year})
          </p>
        )}
      </div>
      {locked && (
        <span className="masthead__mark" aria-hidden="true">
          <IconLock />
        </span>
      )}
    </header>
  );
}
