import { ContactForm } from '../components/ContactForm';

export const Home = () => {
  return (
    <main id="top">

      <div className="hero">
        <div className="wrap">
          <h1>Security controls for the moment of decision.</h1>
          <p className="lede">Implicit Security builds controls that sit where damage actually happens: when an AI agent acts on equipment, when a payment is about to leave, when an insurance application is signed. Each product is narrow, measurable, and honest about its stage.</p>
          <div className="hero-index">
            <a href="#palisade">
              <span className="num">01</span>
              <span className="name">Palisade</span>
              <span className="desc">A runtime for AI agents you cannot fully trust.</span>
            </a>
            <a href="#holdbound">
              <span className="num">02</span>
              <span className="name">Holdbound</span>
              <span className="desc">Payment-change verification for small and midsize businesses.</span>
            </a>
            <a href="#proofbound">
              <span className="num">03</span>
              <span className="name">Proofbound</span>
              <span className="desc">Insurance and questionnaire evidence, collected continuously, answered honestly.</span>
            </a>
          </div>
        </div>
      </div>

      <section id="palisade">
        <div className="wrap product-grid">
          <div className="product-head">
            <span className="num">01 / Palisade</span>
            <h2>Palisade</h2>
            <p className="tagline">A runtime for AI agents you cannot fully trust.</p>
          </div>
          <div className="body-copy">
            <p>Palisade runs an AI agent in a sandbox whose only connection is a mediator. The mediator decides every tool call against compiled, signed policy, performs the call with credentials the agent never sees, and writes a tamper-evident ledger of what was asked, what was allowed, and what happened.</p>

            <div className="flow" aria-hidden="true">
              <div className="step"><span className="k">Agent</span><span className="v">Sandbox</span><span className="s">Only connection is the mediator</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Decides</span><span className="v">Mediator</span><span className="s">Compiled, signed policy</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Performs</span><span className="v">Tool call</span><span className="s">Credentials the agent never sees</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Records</span><span className="v">Ledger</span><span className="s">Tamper-evident</span></div>
            </div>

            <p>First deployments: small water and wastewater utilities. Paid 90-day pilots, test rig or mirrored segment first, a known attack class replayed, repair time measured, and a written report a board or insurer can read. Pilot pricing $15,000 to $25,000, credited against the first year.</p>
            <div className="stage">
              <p><strong>Stage, stated plainly: working prototype.</strong> Sandbox, mediator, and ledger specifications are written and merged; independent review and field hardening are ahead of us, not behind us. We sell pilots, not promises.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="holdbound">
        <div className="wrap product-grid">
          <div className="product-head">
            <span className="num">02 / Holdbound</span>
            <h2>Holdbound</h2>
            <p className="tagline">Payment-change verification for small and midsize businesses.</p>
          </div>
          <div className="body-copy">
            <p>A vendor emails new bank details. An executive asks for an urgent wire. The voice on the phone sounds right. Holdbound connects to QuickBooks Online and your mailbox, holds the payment when a trigger fires, and releases it only after a callback to a number that was on file before the request arrived and a second approver who is not the requester. Every decision is logged for auditors and insurers.</p>

            <div className="flow" aria-hidden="true">
              <div className="step"><span className="k">Trigger</span><span className="v">Payment held</span><span className="s">Bank change, urgent wire</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Check one</span><span className="v">Callback</span><span className="s">Number on file before the request</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Check two</span><span className="v">Second approver</span><span className="s">Not the requester</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Release</span><span className="v">Logged</span><span className="s">For auditors and insurers</span></div>
            </div>

            <p>Published pricing: $199 per month up to 25 employees, $349 up to 100, $549 up to 200. Paid 60-day pilots at half price, success criterion written in advance. CPA firms and fractional CFOs earn 25 percent recurring margin on clients they introduce.</p>
            <div className="stage">
              <p><strong>Stage: in development.</strong> Pilot clients opening in Tampa Bay.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="proofbound">
        <div className="wrap product-grid">
          <div className="product-head">
            <span className="num">03 / Proofbound</span>
            <h2>Proofbound</h2>
            <p className="tagline">Insurance and questionnaire evidence, collected continuously, answered honestly.</p>
          </div>
          <div className="body-copy">
            <p>Cyber renewals and customer questionnaires demand evidence small firms do not collect. Proofbound connects to Microsoft 365 or Google Workspace, endpoint protection, backup, and patching, checks the controls insurers ask about, and turns failures into fix tasks routed to your MSP. Answers are generated from live evidence with dates. Your findings belong to you and reach no insurer without your written release.</p>

            <div className="flow" aria-hidden="true">
              <div className="step"><span className="k">Connects</span><span className="v">Your tools</span><span className="s">Microsoft 365 or Google Workspace, endpoint, backup, patching</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Checks</span><span className="v">Controls</span><span className="s">The ones insurers ask about</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Routes</span><span className="v">Fix tasks</span><span className="s">To your MSP</span></div>
              <div className="arrow">&rarr;</div>
              <div className="step"><span className="k">Answers</span><span className="v">Live evidence</span><span className="s">With dates, released by you</span></div>
            </div>

            <p>Published pricing: $179 per month up to 25 employees, $299 up to 100, $479 up to 200. Paid pilots timed to your renewal, half price, broker review built in. Brokers and MSPs earn 25 percent recurring margin.</p>
            <div className="stage">
              <p><strong>Stage: in development.</strong> Pilot clients opening in Tampa Bay.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us">
        <div className="wrap split">
          <div>
            <h2>Why us</h2>
          </div>
          <div className="body-copy">
            <p>Nekura Systems Inc. is a Delaware corporation, in business since February 2024, trading as Implicit Security. Our founder has 20 years in government and corporate cybersecurity. Our Aegis Mesh pitch was the highest scored at Soonami Venturethon 11, 8.1 of 10 from seven advisors. Our white paper was accepted into the US Army xTech Search 10 review. We have held ten operator conversations with small utilities, and we call them conversations, because that is what they are.</p>
            <p>Our founder also runs a cybersecurity mentoring initiative in Hillsborough County high schools, modeled on CyberPatriot. In the last 11 months, five mentored students have taken part-time jobs using those skills.</p>
          </div>
        </div>
      </section>

      <section className="how" id="how-we-work">
        <div className="wrap split">
          <div>
            <h2>How we work</h2>
          </div>
          <p className="statement">Published pricing where we can, pilot terms in writing, success criteria before money moves, and honest stage labels on everything. If a product is a prototype, the page says prototype. If a number is measured, we show the measurement. If we do not know, we say so.</p>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap split">
          <div>
            <h2>Contact</h2>
          </div>
          <div>
            <p>Tell us which product, your company size, and your deadline. Renewal date, pilot window, or questionnaire due date: the date is what lets us tell you honestly whether we can help in time.</p>
            <ContactForm />
            <p className="contact-fallback">Prefer email? <a href="mailto:info@implicitsecurity.com">info@implicitsecurity.com</a></p>
          </div>
        </div>
      </section>

    </main>
  );
};
