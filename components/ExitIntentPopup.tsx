"use client";

import { useState, useEffect } from "react";

export default function ExitIntentPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem("exitIntentShown")) {
        setShowPopup(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl"
        style={{ animation: "scale-in 0.3s ease-out" }}
      >
        {/* Close Button */}
        <button
          onClick={() => setShowPopup(false)}
          className="absolute right-4 top-4 text-2xl text-gray-400 hover:text-gray-600"
          aria-label="Kapat"
        >
          &times;
        </button>

        {!submitted ? (
          <>
            {/* Content */}
            <div className="mb-6 text-center">
              <span className="text-6xl">&#9208;&#65039;</span>
              <h3 className="mt-4 text-3xl font-bold text-gray-900">
                Bir Dakika!
              </h3>
              <p className="mt-3 text-gray-600">
                Kliniginiz icin ozel tasarruf hesabi cikaralim.
                <br />
                <span className="font-medium text-gray-900">
                  10 dakika icinde sizi arayalim mi?
                </span>
              </p>
            </div>

            {/* Form */}
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Adiniz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Telefon Numaraniz"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none"
              />
              <button
                onClick={() => {
                  if (phone.trim()) {
                    setSubmitted(true);
                  }
                }}
                className="w-full rounded-lg bg-green-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-green-700 hover:shadow-xl"
              >
                &#128222; 10 DAKIKADA ARAYALIM
              </button>
            </div>

            {/* Alternative */}
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
              <span>Veya:</span>
              <a
                href="mailto:info@klinikpilot.com"
                className="font-medium text-green-600 hover:underline"
              >
                info@klinikpilot.com
              </a>
              <span>&bull;</span>
              <a
                href="https://wa.me/905XXXXXXXXX?text=Merhaba,%20KlinikPilot%20hakkında%20bilgi%20almak%20istiyorum"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-green-600 hover:underline"
              >
                WhatsApp&apos;tan yazin
              </a>
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <span className="text-6xl">&#9989;</span>
            <h3 className="mt-4 text-2xl font-bold text-gray-900">
              Tesekkurler!
            </h3>
            <p className="mt-2 text-gray-600">
              En kisa surede sizi arayacagiz.
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-6 rounded-lg bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700"
            >
              Tamam
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
