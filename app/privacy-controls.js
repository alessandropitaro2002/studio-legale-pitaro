"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

const STORAGE_KEY = "studio-pitaro-privacy";
const CONSENT_VERSION = 1;
const OFF = { maps: false, analytics: false };
const ON = { maps: true, analytics: true };

const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3104.5940077166874!2d16.588876077191703!3d38.910398545935045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13400657afc14ba3%3A0x8cdb558eff6af5fd!2sAvv.%20Giuseppe%20Pitaro%20detto%20Pino!5e0!3m2!1sit!2sit!4v1776531339489!5m2!1sit!2sit";
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=Via%20Francesco%20Acri%2088%2088100%20Catanzaro";

const PrivacyContext = createContext(null);

function readChoice() {
  try {
    const record = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (
      record?.version === CONSENT_VERSION &&
      typeof record.maps === "boolean" &&
      typeof record.analytics === "boolean" &&
      Number.isFinite(Date.parse(record.savedAt))
    ) {
      return record;
    }
  } catch {
    // Se il browser non rende disponibile la scelta, i servizi restano spenti.
  }
  return null;
}

export function PrivacyProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const analyticsAllowed = useRef(false);

  useEffect(() => {
    function syncChoice() {
      const current = readChoice();
      const revoked = analyticsAllowed.current && current?.analytics !== true;
      analyticsAllowed.current = current?.analytics === true;
      setChoice(current);
      setReady(true);
      if (revoked) window.location.reload();
    }

    function handleStorage(event) {
      if (event.key === STORAGE_KEY || event.key === null) syncChoice();
    }

    syncChoice();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function saveChoice(next) {
    const record = {
      version: CONSENT_VERSION,
      savedAt: new Date().toISOString(),
      ...next,
    };
    const revoked = analyticsAllowed.current && !next.analytics;
    analyticsAllowed.current = false;

    try {
      if (revoked) window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      setChoice(OFF);
      setStorageError(true);
      setSettingsOpen(true);
      if (revoked && readChoice()?.analytics !== true) window.location.reload();
      return;
    }

    analyticsAllowed.current = next.analytics;
    setChoice(record);
    setStorageError(false);
    setSettingsOpen(false);
    if (revoked) window.location.reload();
  }

  function filterAnalyticsEvent(event) {
    if (!analyticsAllowed.current || readChoice()?.analytics !== true) return null;
    const url = new URL(event.url, window.location.origin);
    url.search = "";
    url.hash = "";
    return { ...event, url: url.href };
  }

  return (
    <PrivacyContext.Provider
      value={{ choice, ready, saveChoice, openSettings: () => setSettingsOpen(true) }}
    >
      {children}

      {ready && choice?.analytics && <Analytics beforeSend={filterAnalyticsEvent} />}

      {ready && (!choice || settingsOpen) && (
        <section
          aria-labelledby="privacy-preferences-title"
          className="fixed inset-x-4 bottom-24 z-[60] mx-auto max-h-[60vh] max-w-xl overflow-y-auto rounded-2xl border border-[#ddd1c2] bg-white p-5 text-[#1f1a17] shadow-2xl md:bottom-4"
        >
          <div className="flex items-start justify-between gap-4">
            <h2 id="privacy-preferences-title" className="text-lg font-semibold">
              Preferenze privacy
            </h2>
            <button
              type="button"
              aria-label="Chiudi le preferenze privacy"
              onClick={() => choice ? setSettingsOpen(false) : saveChoice(OFF)}
            >
              ✕
            </button>
          </div>
          <p className="mt-2 text-sm">
            Se abiliti le mappe, il browser si collega a Google. Vercel Analytics
            misura le visite al sito. Entrambe le opzioni sono facoltative. Puoi
            cambiare scelta dal footer.{" "}
            <a className="underline" href="/privacy-policy">Informativa privacy</a>
          </p>
          {storageError && (
            <p role="alert" className="mt-3 text-sm">
              Il browser non ha salvato la scelta. I servizi facoltativi sono
              disattivati in questa pagina.
            </p>
          )}
          <form
            key={choice?.savedAt ?? "initial"}
            className="mt-4 space-y-3 text-sm"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              saveChoice({ maps: form.has("maps"), analytics: form.has("analytics") });
            }}
          >
            <label className="flex items-center gap-2">
              <input type="checkbox" name="maps" defaultChecked={choice?.maps === true} />
              Mappe Google, per mostrare la posizione dello studio
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="analytics" defaultChecked={choice?.analytics === true} />
              Vercel Analytics, per misurare le visite al sito
            </label>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                className="rounded-full border border-current px-4 py-2"
                onClick={() => saveChoice(OFF)}
              >
                Rifiuta tutto
              </button>
              <button type="submit" className="rounded-full border border-current px-4 py-2">
                Salva preferenze
              </button>
              <button
                type="button"
                className="rounded-full border border-current px-4 py-2"
                onClick={() => saveChoice(ON)}
              >
                Accetta tutto
              </button>
            </div>
          </form>
        </section>
      )}
    </PrivacyContext.Provider>
  );
}

export function PrivacySettingsButton() {
  const { openSettings } = useContext(PrivacyContext);
  return (
    <button
      type="button"
      className="text-left underline underline-offset-4"
      onClick={openSettings}
    >
      Preferenze privacy
    </button>
  );
}

export function PrivacyMap({ height = 280 }) {
  const { choice, ready, saveChoice } = useContext(PrivacyContext);

  return (
    <div className="space-y-3 rounded-2xl bg-[#f7f4ee] p-4 text-sm text-[#1f1a17]">
      {choice?.maps ? (
        <iframe
          src={MAP_URL}
          title="Mappa dello Studio Legale Giuseppe Pitaro"
          height={height}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="block w-full rounded-xl border-0"
        />
      ) : (
        <>
          <p>
            Caricando la mappa, il browser si collega a Google. Consulta le{" "}
            <a className="underline" href="https://policies.google.com/privacy?hl=it">
              norme sulla privacy di Google
            </a>.
          </p>
          <button
            type="button"
            disabled={!ready}
            className="rounded-full border border-current px-4 py-2"
            onClick={() => saveChoice({ maps: true, analytics: choice?.analytics === true })}
          >
            Accetta e carica la mappa
          </button>
        </>
      )}
      <a
        className="block underline underline-offset-4"
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Apri in Google Maps
      </a>
    </div>
  );
}
