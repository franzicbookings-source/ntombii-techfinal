"use client";

import { useState } from "react";

const whatsapp = `https://wa.me/27812360230?text=${encodeURIComponent("Hi Sabelo, I’d like to plan a website for the new year.")}`;

// A greeting card on the homepage, shown only in the festive season (festive.css). The message is in the page for screen readers
// whether the card is open or not; opening it is a visual flourish.
export function FestiveCard() {
  const [open, setOpen] = useState(false);
  return <section className="festive-card-section" aria-labelledby="festive-card-title">
    <div className="festive-card" data-open={open ? "true" : "false"}>
      <div className="festive-card-inside" id="festive-card-message">
        <p>Thank you to every business that trusted us with their website this year, from a restaurant launch in Newcastle to an online shop in Durban.</p>
        <p>Have a restful festive season. We’ll be ready when you are in the new year.</p>
        <p className="festive-card-signature">Sabelo and Sthembile</p>
        <a className="button button-blue" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
      </div>
      <div className="festive-card-cover" onClick={() => setOpen(!open)}>
        <div className="festive-card-front">
          <img src="/brand/festive/favicon.svg" width="84" height="84" alt="" />
          <h2 id="festive-card-title"><span className="festive-when-christmas">Merry Christmas</span><span className="festive-when-new-year">Happy new year</span></h2>
          <button type="button" aria-expanded={open} aria-controls="festive-card-message" onClick={event => { event.stopPropagation(); setOpen(!open); }}>{open ? "Close the card" : "Open the card"}</button>
        </div>
        <div className="festive-card-back" aria-hidden="true"><img src="/brand/ntombii-logo-light.svg" width="1200" height="200" alt="" /></div>
      </div>
    </div>
  </section>;
}
