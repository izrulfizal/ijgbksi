"use client";
import { useEffect, useState } from "react";
const scopes = [
  [
    "01",
    "Global business & corporate strategy",
    "Strategic resilience, digital human resources, change management and cross-border knowledge management.",
  ],
  [
    "02",
    "Sustainability & ESG integration",
    "Circular economy, sustainable supply chains, green governance and zero-waste strategies. SDGs 8, 12 and 13.",
  ],
  [
    "03",
    "Innovation & emerging technologies",
    "IT, FinTech, digital marketing, e-commerce and smart tourism and hospitality.",
  ],
  [
    "04",
    "Public policy & digital communication",
    "E-governance, ethical AI, zero-trust cybersecurity, digital equity and user acceptance. SDGs 4, 10 and 16.",
  ],
];
const policies = [
  [
    "Publication frequency",
    "Two issues annually, with a maximum of 12 papers per issue and 24 per year. Publication months are pending confirmation.",
  ],
  [
    "Screening for plagiarism",
    "Turnitin / iThenticate screening at editorial triage. Maximum similarity: 15%; individual source ceiling: 3%. Excess similarity or clear self-plagiarism leads to desk rejection. Suspected misconduct is investigated under COPE guidelines.",
  ],
  [
    "Authorship",
    "Substantial intellectual contributions only, documented using CRediT roles. Changes to authorship require a signed statement from all co-authors and Editor-in-Chief approval.",
  ],
  [
    "Open access",
    "Immediate open access under Creative Commons Attribution 4.0 International (CC BY 4.0), with appropriate attribution.",
  ],
  [
    "Artificial intelligence",
    "AI tools cannot be authors. Generative AI use must be disclosed in an AI Usage Statement before references. Synthetic data is prohibited except for justified technical optimisation studies on machine learning architectures.",
  ],
  [
    "Conflicts of interest",
    "Authors declare funding and competing interests. Reviewers and editors recuse themselves where conflicts arise, including shared affiliations or co-authorship within three years.",
  ],
  [
    "Research misconduct",
    "Fabrication, manipulation, falsification, citation manipulation and hidden duplicate submissions are investigated under COPE protocols. Review may be suspended and institutions contacted.",
  ],
  [
    "Corrections and retractions",
    "Post-publication critiques and replication studies are considered. Corrections are linked to original articles; verified serious misconduct may result in formal retraction.",
  ],
  [
    "Data availability and reproducibility",
    "A Data Availability Statement is mandatory. Public deposit of datasets and analytical code is encouraged; restricted data must be justified on legal, ethical or commercial privacy grounds.",
  ],
  [
    "Ownership and management",
    "Owned and managed by Nilai University, Malaysia, operating from the Faculty of Business and Sciences with Nilai University Press support. Editorial decisions remain independent.",
  ],
  [
    "Digital preservation",
    "The policy identifies LOCKSS, CLOCKSS, MyJurnal and the National Library of Malaysia as preservation channels. Participation and deposit status are pending verification for public launch.",
  ],
];
const review = [
  [
    "Manuscript submission",
    "Future OJS portal",
    "Submit manuscript and required declarations.",
  ],
  [
    "Initial editorial triage",
    "1–3 days",
    "Scope, formatting and ethics screening; desk rejection where necessary.",
  ],
  [
    "Double-blind peer review",
    "14–21 days",
    "Minimum two external or international expert reviewers.",
  ],
  [
    "Section editor evaluation",
    "Decision stage",
    "Accept, minor revision, major revision or reject.",
  ],
  ["Editor-in-Chief sign-off", "Final stage", "Final editorial approval."],
];
function Globe() {
  return (
    <div className="globe" aria-hidden="true">
      <div className="orbit" />
      <div className="sphere">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `rotateY(${i * 15}deg)` }} />
        ))}
        {[-60, -40, -20, 0, 20, 40, 60].map((a) => (
          <b
            key={a}
            style={{
              width: `${Math.cos((a * Math.PI) / 180) * 100}%`,
              height: `${Math.cos((a * Math.PI) / 180) * 100}%`,
              transform: `translate(-50%,-50%) translateY(${Math.sin((a * Math.PI) / 180) * 145}px) rotateX(90deg)`,
            }}
          />
        ))}
      </div>
      <span className="satellite" />
      <small>GLOBAL RESEARCH NETWORK / 01</small>
    </div>
  );
}
export default function Page() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
    document.documentElement.classList.add("enhanced");
    const scroll = () => {
      if (!reduced.matches)
        document.documentElement.style.setProperty(
          "--scroll",
          `${Math.min(window.scrollY, 900) * 0.18}px`,
        );
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <>
      <header>
        <a className="brand" href="#home">
          <img src="/Nilailogo.png" alt="Nilai University logo placeholder" />
          <span>
            NILAI UNIVERSITY<small>IJGBKSI</small>
          </span>
        </a>
        <button
          className="menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          Menu
        </button>
        <nav className={menu ? "open" : ""}>
          {[
            ["About", "about"],
            ["Scope", "scope"],
            ["Review", "review"],
            ["Editorial board", "board"],
            ["Timeline", "timeline"],
            ["Policies", "policies"],
          ].map(([t, id]) => (
            <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
          <a className="navcta" href="#submit" onClick={() => setMenu(false)}>
            Submissions ↗
          </a>
        </nav>
      </header>
      <main id="home">
        <section className="hero">
          <div className="heroGrid">
            <div>
              <p className="eyebrow">NILAI UNIVERSITY PRESS · MALAYSIA</p>
              {/* <div className="status">PROPOSED JOURNAL · SENATE SHOWCASE</div> */}
              <h1>
                Knowledge.
                <br />
                <em>Sustainability.</em>
                <br />
                Innovation.
              </h1>
              <p className="fullname">
                International Journal of Global Business Knowledge,
                Sustainability and Innovation
              </p>
              <p className="muted">
                A cross-disciplinary platform for doctoral and post-doctoral
                research.
              </p>
              <div className="actions">
                <a className="primary" href="#about">
                  Explore the journal
                </a>
                <a className="secondary" href="#submit">
                  Submission information
                </a>
              </div>
            </div>
            <div className="art">
              <div className="blob" />
              <Globe />
              <span className="floatnote note1">✳ Ideas in motion</span>
              <span className="floatnote note2">Open knowledge ↗</span>
              <span className="floatnote note3">Research for tomorrow</span>
            </div>
          </div>
          <div className="stats">
            {[
              ["02", "Issues annually"],
              ["24", "Maximum papers annually"],
              ["02+", "Expert reviewers"],
              ["Open", "Access · CC BY 4.0"],
            ].map(([n, t]) => (
              <div key={t}>
                <strong>{n}</strong>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="ticker" aria-hidden="true">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                Knowledge ✳ Sustainability ✳ Innovation ✳ Open access ✳{" "}
              </span>
            ))}
          </div>
        </div>
        <section id="about" className="light reveal">
          <p className="eyebrow">01 / ABOUT THE JOURNAL</p>
          <div className="split">
            <h2>Research beyond disciplinary boundaries.</h2>
            <div>
              <p>
                IJGBKSI connects technological transformation, corporate
                strategy and public governance with the United Nations
                Sustainable Development Goals. It prioritises multidisciplinary
                frameworks, systematic literature reviews and empirical models.
              </p>
              <p>
                Published by Nilai University Press, with independent editorial
                decision-making and a focus on advanced academic rigour.
              </p>
            </div>
          </div>
        </section>
        <section id="scope" className="light reveal">
          <p className="eyebrow">02 / RESEARCH DOMAINS</p>
          <h2>Four interconnected pillars.</h2>
          <div className="cards">
            {scopes.map(([n, t, d]) => (
              <article className="tile" key={n}>
                <span className="number">{n} /</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <h3 className="subheading">Manuscript categories</h3>
          <div className="three">
            {[
              [
                "Original research articles",
                "Advanced empirical or theoretical research.",
              ],
              [
                "Systematic literature reviews & meta-analyses",
                "Rigorous evaluations of research paradigms and conceptual frameworks.",
              ],
              [
                "Policy white papers & strategic blueprints",
                "Socio-technical frameworks and architecture guides for policy and institutions.",
              ],
            ].map(([t, d]) => (
              <article className="tile" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
                <small>DOUBLE-BLIND · OPEN ACCESS</small>
              </article>
            ))}
          </div>
        </section>
        <section id="review" className="dark reveal">
          <p className="eyebrow">03 / EDITORIAL RIGOUR</p>
          <h2>From submission to decision.</h2>
          <p className="muted">
            Independent double-blind review through the planned Open Journal
            Systems workflow.
          </p>
          <div className="steps">
            {review.map(([t, time, d], i) => (
              <article key={t}>
                <span className="stepnum">0{i + 1}</span>
                <div>
                  <small>{time}</small>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="muted">
            Reviewers are selected for verified expertise and freedom from
            conflicts. Editorial board submissions follow the same process under
            an independent guest editor. Timeframes are indicative, not
            guarantees.
          </p>
        </section>
        <section id="board" className="light reveal">
          <p className="eyebrow">04 / THE PEOPLE BEHIND THE JOURNAL</p>
          <h2>Meet the minds.</h2>
          <p>Editorial leadership and multidisciplinary reviewer teams.</p>

<div className="leadership">
  {[
    {
      role: "Institutional Chair",
      name: "Dr Benedict Valentine Arulanandam PhD",
      initials: "BV",
      email: "",
    },
    {
      role: "Executive Editor & Architect",
      name: "Dr Muhamad Izzuddin",
      initials: "MI",
      email: "dr.izzuddin@nilai.edu.my",
    },
    {
      role: "Managing Editor",
      name: "Dr Tan Cheng Yoke",
      initials: "TY",
      email: "drcytan@nilai.edu.my",
    },
    {
      role: "Technical Expert",
      name: "Mr. Izrulfizal Saufihamizal",
      initials: "IF",
      email: "izrulfizal@nilai.edu.my",
    },
  ].map((person, i) => (
    <article
      className="leadership-card"
      key={person.role}
      style={{ "--delay": `${i * 0.15}s` }}
    >
      <div className="person-decoration" aria-hidden="true" />

      <div className="person-top">
        <span className="person-index">
          0{i + 1} /
        </span>
        <span className="person-sparkle" aria-hidden="true">
          ✳
        </span>
      </div>

      <div className="person-content">
        <div className="avatar-wrapper">
          <div className="avatar-ring" />
          <div className="person-avatar" aria-hidden="true">
            {person.initials}
          </div>
        </div>

        <span className="person-role">
          {person.role}
        </span>

        <h3 className="person-name">
          {person.name}
        </h3>

        <span className="person-affiliation">
          Nilai University, Malaysia
        </span>
      </div>

      <div className="person-footer">
        {person.email ? (
          <a
            href={`mailto:${person.email}`}
            className="person-contact"
          >
            <span aria-hidden="true">✉</span>
            Contact
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="person-university">
            Nilai University
          </span>
        )}
      </div>
    </article>
  ))}
</div>

<div className="board-divider">
  <span />
  <p>Knowledge through collaboration</p>
  <span />
</div>

          <h3 className="subheading">Reviewer teams</h3>
          <div className="cards reviewers">
            {[
              [
                "Technical, Infra & Digital Systems & Financial",
                "9, 13",
                "Dr Mary Pang",
                "Mr Lim Chan Chee; Mr Muhammad Hazly",
                "",
              ],
              [
                "Sustainable Business Models & Markets",
                "8, 11, 12",
                "Dr Buvaneswaren Nair",
                "Dr Vikneswary Tirumalaisamy",
                "Dr Siti Haryani Binti Mat Yusoff; Dr Wong Lai Soon",
              ],
              [
                "Public Policy, Social Equity & Inclusion",
                "4, 10, 16",
                "Dr Imaan Binti Hamzah",
                "Ms Sujatha Balakrishna",
                "Ms Sai Darshini Thirunawakarasan; Mr Pramananthan Vasuthevan",
              ],
              [
                "Logistics, Operations & Digital Supply Chain",
                "8, 9",
                "Dr Nur Fatin Binti Abd Hamid",
                "Dr Ravichandran Muniandy",
                "",
              ],
            ].map(([t, sdg, lead, co, members]) => (
              <article className="tile" key={t}>
                <small>SDGs {sdg}</small>
                <h3>{t}</h3>
                <div className="reviewnames">
                  <small>LEAD</small>
                  <p>{lead}</p>
                  <small>CO-LEAD</small>
                  {co.split("; ").map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                  {members && (
                    <>
                      <small>TEAM MEMBERS</small>
                      {members.split("; ").map((n) => (
                        <p key={n}>{n}</p>
                      ))}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="timeline" className="light reveal">
          <p className="eyebrow">05 / PUBLICATION ROADMAP</p>
          <h2>Upcoming milestones.</h2>
          <p className="notice">
            Illustrative dates only · subject to Senate approval and editorial
            confirmation.
          </p>
          <div className="four">
            {[
              ["Jan 2027", "Call for papers"],
              ["Mar 2027", "Submission deadline"],
              ["May 2027", "Review completion"],
              ["Jun 2027", "First issue"],
            ].map(([d, t]) => (
              <article className="tile" key={t}>
                <small>{d} · DUMMY</small>
                <h3>{t}</h3>
              </article>
            ))}
          </div>
        </section>
        <section id="fees" className="light reveal">
          <p className="eyebrow">06 / PROVISIONAL FEES</p>
          <h2>Registration & publication.</h2>
          <p className="notice">
            Example amounts only. No fees are approved or payable at this stage.
          </p>
          <div className="three">
            {[
              ["Author registration", "RM 100"],
              ["Local publication fee", "RM 500"],
              ["International publication fee", "USD 150"],
            ].map(([t, p]) => (
              <article className="tile price" key={t}>
                <small>ILLUSTRATIVE</small>
                <h3>{t}</h3>
                <strong>{p}</strong>
                <p>Final fee structure to be confirmed.</p>
              </article>
            ))}
          </div>
        </section>
        <section id="policies" className="light reveal">
          <p className="eyebrow">07 / PUBLICATION ETHICS</p>
          <h2>Integrity by design.</h2>
          <div className="accordion">
            {policies.map(([t, d]) => (
              <details key={t}>
                <summary>{t}</summary>
                <p>{d}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="submit" className="dark submit reveal">
          <p className="eyebrow">08 / CALL FOR PAPERS</p>
          <div className="status">COMING SOON</div>
          <h2>Send a submission.</h2>
          <p>
            Manuscript submissions will open through OJS once the journal is
            approved and the submission portal is ready.
          </p>
          <button disabled className="primary">
            Submission portal — coming soon
          </button>
          <p className="muted">
            No manuscripts or payments are being accepted through this showcase.
          </p>
        </section>
      </main>
      <footer>
        <div>
          <strong>IJGBKSI</strong>
          <p>Nilai University Press · Malaysia</p>
        </div>
        <div>
          <a href="#timeline">Timeline</a>
          <a href="#fees">Fees</a>
          <a href="#policies">Policies</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <small>Knowledge.
Sustainability.
Innovation.</small>
      </footer>
    </>
  );
}
