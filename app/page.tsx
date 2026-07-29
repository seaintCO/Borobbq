"use client";

import { FormEvent, useState } from "react";

type Language = "en" | "es";

type MenuItem = {
  name: { en: string; es: string };
  price: string;
  description?: { en: string; es: string };
};

type MenuSection = {
  id: string;
  label: { en: string; es: string };
  intro?: { en: string; es: string };
  items: MenuItem[];
};

const PHONE_DISPLAY = "(615) 569-9799";
const PHONE_LINK = "+16155699799";
const signatureImages = [
  "/brisket-bowl.webp",
  "/full-rack-ribs.webp",
  "/loaded-bbq-nachos.webp",
];

const menuSections: MenuSection[] = [
  {
    id: "bowls",
    label: { en: "Bowls", es: "Bowls" },
    intro: {
      en: "Served with rice, beans, queso, pico, avocado, lettuce and fajita vegetables. Made fresh the day of service.",
      es: "Servidos con arroz, frijoles, queso, pico de gallo, aguacate, lechuga y vegetales estilo fajita. Todo fresco del día.",
    },
    items: [
      { name: { en: "Smoked Chicken", es: "Pollo Ahumado" }, price: "$15" },
      { name: { en: "Smoked Pulled Pork", es: "Cerdo Deshebrado Ahumado" }, price: "$15" },
      { name: { en: "Smoked Brisket", es: "Brisket Ahumado" }, price: "$18" },
      {
        name: { en: "Protein Bowl", es: "Protein Bowl" },
        price: "$15",
        description: {
          en: "Rice or diced sweet potatoes, lean ground beef, avocado, cottage cheese and sweet-spicy raw honey sauce.",
          es: "Arroz o camote en cubos, carne molida magra, aguacate, cottage cheese y salsa de miel cruda dulce y picante.",
        },
      },
    ],
  },
  {
    id: "burgers",
    label: { en: "Burgers", es: "Hamburguesas" },
    intro: {
      en: "All burgers include lettuce, tomato, sliced red onion and mayo. Mustard, ketchup and BBQ sauce available.",
      es: "Todas incluyen lechuga, tomate, cebolla morada y mayonesa. Mostaza, ketchup y salsa BBQ disponibles.",
    },
    items: [
      { name: { en: "Regular Burger", es: "Hamburguesa Regular" }, price: "$8.50" },
      { name: { en: "Cheeseburger", es: "Hamburguesa con Queso" }, price: "$9" },
      {
        name: { en: "Sunny Burger", es: "Sunny Burger" },
        price: "$12",
        description: {
          en: "Fried egg, bacon and American cheese.",
          es: "Huevo frito, tocino y queso americano.",
        },
      },
      {
        name: { en: "Hawaiian Burger", es: "Hamburguesa Hawaiana" },
        price: "$12",
        description: {
          en: "Pineapple, jalapeños and BBQ sauce.",
          es: "Piña, jalapeños y salsa BBQ.",
        },
      },
      {
        name: { en: "Fajita Burger", es: "Hamburguesa Fajita" },
        price: "$12",
        description: {
          en: "Fajita vegetables and American cheese.",
          es: "Vegetales estilo fajita y queso americano.",
        },
      },
    ],
  },
  {
    id: "sandwiches",
    label: { en: "Sandwiches", es: "Sándwiches" },
    intro: {
      en: "Add coleslaw, BBQ sauce, jalapeños, lettuce, tomato or onions for $0.50.",
      es: "Agrega coleslaw, salsa BBQ, jalapeños, lechuga, tomate o cebolla por $0.50.",
    },
    items: [
      { name: { en: "Smoked Pulled Pork", es: "Cerdo Deshebrado Ahumado" }, price: "$8" },
      { name: { en: "Smoked Pulled Chicken", es: "Pollo Deshebrado Ahumado" }, price: "$8" },
      { name: { en: "Smoked Brisket", es: "Brisket Ahumado" }, price: "$13" },
      {
        name: { en: "Smoked Italian Sausage", es: "Salchicha Italiana Ahumada" },
        price: "$12",
        description: {
          en: "Italian sausage on a baguette with sautéed onions, green peppers and jalapeños.",
          es: "Salchicha italiana en baguette con cebolla salteada, pimiento verde y jalapeños.",
        },
      },
    ],
  },
  {
    id: "favorites",
    label: { en: "Pit Favorites", es: "Favoritos del Ahumador" },
    items: [
      {
        name: { en: "Smoked Ribs — Half Rack", es: "Costillas Ahumadas — Media Orden" },
        price: "$14",
      },
      {
        name: { en: "Smoked Ribs — Full Rack", es: "Costillas Ahumadas — Orden Completa" },
        price: "$24",
      },
      {
        name: { en: "Smoked Wings — Half Dozen", es: "Alitas Ahumadas — Media Docena" },
        price: "$9",
        description: {
          en: "Served with ranch.",
          es: "Servidas con aderezo ranch.",
        },
      },
      {
        name: { en: "Smoked Wings — Dozen", es: "Alitas Ahumadas — Docena" },
        price: "$15",
        description: {
          en: "Served with ranch.",
          es: "Servidas con aderezo ranch.",
        },
      },
      {
        name: { en: "Loaded BBQ Nachos", es: "Nachos BBQ Preparados" },
        price: "$14",
        description: {
          en: "Queso, beans and BBQ sauce with pulled pork or pulled chicken. Choose BBQ, Buffalo or sweet-and-sour sauce.",
          es: "Queso, frijoles y salsa BBQ con cerdo o pollo deshebrado. Elige salsa BBQ, Buffalo o agridulce.",
        },
      },
    ],
  },
  {
    id: "sides",
    label: { en: "Sides & Sweets", es: "Acompañamientos y Postres" },
    items: [
      { name: { en: "Coleslaw — 12 oz", es: "Ensalada de Col — 12 oz" }, price: "$4" },
      { name: { en: "Fries", es: "Papas Fritas" }, price: "$3.50" },
      { name: { en: "Potato Salad — 12 oz", es: "Ensalada de Papa — 12 oz" }, price: "$4.50" },
      { name: { en: "Rice — 12 oz", es: "Arroz — 12 oz" }, price: "$4.50" },
      { name: { en: "House Mac & Cheese — 12 oz", es: "Mac & Cheese de la Casa — 12 oz" }, price: "$5" },
      { name: { en: "Beans — 12 oz", es: "Frijoles — 12 oz" }, price: "$4.50" },
      { name: { en: "Banana Pudding", es: "Pudín de Plátano" }, price: "$5" },
      { name: { en: "Oreo Cream Cheese Pudding", es: "Pudín de Oreo y Queso Crema" }, price: "$5" },
    ],
  },
  {
    id: "drinks",
    label: { en: "Drinks", es: "Bebidas" },
    items: [
      { name: { en: "Coke / Coke Zero", es: "Coca-Cola / Coca-Cola Zero" }, price: "$3.50" },
      { name: { en: "Sprite / Sprite Zero", es: "Sprite / Sprite Zero" }, price: "$3.50" },
      { name: { en: "BodyArmor — 20 oz", es: "BodyArmor — 20 oz" }, price: "$3.50" },
      { name: { en: "Alani", es: "Alani" }, price: "$3.50" },
      { name: { en: "Water", es: "Agua" }, price: "$2" },
    ],
  },
];

const copy = {
  en: {
    nav: ["Menu", "Catering", "Our Smoke", "Contact"],
    navTargets: ["menu", "catering", "story", "contact"],
    location: "Murfreesboro & Middle Tennessee",
    top: "Now booking private events, company lunches & celebrations",
    eyebrow: "Murfreesboro-born • Pit-smoked since 2024",
    titleA: "Smoke you can",
    titleB: "taste.",
    hero: "Bold Southern barbecue, smoked low and slow, served fresh from a local family-run food truck.",
    viewMenu: "Explore the menu",
    bookUs: "Book Boro BBQ",
    call: "Call",
    slow: "Low & slow",
    slowSub: "Real wood-smoked flavor",
    fresh: "Fresh daily",
    freshSub: "Prepared for every service",
    event: "Event ready",
    eventSub: "From 25 guests to a crowd",
    signaturesEyebrow: "From the pit",
    signaturesTitle: "Built around the smoke.",
    signaturesBody: "No shortcuts. Just deep smoke, honest ingredients and the kind of food people remember.",
    signatureCards: [
      ["Brisket Bowl", "Tender smoked brisket with the full fresh bowl lineup.", "$18"],
      ["Full Rack", "A full rack of pit-smoked ribs, ready to pull apart.", "$24"],
      ["Loaded Nachos", "Queso, beans, BBQ sauce and your choice of smoked meat.", "$14"],
    ],
    menuEyebrow: "The full lineup",
    menuTitle: "Come hungry.",
    menuBody: "Choose a category below. Add fries and a drink to an eligible entrée for $4.50.",
    cateringEyebrow: "Catering & events",
    cateringTitle: "Make the food the part they remember.",
    cateringBody: "Bring Boro BBQ to birthdays, weddings, church events, company lunches, neighborhood gatherings and private celebrations across Middle Tennessee.",
    eventTypes: ["Corporate lunches", "Weddings & birthdays", "Church & community", "Private parties"],
    planEvent: "Plan your event",
    storyEyebrow: "Born in the Boro",
    storyTitle: "Local roots. Serious smoke.",
    storyBody: "Boro BBQ began in 2024 with a simple idea: serve generous, fresh food with smoke in every bite and treat every guest like family. We bring that same care to the window, the catering table and every event we serve.",
    storyNote: "Family-run • Locally owned • Made fresh",
    bookingEyebrow: "Request a date",
    bookingTitle: "Tell us what you’re planning.",
    bookingBody: "Send your event details directly to Boro BBQ. We’ll follow up to confirm availability, service style and pricing.",
    fields: {
      name: "Your name",
      phone: "Phone number",
      date: "Event date",
      type: "Event type",
      guests: "Estimated guests",
      location: "Event location",
      message: "Anything we should know?",
    },
    placeholders: {
      name: "First and last name",
      phone: "(615) 555-0123",
      guests: "For example: 75",
      location: "City or venue",
      message: "Timing, menu ideas, service needs...",
    },
    types: ["Choose one", "Catering delivery", "Food truck service", "Corporate event", "Wedding", "Birthday / private party", "Church / community event", "Other"],
    send: "Text my request",
    sent: "Your messaging app should open with the event details ready to send.",
    formNote: "Submitting opens a prefilled text to Boro BBQ. Your date is confirmed only after the team replies.",
    direct: "Prefer to talk now?",
    directBody: "Call Boro BBQ for current location, same-day availability or event questions.",
    currentLocation: "Food truck location & hours vary. Call for today’s stop.",
    footerLine: "Real smoke. Fresh food. Boro hospitality.",
    rights: "Boro BBQ Co. All rights reserved.",
    priceNote: "Prices and availability may change. Please ask about allergy concerns before ordering.",
  },
  es: {
    nav: ["Menú", "Catering", "Nuestra Historia", "Contacto"],
    navTargets: ["menu", "catering", "story", "contact"],
    location: "Murfreesboro y Middle Tennessee",
    top: "Reservaciones abiertas para eventos, empresas y celebraciones",
    eyebrow: "Nacido en Murfreesboro • Ahumado desde 2024",
    titleA: "Sabor ahumado",
    titleB: "de verdad.",
    hero: "Barbecue sureño lleno de sabor, ahumado lentamente y servido fresco desde nuestro food truck familiar.",
    viewMenu: "Explorar el menú",
    bookUs: "Reserva Boro BBQ",
    call: "Llamar",
    slow: "Lento y al punto",
    slowSub: "Auténtico sabor ahumado",
    fresh: "Fresco cada día",
    freshSub: "Preparado para cada servicio",
    event: "Listos para tu evento",
    eventSub: "De 25 invitados a una multitud",
    signaturesEyebrow: "Desde el ahumador",
    signaturesTitle: "Todo comienza con el humo.",
    signaturesBody: "Sin atajos. Solo sabor profundo, ingredientes honestos y comida que la gente recuerda.",
    signatureCards: [
      ["Bowl de Brisket", "Brisket tierno y ahumado con todos los ingredientes frescos.", "$18"],
      ["Orden Completa", "Costillas ahumadas lentamente, listas para compartir.", "$24"],
      ["Nachos Preparados", "Queso, frijoles, salsa BBQ y tu carne ahumada favorita.", "$14"],
    ],
    menuEyebrow: "Todo el menú",
    menuTitle: "Ven con hambre.",
    menuBody: "Elige una categoría. Agrega papas fritas y bebida a un plato elegible por $4.50.",
    cateringEyebrow: "Catering y eventos",
    cateringTitle: "Haz que la comida sea lo más recordado.",
    cateringBody: "Lleva Boro BBQ a cumpleaños, bodas, eventos de iglesia, almuerzos de empresa, reuniones y celebraciones privadas en Middle Tennessee.",
    eventTypes: ["Almuerzos de empresa", "Bodas y cumpleaños", "Iglesias y comunidad", "Fiestas privadas"],
    planEvent: "Planea tu evento",
    storyEyebrow: "Nacido en el Boro",
    storyTitle: "Raíces locales. Humo en serio.",
    storyBody: "Boro BBQ comenzó en 2024 con una idea sencilla: servir comida fresca y generosa, con sabor ahumado en cada bocado, y tratar a cada invitado como familia. Llevamos ese mismo cuidado a la ventanilla, la mesa de catering y cada evento.",
    storyNote: "Negocio familiar • Dueños locales • Siempre fresco",
    bookingEyebrow: "Solicita una fecha",
    bookingTitle: "Cuéntanos qué estás planeando.",
    bookingBody: "Envía los detalles de tu evento directamente a Boro BBQ. Te responderemos para confirmar disponibilidad, servicio y precio.",
    fields: {
      name: "Tu nombre",
      phone: "Número de teléfono",
      date: "Fecha del evento",
      type: "Tipo de evento",
      guests: "Invitados estimados",
      location: "Ubicación del evento",
      message: "¿Qué más debemos saber?",
    },
    placeholders: {
      name: "Nombre y apellido",
      phone: "(615) 555-0123",
      guests: "Por ejemplo: 75",
      location: "Ciudad o lugar",
      message: "Horario, ideas del menú, tipo de servicio...",
    },
    types: ["Elige uno", "Entrega de catering", "Servicio de food truck", "Evento corporativo", "Boda", "Cumpleaños / fiesta privada", "Iglesia / evento comunitario", "Otro"],
    send: "Enviar solicitud por texto",
    sent: "Tu aplicación de mensajes debe abrir con los detalles listos para enviar.",
    formNote: "Al enviar, se abrirá un mensaje de texto para Boro BBQ. La fecha se confirma cuando el equipo responda.",
    direct: "¿Prefieres hablar ahora?",
    directBody: "Llama a Boro BBQ para conocer la ubicación de hoy, disponibilidad o información de eventos.",
    currentLocation: "La ubicación y el horario del food truck cambian. Llama para saber dónde estamos hoy.",
    footerLine: "Humo real. Comida fresca. Hospitalidad del Boro.",
    rights: "Boro BBQ Co. Todos los derechos reservados.",
    priceNote: "Los precios y la disponibilidad pueden cambiar. Pregunta sobre alergias antes de ordenar.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [activeMenu, setActiveMenu] = useState("bowls");
  const [submitted, setSubmitted] = useState(false);
  const t = copy[lang];
  const activeSection = menuSections.find((section) => section.id === activeMenu) ?? menuSections[0];

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      lang === "en" ? "Hi Boro BBQ! I’d like to request an event date." : "¡Hola Boro BBQ! Quiero solicitar una fecha para un evento.",
      "",
      `${t.fields.name}: ${form.get("name")}`,
      `${t.fields.phone}: ${form.get("phone")}`,
      `${t.fields.date}: ${form.get("date")}`,
      `${t.fields.type}: ${form.get("eventType")}`,
      `${t.fields.guests}: ${form.get("guests")}`,
      `${t.fields.location}: ${form.get("location")}`,
      `${t.fields.message}: ${form.get("message") || "—"}`,
    ].join("\n");
    const separator = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "&" : "?";
    setSubmitted(true);
    window.location.href = `sms:${PHONE_LINK}${separator}body=${encodeURIComponent(message)}`;
  }

  return (
    <main>
      <div className="announcement">
        <span>{t.top}</span>
        <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Boro BBQ home">
          <img src="/boro-bbq-logo.webp" alt="Boro BBQ Co." />
          <span>
            <strong>BORO BBQ</strong>
            <small>EST. 2024</small>
          </span>
        </a>
        <nav aria-label={lang === "en" ? "Main navigation" : "Navegación principal"}>
          {t.nav.map((item, index) => (
            <a key={item} href={`#${t.navTargets[index]}`}>{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-toggle" role="group" aria-label="Language">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
            <button className={lang === "es" ? "active" : ""} onClick={() => setLang("es")} aria-pressed={lang === "es"}>ES</button>
          </div>
          <a className="button button-small" href="#booking">{t.bookUs}</a>
        </div>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src="/boro-bbq-hero.webp" alt="" />
        <div className="hero-shade" />
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow light">{t.eyebrow}</p>
          <h1>{t.titleA}<br /><em>{t.titleB}</em></h1>
          <p className="hero-copy">{t.hero}</p>
          <div className="hero-actions">
            <a className="button button-fire" href="#menu">{t.viewMenu}</a>
            <a className="button button-ghost" href="#booking">{t.bookUs}</a>
          </div>
          <p className="hero-location"><span /> {t.location}</p>
        </div>
        <a className="scroll-cue" href="#signatures" aria-label="Scroll to featured dishes">
          <span>SCROLL</span><i />
        </a>
      </section>

      <section className="trust-strip" aria-label="Boro BBQ highlights">
        <article><b>01</b><div><strong>{t.slow}</strong><span>{t.slowSub}</span></div></article>
        <article><b>02</b><div><strong>{t.fresh}</strong><span>{t.freshSub}</span></div></article>
        <article><b>03</b><div><strong>{t.event}</strong><span>{t.eventSub}</span></div></article>
      </section>

      <section className="signatures section" id="signatures">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">{t.signaturesEyebrow}</p>
            <h2>{t.signaturesTitle}</h2>
          </div>
          <p>{t.signaturesBody}</p>
        </div>
        <div className="signature-grid">
          {t.signatureCards.map((card, index) => (
            <article className={`signature-card signature-${index + 1}`} key={card[0]}>
              <img
                className="signature-photo"
                src={signatureImages[index]}
                alt={card[0]}
              />
              <div className="card-number">0{index + 1}</div>
              <div>
                <span className="card-price">{card[2]}</span>
                <h3>{card[0]}</h3>
                <p>{card[1]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="menu-section section" id="menu">
        <div className="menu-intro">
          <p className="eyebrow">{t.menuEyebrow}</p>
          <h2>{t.menuTitle}</h2>
          <p>{t.menuBody}</p>
        </div>
        <div className="menu-shell">
          <div className="menu-tabs" role="tablist" aria-label={lang === "en" ? "Menu categories" : "Categorías del menú"}>
            {menuSections.map((section) => (
              <button
                role="tab"
                aria-selected={activeMenu === section.id}
                className={activeMenu === section.id ? "active" : ""}
                key={section.id}
                onClick={() => setActiveMenu(section.id)}
              >
                {section.label[lang]}
              </button>
            ))}
          </div>
          <div className="menu-panel" role="tabpanel" key={`${lang}-${activeSection.id}`}>
            <div className="menu-panel-heading">
              <span>THE BORO BBQ MENU</span>
              <h3>{activeSection.label[lang]}</h3>
              {activeSection.intro && <p>{activeSection.intro[lang]}</p>}
            </div>
            <div className="menu-items">
              {activeSection.items.map((item) => (
                <article className="menu-item" key={`${item.name.en}-${item.price}`}>
                  <div className="menu-item-line">
                    <h4>{item.name[lang]}</h4>
                    <i />
                    <strong>{item.price}</strong>
                  </div>
                  {item.description && <p>{item.description[lang]}</p>}
                </article>
              ))}
            </div>
            <div className="combo-banner">
              <span>+</span>
              <p>{lang === "en" ? "MAKE IT A COMBO — FRIES + DRINK" : "HAZLO COMBO — PAPAS + BEBIDA"}</p>
              <strong>$4.50</strong>
            </div>
            <p className="price-note">{t.priceNote}</p>
          </div>
        </div>
      </section>

      <section className="catering" id="catering">
        <div className="catering-image-wrap">
          <img src="/boro-bbq-catering.webp" alt={lang === "en" ? "A premium spread of smoked barbecue and Southern sides" : "Una mesa abundante de carnes ahumadas y acompañamientos sureños"} />
          <div className="catering-stamp"><b>FIRE</b><span>+</span><b>FLAVOR</b></div>
        </div>
        <div className="catering-copy">
          <p className="eyebrow light">{t.cateringEyebrow}</p>
          <h2>{t.cateringTitle}</h2>
          <p>{t.cateringBody}</p>
          <div className="event-type-grid">
            {t.eventTypes.map((item) => <span key={item}>{item}</span>)}
          </div>
          <a className="button button-fire" href="#booking">{t.planEvent}</a>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story-logo">
          <div className="logo-halo" />
          <img src="/boro-bbq-logo.webp" alt="Boro BBQ Co. Est. 2024" />
        </div>
        <div className="story-copy">
          <p className="eyebrow">{t.storyEyebrow}</p>
          <h2>{t.storyTitle}</h2>
          <p>{t.storyBody}</p>
          <strong>{t.storyNote}</strong>
        </div>
      </section>

      <section className="booking section" id="booking">
        <div className="booking-copy">
          <p className="eyebrow light">{t.bookingEyebrow}</p>
          <h2>{t.bookingTitle}</h2>
          <p>{t.bookingBody}</p>
          <div className="booking-direct">
            <span>{t.direct}</span>
            <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
            <p>{t.directBody}</p>
          </div>
        </div>
        <form className="booking-form" onSubmit={handleBooking}>
          <label>
            <span>{t.fields.name}</span>
            <input name="name" required placeholder={t.placeholders.name} autoComplete="name" />
          </label>
          <label>
            <span>{t.fields.phone}</span>
            <input name="phone" required placeholder={t.placeholders.phone} inputMode="tel" autoComplete="tel" />
          </label>
          <label>
            <span>{t.fields.date}</span>
            <input name="date" required type="date" />
          </label>
          <label>
            <span>{t.fields.type}</span>
            <select name="eventType" required defaultValue="">
              {t.types.map((item, index) => <option key={item} value={index === 0 ? "" : item} disabled={index === 0}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>{t.fields.guests}</span>
            <input name="guests" required placeholder={t.placeholders.guests} inputMode="numeric" />
          </label>
          <label>
            <span>{t.fields.location}</span>
            <input name="location" required placeholder={t.placeholders.location} />
          </label>
          <label className="full">
            <span>{t.fields.message}</span>
            <textarea name="message" rows={4} placeholder={t.placeholders.message} />
          </label>
          <button className="button button-dark full" type="submit">{t.send}</button>
          {submitted && <p className="form-success full" role="status">{t.sent}</p>}
          <p className="form-note full">{t.formNote}</p>
        </form>
      </section>

      <section className="contact-band" id="contact">
        <div>
          <p className="eyebrow light">{lang === "en" ? "Find the truck" : "Encuentra el food truck"}</p>
          <h2>{t.location}</h2>
          <p>{t.currentLocation}</p>
        </div>
        <a className="huge-phone" href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
      </section>

      <footer>
        <div className="footer-brand">
          <img src="/boro-bbq-logo.webp" alt="" />
          <div><b>BORO BBQ CO.</b><span>{t.footerLine}</span></div>
        </div>
        <div className="footer-links">
          <a href="#menu">{t.nav[0]}</a>
          <a href="#catering">{t.nav[1]}</a>
          <a href="#booking">{t.bookUs}</a>
          <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
        </div>
        <p>© {new Date().getFullYear()} {t.rights}</p>
      </footer>

      <div className="mobile-action-bar">
        <a href={`tel:${PHONE_LINK}`}>{t.call}</a>
        <a href="#booking">{t.bookUs}</a>
      </div>
    </main>
  );
}
