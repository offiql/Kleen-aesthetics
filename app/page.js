"use client";
import { useState } from "react";
const categories = [
  [
    "Skin",
    "Thoughtful care for your skin, at every stage.",
    "Chemical Peels|Hydra Medi-Facials|Hydra Facial|Volite|Yuskin GFC|Microneedling with Dermapen|MNRF|Microneedling|Mesotone GSH|Mesotone TX|Medi Facials|Cosmelan|Q-Switch Laser / Carbon Facial|Laser Toning|Skin Boosters",
  ],
  [
    "Hair",
    "Personalised approaches to scalp and hair concerns.",
    "Platelet Rich Plasma (PRP)|Growth Factor Concentrate (GFC)|QR678 Hair Treatment|Hair Botox|Exosomes GF|Scalp Threads",
  ],
  [
    "Body",
    "Tailored aesthetic and body care.",
    "Laser Hair Reduction|Radio Frequency Cautery|Lipolaser|Aqualyx / Fatx|Mounjaro|Body Fillers|RF Skin Tightening|Weight Loss|EMS|NMS|Duo|Arm Tuck|Tummy Tuck|Hip Tuck|Full Body Tuck|Elixir Fat Burner Drips|HIFU Abdomen / Back|HIFU Arms / Thighs",
  ],
  [
    "Anti-Ageing",
    "A considered approach to facial aesthetics.",
    "Botox|Dermal Fillers|High Intensity Focused Ultrasound (HIFU)|Skin Exosomes / Exosomes LB|Profhilo|Thread Lift|Skin Boosters|Nucleoskin|Harmony Ca|Sculptra",
  ],
  [
    "Cosmetics",
    "Subtle details, individually considered.",
    "Microblading|Lip Micropigmentation|BB Glow",
  ],
  [
    "IV Therapy",
    "Wellness consultations tailored to individual needs.",
    "PCOS Drips|Wellness and Immunity Drips|Energy Drips|Headache Be Gone Drips|Hydration Drips|No More Hairfall Drips|Fat Burn Drips|Sports Reboot Drips|Glowing Skin Drips|Clear Skin Drips|Anti Aging Drips|Ultimate Skin Drips",
  ],
];
export default function Home() {
  const [active, setActive] = useState(0),
    [menu, setMenu] = useState(false),
    [name, setName] = useState(""),
    [service, setService] = useState("General consultation");
  return (
    <>
      <div className="top">
        DEHRADUN · SKIN / HAIR / LASER / WELLNESS{" "}
        <a href="tel:+918595031916">+91 85950 31916</a>
      </div>
      <header>
        <a href="#home">
          <img className="logo" src="/logo.png" alt="KLEEN Aesthetics" />
        </a>
        <button
          className="menu"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
        >
          Menu {menu ? "−" : "+"}
        </button>
        <nav className={menu ? "open" : ""}>
          {[
            ["Home", "home"],
            ["Our philosophy", "about"],
            ["Treatments", "treatments"],
            ["Contact", "contact"],
          ].map(([n, id]) => (
            <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
              {n}
            </a>
          ))}
        </nav>
        <a className="button headercta" href="#consultation">
          Book a consultation ↗
        </a>
      </header>
      <main>
        <section id="home" className="hero">
          <div className="heroText">
            <span className="eyebrow">THE ART OF PERSONALISED AESTHETICS</span>
            <h1>
              Beauty, in its
              <br />
              <em>most authentic</em>
              <br />
              form.
            </h1>
            <p>
              Discover a considered approach to skin, hair and wellness.
              Expert-led care, thoughtfully tailored to you.
            </p>
            <div className="actions">
              <a className="button" href="#consultation">
                Begin your journey ↗
              </a>
              <a className="textlink" href="#treatments">
                Explore treatments ↓
              </a>
            </div>
            <div className="heroFoot">01 / THE KLEEN EXPERIENCE</div>
          </div>
          <div className="portrait">
            <img src="/doctor.jpg" alt="Dr. Harleen Kaur Chatrath" />
            <div className="portraitLabel">
              <span>FOUNDER & MEDICAL DIRECTOR</span>
              <h3>Dr. Harleen Kaur Chatrath</h3>
            </div>
          </div>
        </section>
        <div className="ribbon">
          SKIN <i>✧</i> HAIR <i>✧</i> LASER <i>✧</i> WELLNESS
        </div>
        <section id="treatments" className="section">
          <div className="sectionHead">
            <div>
              <span className="eyebrow">02 / OUR EXPERTISE</span>
              <h2>
                Care designed <em>around you.</em>
              </h2>
            </div>
            <p>
              Explore our treatment collection. Every journey begins with
              understanding your individual needs.
            </p>
          </div>
          <div
            className="categories"
            role="group"
            aria-label="Treatment categories"
          >
            {categories.map(([title, desc], i) => (
              <button
                key={title}
                className={active === i ? "category selected" : "category"}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <small>0{i + 1}</small>
                <span>{title}</span>
                <p>{desc}</p>
                <b>↗</b>
              </button>
            ))}
          </div>
          <div className="catalog">
            <div>
              <span className="eyebrow">THE TREATMENT COLLECTION</span>
              <h2>{categories[active][0]}</h2>
              <p>{categories[active][1]}</p>
            </div>
            <div className="services">
              {categories[active][2].split("|").map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setService(s);
                    document
                      .getElementById("consultation")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {s}
                  <span>↗</span>
                </button>
              ))}
            </div>
          </div>
          <p className="note">
            Treatment suitability, risks and pricing are discussed during
            consultation. Results vary by individual.
          </p>
        </section>
        <section id="about" className="about section">
          <div className="aboutImage">
            <img src="/doctor.jpg" alt="Founder of KLEEN Aesthetics" />
          </div>
          <div>
            <span className="eyebrow">03 / MEET OUR FOUNDER</span>
            <h2>
              Expertise meets <em>individual care.</em>
            </h2>
            <h3>Dr. Harleen Kaur Chatrath</h3>
            <span className="note">Founder & Medical Director</span>
            <p>
              KLEEN Aesthetics is dedicated to redefining skin and hair care
              through innovative treatments and expert-led services. Our team
              offers customised solutions using modern technology and advanced
              treatment techniques.
            </p>
            <a className="textlink" href="#consultation">
              Meet us in Dehradun ↗
            </a>
          </div>
        </section>
        <section id="consultation" className="section consultation">
          <div>
            <span className="eyebrow">04 / YOUR JOURNEY STARTS HERE</span>
            <h2>
              Make time <em>for yourself.</em>
            </h2>
            <p>
              Tell us what you would like to explore. Contact our studio to
              arrange your consultation.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "tel:+918595031916";
            }}
          >
            <label>
              Your name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
              />
            </label>
            <label>
              Interested in
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option>General consultation</option>
                {categories.map(([title, , items]) => (
                  <optgroup key={title} label={title}>
                    {items.split("|").map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <a
              className="button"
              href={
                "https://wa.me/918595031916?text=" +
                encodeURIComponent(
                  `Hello KLEEN Aesthetics, I would like to enquire about ${service}.${name ? " My name is " + name + "." : ""}`,
                )
              }
              target="_blank"
              rel="noreferrer"
            >
              Enquire on WhatsApp ↗
            </a>
            <button className="textlink" type="submit">
              Prefer to call? +91 85950 31916
            </button>
            <small>Enquiries are not confirmed appointments.</small>
          </form>
        </section>
      </main>
      <footer id="contact">
        <img className="logo" src="/logo.png" alt="KLEEN Aesthetics" />
        <div>
          <h3>Visit our studio</h3>
          <p>
            G-12, Baba Fateh Singh Ji Enclave,
            <br />
            Race Course Rd, Guru Nanak Vihar,
            <br />
            Race Course, Dehradun
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kleen+Aesthetics+Race+Course+Dehradun"
            target="_blank"
            rel="noreferrer"
          >
            Get directions ↗
          </a>
        </div>
        <div>
          <h3>Connect with us</h3>
          <a href="tel:+918595031916">+91 85950 31916</a>
          <a href="https://www.instagram.com/kleen.aesthetics/">
            @kleen.aesthetics ↗
          </a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} KLEEN Aesthetics. All rights reserved.
        </div>
      </footer>
    </>
  );
}
