import styles from "./styles.module.css";
import { Shield, Database, Lock, Eye, CheckCircle, Copy, Sparkles, FileText ,Check, X, Rocket, Users, TrendingUp } from "lucide-react";

export default function MetricsMaster() {
  return (
    <>
      {/* Hero Section */}
      <div className="container-fluid p-0">
        <div className={styles.heroSection}>
          <h2 className={styles.heroTitle}>Metrics Master</h2>
        </div>
      </div>

      {/* Content Section */}
      <div className={`container-fluid ${styles.contentSection}`}>
        <div className={styles.innerContainer}>
          <div className="row align-items-center">
      
      {/* Left Side */}
      <div className="col-md-6">
        <div className={styles.leftBlock}>
          <div className={styles.redLine}></div>
          <div>
            <h2 className={styles.title}>MetricsMaster</h2>
            <p className={styles.subtitle}>
              Trusted Metrics for the AI Era
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="col-md-6">
        <p className={styles.description}>
          An enterprise metrics governance platform built natively on
          Snowflake. Define, manage, and securely access trusted business
          metrics from a single source.
        </p>
      </div>
    </div>
  </div>
</div>

{/* Platform Section */}
<div className={styles.platformSection}>
  <div className={styles.innerContainer}>
    <div className="row align-items-center">
      
      {/* LEFT CONTENT */}
      <div className="col-md-6">
        <p className={styles.tag}>THE PLATFORM</p>

        <h2 className={styles.platformTitle}>
          Meet MetricsMaster
        </h2>

        <ul className={styles.list}>
          <li>MetricsMaster is a governance-first metrics platform.</li>
          <li>
            It helps organizations register, manage, and govern business metrics.
          </li>
          <li>
            Built directly on Snowflake. No data movement. No external compute.
          </li>
        </ul>

        <p className={styles.boldText}>
          Every metric becomes trusted, traceable, and secure.
        </p>
      </div>

      {/* RIGHT CARDS */}
      <div className="col-md-6">
        <div className="row g-3">
          
          <div className="col-6">
            <div className={styles.card}>
              <Shield className={styles.icon} />
              <h4>Governance-First</h4>
              <p>Built for trust</p>
            </div>
          </div>

          <div className="col-6">
            <div className={styles.card}>
              <Database className={styles.icon} />
              <h4>Snowflake Native</h4>
              <p>Zero data movement</p>
            </div>
          </div>

          <div className="col-6">
            <div className={styles.card}>
              <Lock className={styles.icon} />
              <h4>Enterprise Security</h4>
              <p>Row-level control</p>
            </div>
          </div>

          <div className="col-6">
            <div className={styles.card}>
              <Eye className={styles.icon} />
              <h4>Full Traceability</h4>
              <p>Complete audit trail</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>


{/* Architecture Section */}
<div className={styles.archSection}>
  <div className={styles.innerContainerArch}>

    <p className={styles.archTag}>ARCHITECTURE</p>
    <h2 className={styles.archTitle}>Platform Architecture</h2>

    {/* Layer 1 */}
    <div className={`${styles.layer} ${styles.blueLayer}`}>
      <span className={styles.activePill}>Presentation Layer</span>
      <span className={styles.pillBlue}>Streamlit UI</span>
      <span className={styles.pillBlue}>AI Assistants</span>
      <span className={styles.pillBlue}>Slack</span>
      <span className={styles.pillBlue}>Microsoft Teams</span>
    </div>

    {/* Layer 2 */}
    <div className={`${styles.layer} ${styles.greenLayer}`}>
      <span className={styles.activePillGreen}>Governance Engine</span>
      <span className={styles.pillGreen}>Rule Engine</span>
      <span className={styles.pillGreen}>Duplicate Detection</span>
      <span className={styles.pillGreen}>Approval Workflows</span>
      <span className={styles.pillGreen}>Audit Logs</span>
    </div>

    {/* Layer 3 */}
    <div className={`${styles.layer} ${styles.redLayer}`}>
      <span className={styles.activePillRed}>Snowflake Data Layer</span>
      <span className={styles.pillRed}>Metric Registry</span>
      <span className={styles.pillRed}>Stored Procedures</span>
      <span className={styles.pillRed}>Row-Level Security</span>
      <span className={styles.pillRed}>Column Masking</span>
    </div>

    {/* Bottom Text */}
    <p className={styles.bottomText}>
      <strong>100% Snowflake native.</strong>
      <span>No ETL.</span>
      <span>No data movement.</span>
      <span>Your data stays secure.</span>
    </p>

  </div>
</div>



{/* Core Capabilities Section */}
<div className={styles.capSection}>
  <div className={styles.coreinnerContainer}>

    <h2 className={styles.capTitle}>Core Capabilities</h2>

    <div className="row g-4">

      {/* Card 1 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <Database size={18} className={styles.cardicon}/>
          </div>
          <h4>Centralized Registry</h4>
          <p>Single source of truth with version control & lineage</p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <CheckCircle size={18} className={styles.cardicon} />
          </div>
          <h4>Approval Workflows</h4>
          <p>Committee-based review with risk scoring</p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <Copy size={18} className={styles.cardicon} />
          </div>
          <h4>Duplicate Detection</h4>
          <p>ML-powered similarity analysis before creation</p>
        </div>
      </div>

      {/* Card 4 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <Lock size={18} className={styles.cardicon} />
          </div>
          <h4>Enterprise Security</h4>
          <p>User-authenticated queries respect row-level security</p>
        </div>
      </div>

      {/* Card 5 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <Sparkles size={18} className={styles.cardicon} />
          </div>
          <h4>AI-Native Design</h4>
          <p>Built for Claude, Slack, and Teams integration</p>
        </div>
      </div>

      {/* Card 6 */}
      <div className="col-md-4">
        <div className={styles.capCard}>
          <div className={styles.iconBox}>
            <FileText size={18} className={styles.cardicon} />
          </div>
          <h4>Complete Audit Trail</h4>
          <p>Every execution logged with full traceability</p>
        </div>
      </div>
    </div>
  </div>
</div>



{/* Chaos to Clarity Section */}
<div className={styles.claritySection}>
  <div className={styles.clarityinnerContainer}>

    <h2 className={styles.clarityTitle}>From Chaos to Clarity</h2>
    <p className={styles.claritySub}>in Three Steps</p>

    <div className={styles.timelineWrapper}>

      {/* CENTER LINE */}
      <div className={styles.verticalLine}></div>

      {/* STEP 1 */}
      <div className={`${styles.step} ${styles.left}`}>
        <h3 className={styles.stepNumber}>01</h3>
        <h4>Centralize</h4>
        <ul>
          <li>Import from Tableau, Looker, SQL, spreadsheets</li>
          <li>Auto duplicate detection</li>
          <li>Cross-team collaboration</li>
        </ul>
      </div>

      <div className={styles.circle} style={{ top: "100px" }}>01</div>

      {/* STEP 2 */}
      <div className={`${styles.step} ${styles.right}`}>
        <h3 className={styles.stepNumber}>02</h3>
        <h4>Govern</h4>
        <ul>
          <li>Committee approvals</li>
          <li>Risk-based dual sign-offs</li>
          <li>Version history + rollback</li>
        </ul>
      </div>

      <div className={styles.circle} style={{ top: "310px" }}>02</div>

      {/* STEP 3 */}
      <div className={`${styles.step} ${styles.leftBottom}`}>
        <h3 className={styles.stepNumber}>03</h3>
        <h4>Activate</h4>
        <ul>
          <li>Claude, Slack, Teams integration</li>
          <li>Natural language queries</li>
          <li>Audit trail + lineage</li>
        </ul>
      </div>

      <div className={styles.circle} style={{ top: "520px" }}>03</div>

    </div>
  </div>
</div>



{/* Comparison Section */}
<div className={styles.compareSection}>
  <div className={styles.comparisoninnerContainer}>

    <p className={styles.compareTag}>COMPARISON</p>
    <h2 className={styles.compareTitle}>
      How MetricsMaster Compares
    </h2>

    <div className={styles.tableWrapper}>
      <table className={styles.compareTable}>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Traditional Semantic Layers</th>
            <th>Legacy BI Tools</th>
            <th className={styles.highlightCol}>MetricsMaster</th>
          </tr>
        </thead>

        <tbody>
  <tr>
    <td>Approval Workflows</td>
    <td><X className={styles.crossIcon} /></td>
    <td><X className={styles.crossIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>

  <tr>
    <td>Duplicate Detection</td>
    <td><X className={styles.crossIcon} /></td>
    <td><X className={styles.crossIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>

  <tr>
    <td>Audit Trail</td>
    <td><X className={styles.crossIcon} /></td>
    <td><Check className={styles.checkIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>

  <tr>
    <td>AI-Native Design</td>
    <td><X className={styles.crossIcon} /></td>
    <td><X className={styles.crossIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>

  <tr>
    <td>User-Level Security</td>
    <td><X className={styles.crossIcon} /></td>
    <td><Check className={styles.checkIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>

  <tr>
    <td>Natural Language Queries</td>
    <td><X className={styles.crossIcon} /></td>
    <td><X className={styles.crossIcon} /></td>
    <td className={styles.highlightCol}>
      <Check className={styles.checkIcon} />
    </td>
  </tr>
</tbody>
      </table>
    </div>

  </div>
</div>


{/* Timeline Section */}
<div className={styles.timelineSection}>
  <div className={styles.timelineinnerContainer}>

    <p className={styles.timelineTag}>TIMELINE</p>
    <h2 className={styles.timelineTitle}>Deploy in 90 Days</h2>

    <div className="row g-3">

      {/* PHASE 1 */}
      <div className="col-md-4">
        <div className={styles.timelineCard}>
          <div className={styles.phaseHeader}>
            <div className={styles.iconBox}>
              <Rocket size={16} className={styles.timeicon}/>
            </div>
            <div>
              <p className={styles.phase}>PHASE 1</p>
              <span className={styles.duration}>6 weeks</span>
            </div>
          </div>

          <h4>Pilot</h4>

          <ul>
            <li>Start with a small team</li>
            <li>20–30 critical metrics</li>
            <li>Deploy AI integrations</li>
          </ul>
        </div>
      </div>

      {/* PHASE 2 */}
      <div className="col-md-4">
        <div className={styles.timelineCard}>
          <div className={styles.phaseHeader}>
            <div className={styles.iconBox}>
              <Users size={16} className={styles.timeicon}/>
            </div>
            <div>
              <p className={styles.phase}>PHASE 2</p>
              <span className={styles.duration}>6 weeks</span>
            </div>
          </div>

          <h4>Expand</h4>

          <ul>
            <li>Roll out to departments</li>
            <li>Remove duplicate metrics</li>
            <li>Standardize definitions</li>
          </ul>
        </div>
      </div>

      {/* PHASE 3 */}
      <div className="col-md-4">
        <div className={styles.timelineCard}>
          <div className={styles.phaseHeader}>
            <div className={styles.iconBox}>
              <TrendingUp size={16} className={styles.timeicon}/>
            </div>
            <div>
              <p className={styles.phase}>PHASE 3</p>
              <span className={styles.duration}>Ongoing</span>
            </div>
          </div>

          <h4>Optimize</h4>

          <ul>
            <li>Add compliance templates</li>
            <li>Scale to thousands of users</li>
            <li>Continuous improvement</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</div>

{/* CTA Section */}
<div className={styles.ctaSection}>
  <div className={styles.innerContainer}>

    <h2 className={styles.ctaTitle}>
      Ready to End Metric Chaos?
    </h2>

    <p className={styles.ctaSubtitle}>
      MetricsMaster helps organizations build trusted metrics for the AI era. 
      Start with a pilot and see results quickly.
    </p>

    <button className={styles.ctaButton}>
      START YOUR PILOT
    </button>

  </div>
</div>
    </>
  );
}