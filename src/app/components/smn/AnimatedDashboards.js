import React from "react";
import { SmnIcon } from "./SmnIcons";
import { CAPABILITY_PILLARS, METHODOLOGY_STAGES } from "../../lib/smnData";

const SPARKS = [
  "M0 26C14 24 26 16 40 18S68 8 100 3",
  "M0 28C20 26 32 22 48 16S76 12 100 5",
  "M0 24C16 26 30 14 46 16S72 6 100 2",
];

function Sparkline({ path, delayIndex = 0 }) {
  return (
    <svg className="smn-sk" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="smn-ln"
        pathLength={100}
        style={{ animationDelay: `${delayIndex * 0.5}s` }}
        d={path}
      />
    </svg>
  );
}

function KpiSparkRow({ labels }) {
  return (
    <div className="smn-kr">
      {labels.map((label, i) => (
        <div key={label} className="smn-kp">
          <small>{label}</small>
          <Sparkline path={SPARKS[i % 3]} delayIndex={i} />
        </div>
      ))}
    </div>
  );
}

function HBarList({ items }) {
  return items.map(([label, pct], i) => (
    <div key={label} className="smn-hb">
      <small>{label}</small>
      <em>
        <i style={{ "--i": i, width: `${pct}%` }} />
      </em>
    </div>
  ));
}

function VBarChart({ values }) {
  return (
    <div className="smn-br" aria-hidden="true">
      {values.map((v, i) => (
        <i key={i} style={{ "--i": i, height: `${v}%` }} />
      ))}
    </div>
  );
}

function RadialRing({ label, percent }) {
  return (
    <div className="smn-rg">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle className="smn-r0" cx="18" cy="18" r="15.9" />
        <circle
          className="smn-r1"
          cx="18"
          cy="18"
          r="15.9"
          pathLength={100}
          style={{ "--o": 100 - percent }}
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}

function AreaTrendChart({ d = "M0 100C40 96 60 80 100 82S160 50 200 46 260 20 300 10" }) {
  return (
    <svg className="smn-ch" viewBox="0 0 300 120" aria-hidden="true">
      <path className="smn-ar" d={`${d}L300 120 0 120Z`} />
      <path className="smn-ln" pathLength={100} d={d} />
    </svg>
  );
}

function DashPanel({ title, wide = false, children }) {
  return (
    <div className={`smn-dp ${wide ? "w2" : ""}`}>
      <h4>{title}</h4>
      {children}
    </div>
  );
}

export function AnimatedDashboard({ type = "capabilities", note = "Illustrative visual, not live client data." }) {
  let title = "Connected Growth Engine";
  let content = null;

  switch (type) {
    case "growth-strategy-positioning":
    case "strategy":
      title = "Growth Strategy";
      content = (
        <>
          <DashPanel title="Growth roadmap">
            <HBarList
              items={[
                ["Research", 96],
                ["Positioning", 82],
                ["Offer", 66],
                ["Roadmap", 50],
                ["Execution", 34],
              ]}
            />
          </DashPanel>
          <DashPanel title="Market position">
            <svg className="smn-mt" viewBox="0 0 160 110" aria-hidden="true">
              <path d="M20 8v94M20 102h130" className="smn-ax" />
              <path d="M85 8v94M20 55h130" className="smn-ax2" />
              <circle cx="50" cy="78" r="5" className="smn-dm" />
              <circle cx="62" cy="38" r="5" className="smn-dm" />
              <circle cx="118" cy="82" r="5" className="smn-dm" />
              <circle cx="120" cy="30" r="6" className="smn-dm hot" />
              <circle cx="120" cy="30" r="6" className="smn-pg" />
            </svg>
          </DashPanel>
          <DashPanel title="Priority focus">
            <VBarChart values={[30, 55, 40, 75, 90, 64]} />
          </DashPanel>
        </>
      );
      break;

    case "marketing-demand-generation":
    case "marketing":
      title = "Marketing & Demand";
      content = (
        <>
          <KpiSparkRow labels={["Search visibility", "Lead flow", "Engagement"]} />
          <DashPanel title="Demand over time" wide>
            <AreaTrendChart />
          </DashPanel>
          <DashPanel title="Channel mix">
            <HBarList
              items={[
                ["Search", 84],
                ["Social", 66],
                ["Paid", 52],
                ["Email & WhatsApp", 38],
              ]}
            />
          </DashPanel>
        </>
      );
      break;

    case "conversion-digital-experience":
    case "digital-experience":
      title = "Conversion & Digital Experience";
      content = (
        <>
          <DashPanel title="Responsive experience" wide>
            <div className="smn-pv" aria-hidden="true">
              <div className="smn-pvd">
                <div className="smn-sh" style={{ height: 10, width: "40%" }} />
                <div className="smn-sh" style={{ height: 46 }} />
                <div className="smn-pvr">
                  <div className="smn-sh" />
                  <div className="smn-sh" />
                  <div className="smn-sh" />
                </div>
              </div>
              <div className="smn-pvm">
                <div className="smn-sh" style={{ height: 8, width: "50%" }} />
                <div className="smn-sh" style={{ height: 36 }} />
                <div className="smn-sh" style={{ height: 12 }} />
                <div className="smn-sh" style={{ height: 12 }} />
              </div>
            </div>
          </DashPanel>
          <DashPanel title="Conversion funnel">
            <div className="smn-fn2">
              {[
                ["Visitors", 100],
                ["Enquiries", 76],
                ["Qualified", 52],
                ["Customers", 32],
              ].map(([label, w], i) => (
                <i key={label} style={{ "--i": i, width: `${w}%` }}>
                  {label}
                </i>
              ))}
            </div>
          </DashPanel>
        </>
      );
      break;

    case "ai-business-automation":
    case "automation":
      title = "AI & Business Automation";
      content = (
        <>
          <DashPanel title="Automated workflow" wide>
            <div className="smn-wfl">
              {["Enquiry", "Qualify", "Route", "Follow-up"].map((step, i) => (
                <React.Fragment key={step}>
                  {i > 0 && <span className="smn-wc" />}
                  <span className="smn-wn" style={{ "--i": i }}>
                    {step}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </DashPanel>
          <DashPanel title="Conversational assistant">
            <div className="smn-cbx">
              {[
                ["c", "Hi, do you handle SEO & websites?"],
                ["b", "Yes. Share your business goals."],
                ["c", "A growing clinic in Udaipur."],
                ["b", "Connecting you with our team."],
              ].map(([role, text], i) => (
                <div key={i} className={`smn-cb ${role}`} style={{ "--i": i }}>
                  {text}
                </div>
              ))}
            </div>
          </DashPanel>
        </>
      );
      break;

    case "data-intelligence":
    case "intelligence":
      title = "Data & Intelligence";
      content = (
        <>
          <KpiSparkRow labels={["ROAS", "CAC", "Leads"]} />
          <DashPanel title="Growth trend" wide>
            <VBarChart values={[32, 40, 38, 56, 62, 78, 92]} />
          </DashPanel>
          <DashPanel title="Attribution mix">
            <div className="smn-dn" />
            <div className="smn-lg">
              <span>
                <i style={{ background: "var(--teal)" }} />
                Search
              </span>
              <span>
                <i style={{ background: "#5fd3e6" }} />
                Social
              </span>
              <span>
                <i style={{ background: "#9db8ff" }} />
                Paid
              </span>
              <span>
                <i style={{ background: "rgba(127,150,170,.5)" }} />
                Direct
              </span>
            </div>
          </DashPanel>
        </>
      );
      break;

    case "business-operations-support":
    case "operations":
      title = "Business Operations & Support";
      content = (
        <>
          <DashPanel title="Compliance checklist">
            {["Business setup", "GST coordination", "Accounting", "Compliance"].map(
              (item, i) => (
                <div key={item} className="smn-ck" style={{ "--i": i }}>
                  <SmnIcon name="check" />
                  <span>{item}</span>
                </div>
              )
            )}
          </DashPanel>
          <DashPanel title="Readiness progress">
            <div className="smn-rr">
              <RadialRing label="Setup" percent={72} />
            </div>
            <HBarList
              items={[
                ["Registration", 80],
                ["Governance", 60],
              ]}
            />
          </DashPanel>
        </>
      );
      break;

    case "how-we-grow":
      title = "Growth Journey";
      content = (
        <>
          <DashPanel title="Progress across the six stages" wide>
            <svg className="smn-ch" viewBox="0 0 300 110" aria-hidden="true">
              <path
                className="smn-ar"
                d="M25 96 75 84 125 70 175 52 225 34 275 14L275 110 25 110Z"
              />
              <path
                className="smn-ln"
                pathLength={100}
                d="M25 96 75 84 125 70 175 52 225 34 275 14"
              />
              {[96, 84, 70, 52, 34, 14].map((y, i) => (
                <circle
                  key={i}
                  className="smn-dt"
                  style={{ "--i": i }}
                  cx={25 + 50 * i}
                  cy={y}
                  r="4"
                />
              ))}
            </svg>
            <div className="smn-jl">
              {METHODOLOGY_STAGES.map((s) => (
                <span key={s.name}>{s.name}</span>
              ))}
            </div>
          </DashPanel>
          <DashPanel title="Stage focus">
            <HBarList
              items={METHODOLOGY_STAGES.map((s, i) => [s.name, 30 + i * 14])}
            />
          </DashPanel>
        </>
      );
      break;

    case "growth-os":
      title = "Growth OS";
      content = (
        <>
          <DashPanel title="Illustrative Growth Score Model">
            <div className="smn-rr">
              <RadialRing label="Score" percent={72} />
            </div>
          </DashPanel>
          <DashPanel title="Audit breakdown">
            <HBarList
              items={[
                ["Profile completeness", 78],
                ["Reviews", 64],
                ["Media", 52],
                ["Business info", 86],
              ]}
            />
          </DashPanel>
        </>
      );
      break;

    default:
      title = "Connected Growth Engine";
      content = (
        <>
          <DashPanel title="Six pillars working together" wide>
            <HBarList
              items={CAPABILITY_PILLARS.map((c, i) => [
                c.title,
                [82, 70, 76, 64, 58, 72][i] || 70,
              ])}
            />
          </DashPanel>
          <DashPanel title="Combined growth">
            <AreaTrendChart />
          </DashPanel>
        </>
      );
      break;
  }

  return (
    <div className="smn-dash smn-glass smn-rv">
      <div className="smn-tb">
        <i />
        <i />
        <i />
        <span>{title} · illustrative</span>
      </div>
      <div className="smn-db">{content}</div>
      <p className="smn-note" style={{ paddingBottom: 14 }}>
        {note}
      </p>
    </div>
  );
}
