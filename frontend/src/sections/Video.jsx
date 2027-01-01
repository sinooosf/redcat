import { useState } from 'react';
import { Play, VideoCamera } from '@phosphor-icons/react';
import t, { video } from '../content.js';

/** The video file is only requested after the visitor presses play. */
export default function Video({ source = video }) {
  const [started, setStarted] = useState(false);
  const v = t.video;
  return (
    <section id="video" className="wrap pb-20 md:pb-28">
      <h2 className="display h2 m-0 text-center text-wine">{v.title}</h2>
      {source.src && <p className="mx-auto mb-0 mt-4 max-w-[34em] text-center text-[1.1rem] text-muted">{v.text}</p>}
      <div className="mx-auto mt-9 max-w-[940px] rounded-[30px] bg-ink p-2.5 shadow-[0_26px_60px_rgba(94,14,25,.25)] md:rounded-[40px] md:p-4">
        <div className="relative aspect-video overflow-hidden rounded-[21px] bg-blush md:rounded-[26px]">
          {!source.src && (
            <div className="grid h-full content-center justify-items-center gap-1 p-4 text-center">
              <VideoCamera size={40} weight="fill" className="text-red-deep" aria-hidden="true" />
              <p className="display h3 m-0 text-wine">{v.placeholder}</p>
              <p className="m-0 max-w-[30em] text-sm text-muted md:text-base">{v.placeholderText}</p>
            </div>
          )}
          {source.src && !started && (
            <button type="button" onClick={() => setStarted(true)} aria-label={v.play} className="group absolute inset-0 grid size-full place-items-center">
              {source.poster && <img src={source.poster} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />}
              <span className="relative grid size-20 place-items-center rounded-full bg-red-brand text-white group-hover:bg-red-deep"><Play size={34} weight="fill" /></span>
            </button>
          )}
          {source.src && started && (
            <video src={source.src} poster={source.poster || undefined} controls autoPlay playsInline className="size-full bg-ink object-contain">
              {source.captions && <track kind="captions" src={source.captions} srcLang={t.lang} label={v.captions} default />}
            </video>
          )}
        </div>
      </div>
    </section>
  );
}
