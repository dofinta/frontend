import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  GitBranch,
  Network,
  Radar,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap
} from 'lucide-react';

interface PillarFeature {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  badge: string;
}

interface SdkMatrixRow {
  id: string;
  technology: string;
  purpose: string;
  implementation: string;
  benefit: string;
  kpi: string;
}

interface ComputeInstance {
  id: string;
  instance: string;
  gpu: string;
  tier: string;
  workload: string;
  benchmark: string;
}

interface RoadmapStep {
  step: string;
  phase: string;
  title: string;
  summary: string;
  deliverables: string[];
}

const OVERVIEW_CARDS = [
  {
    icon: Network,
    title: 'ENTERPRISE SKILLS GRAPH',
    description:
      'Active knowledge graph linking skills, adjacent competencies, proficiencies, and organizational roles.'
  },
  {
    icon: FileEvidenceIcon,
    title: 'ARTIFACT EVIDENCE CHAINS',
    description:
      'Verified capabilities inferred from code repositories, technical reviews, docs, and learning logs.'
  },
  {
    icon: Target,
    title: 'SUB-50MS TALENT MATCHING',
    description:
      'GPU-accelerated cuVS vector similarity search across millions of employee and role embeddings.'
  },
  {
    icon: GitBranch,
    title: 'NON-LINEAR CAREER PATHS',
    description:
      'Multi-hop cuGraph shortest-path mobility modeling and structural capability bottleneck analysis.'
  },
  {
    icon: ShieldCheck,
    title: 'BIAS & PII GOVERNANCE',
    description:
      'NeMo Guardrails and NeMo Evaluator enforcing demographic blind-spots and factual consistency.'
  },
  {
    icon: TrendingUp,
    title: 'PREDICTIVE READINESS',
    description:
      'cuDF and cuML modeling for temporal mastery decay, attrition risk, and reskilling trajectories.'
  }
];

function FileEvidenceIcon(props: React.SVGProps<SVGSVGElement>) {
  return <Database {...props} />;
}

const ARCHITECTURAL_PILLARS: PillarFeature[] = [
  {
    id: 'ingestion',
    number: '01',
    title: 'INGESTION & NORMALIZATION LAYER',
    subtitle: 'Continuous multi-modal HRIS, ATS, LMS, and collaboration artifact ingestion with in-line privacy.',
    badge: 'Privacy-First Streaming',
    bullets: [
      'Enterprise connectors for Workday, SAP SuccessFactors, Greenhouse, Lever, and LMS platforms',
      'Collaboration artifact ingestion engines capturing code repositories, technical reviews, and docs',
      'In-line PII redaction, tokenization, anonymization, and differential privacy filters prior to persistence',
      'Schema validation registry and distributed incremental Kafka sync workers'
    ]
  },
  {
    id: 'knowledge-plane',
    number: '02',
    title: 'DATA & KNOWLEDGE PLANE',
    subtitle: 'Dynamic Enterprise Skills & Role Ontology Graph backed by dense semantic vector indices.',
    badge: 'Active Skills Ontology',
    bullets: [
      'Dynamic Enterprise Skills & Role Ontology Graph tracking skills, adjacencies, and role specifications',
      'Unified employee capability profiles containing multi-modal evidence chains and temporal mastery decays',
      'High-dimensional dense vector index of skill representations and experience summaries',
      'Longitudinal mobility store, strict multi-tenant isolation, and immutable regulatory audit logs'
    ]
  },
  {
    id: 'nim-intelligence',
    number: '03',
    title: 'NVIDIA NIM & OPERATOR PLANE',
    subtitle: 'Zero-egress self-hosted embedding and LLM microservices orchestrated on Kubernetes.',
    badge: 'Zero-Egress VPC Inference',
    bullets: [
      'Embedding NIMs vectorizing employee profiles, project artifacts, and role descriptions',
      'Conversational LLM NIMs orchestrated via Kubernetes NIM Operator on AWS EKS',
      'Automated job architecture decomposition and structured skill extraction from unstructured text',
      'Personalized learning trajectory generation with automated horizontal scaling during talent reviews'
    ]
  },
  {
    id: 'rapids-triton',
    number: '04',
    title: 'RAPIDS & TRITON INFERENCE ENGINE',
    subtitle: 'GPU-accelerated graph traversal, ANN vector retrieval, and sub-millisecond NER tagging.',
    badge: '<100ms Interactive SLA',
    bullets: [
      'cuGraph executing multi-hop career mobility queries, skill-adjacency PageRank, and bottleneck detection',
      'cuVS delivering sub-50ms ANN similarity matching across millions of employee and vacancy vectors',
      'cuDF and cuML accelerating longitudinal HRIS analytics, skill-decay forecasting, and churn scoring',
      'TensorRT-optimized transformer NER/skill-tagging encoders served via Triton with dynamic batching'
    ]
  },
  {
    id: 'nemo-governance',
    number: '05',
    title: 'NEMO GUARDRAILS & OPA GOVERNANCE',
    subtitle: 'Programmatic fairness alignment, demographic debiasing, and automated evaluation suites.',
    badge: 'Auditable AI Fairness',
    bullets: [
      'NeMo Guardrails enforcing demographic attribute blind-spots and strict PII leakage prevention',
      'Evidence-grounding constraints tying every generative career recommendation to verified graph nodes',
      'NeMo Evaluator running continuous regression benchmarks against curated HR ground-truth datasets',
      'Open Policy Agent (OPA) policy-as-code engines enforcing fine-grained RBAC and tenant isolation'
    ]
  },
  {
    id: 'control-plane',
    number: '06',
    title: 'RUN:AI & DCGM CONTROL PLANE',
    subtitle: 'Fractional GPU virtualization, priority workload preemption, and hardware telemetry.',
    badge: '+25–35% GPU Utilization',
    bullets: [
      'AWS EKS orchestration managed by NVIDIA Run:ai built upon the KAI Scheduler',
      'Fractional GPU slicing with priority preemption so live talent searches preempt batch re-indexing',
      'Node-level hardware observability via NVIDIA DCGM exporting metrics to Prometheus and Grafana',
      'Containerized runtime distribution managed via NVIDIA NGC under NVIDIA AI Enterprise standards'
    ]
  }
];

const NVIDIA_SDK_MATRIX: SdkMatrixRow[] = [
  {
    id: 'nim',
    technology: 'NVIDIA NIM Microservices & NIM Operator',
    purpose:
      'Self-hosted LLM and embedding inference for skill extraction, job-architecture normalization, and personalized learning-path generation.',
    implementation:
      'Deploy embedding NIMs to vectorize employee profiles, project artifacts, and role descriptions; deploy LLM NIMs via NIM Operator on EKS for structured skill inference and upskilling plan generation.',
    benefit:
      'VPC-isolated zero-data-egress inference for sensitive HR telemetry; automated horizontal scaling during enterprise-wide talent reviews.',
    kpi: 'Zero Data Egress'
  },
  {
    id: 'cugraph-cuvs',
    technology: 'NVIDIA RAPIDS — cuGraph & cuVS',
    purpose: 'Accelerated skill-ontology traversal and semantic talent-to-role matching.',
    implementation:
      'Use cuGraph for multi-hop shortest-path career mobility, skill-adjacency PageRank, and organizational capability bottleneck detection; use cuVS for sub-50ms ANN similarity matching across millions of vectors.',
    benefit:
      '8–12x faster graph traversal and vector indexing compared to CPU NetworkX/HNSW baselines; real-time interactive talent discovery.',
    kpi: '8–12x Graph Speedup'
  },
  {
    id: 'cudf-cuml',
    technology: 'NVIDIA RAPIDS — cuDF & cuML',
    purpose: 'High-throughput workforce analytics, skill-gap clustering, and readiness modeling.',
    implementation:
      'Execute GPU DataFrame transformations (cuDF) over longitudinal HRIS/learning logs and train gradient-boosted/clustering models (cuML) for skill-decay forecasting and role-readiness scoring.',
    benefit: '6–10x speedup in batch workforce analytics and org-wide skill-gap recomputations.',
    kpi: '6–10x Batch Analytics'
  },
  {
    id: 'triton-trt',
    technology: 'NVIDIA Triton Inference Server & TensorRT',
    purpose: 'Low-latency serving of custom domain-specific NLP and scoring models.',
    implementation:
      'Compile fine-tuned transformer NER/skill-tagging encoders and career-trajectory rankers with TensorRT on G6 (L4) nodes using Triton dynamic batching and ensemble pipelines.',
    benefit:
      '2–3x lower p99 inference latency and 4–5x higher throughput per GPU for continuous artifact skill tagging.',
    kpi: '2–3x Lower p99'
  },
  {
    id: 'nemo',
    technology: 'NVIDIA NeMo Guardrails & NeMo Evaluator',
    purpose: 'Fairness, privacy, and quality governance for generative talent insights.',
    implementation:
      'Enforce NeMo Guardrails to block demographic/protected-attribute bias, prevent PII leakage, and ground career advice in verified skill-graph evidence; run NeMo Evaluator regression suites against HR ground-truth benchmarks.',
    benefit:
      'Auditable, bias-mitigated talent recommendations with quantified explanation fidelity before model rollout.',
    kpi: 'Auditable Fairness'
  },
  {
    id: 'runai-dcgm',
    technology: 'NVIDIA Run:ai & NVIDIA DCGM',
    purpose: 'Multi-tenant GPU orchestration, fractional sharing, and hardware telemetry.',
    implementation:
      'Use Run:ai (KAI Scheduler) for fractional GPU slicing and priority preemption—ensuring interactive talent-search queries preempt batch ontology re-indexing—while exporting DCGM telemetry to Prometheus/Grafana.',
    benefit:
      '25–35% higher effective GPU utilization across shared clusters and accurate per-tenant compute cost attribution.',
    kpi: '+35% GPU Efficiency'
  }
];

const COMPUTE_INSTANCES: ComputeInstance[] = [
  {
    id: 'g6',
    instance: 'AWS EC2 G6',
    gpu: 'NVIDIA L4 (24GB)',
    tier: 'PRIMARY REAL-TIME INFERENCE TIER',
    workload:
      'Hosts production Triton Inference Server instances compiled with TensorRT for continuous artifact extraction, NER skill identification, and low-latency cuVS vector-search endpoints with Ada Lovelace FP8/FP16 efficiency.',
    benchmark: 'Sub-50ms cuVS & NER inference'
  },
  {
    id: 'g5',
    instance: 'AWS EC2 G5',
    gpu: 'NVIDIA A10G (24GB)',
    tier: 'MID-TIER LLM & INTERACTIVE GRAPH TIER',
    workload:
      'Dedicated to mid-tier LLM inference, embedding NIM microservices, and interactive multi-hop cuGraph career queries leveraging high memory bandwidth and FP32/TF32 compute density.',
    benchmark: '<100ms interactive talent search'
  },
  {
    id: 'p4d',
    instance: 'AWS EC2 P4d',
    gpu: 'NVIDIA A100 (40GB / 80GB)',
    tier: 'BATCH GRAPH ANALYTICS & FINE-TUNING TIER',
    workload:
      'Reserved for massive cuGraph traversals across tens of millions of enterprise edges, large-scale cuVS vector space re-indexing, and domain-adaptation fine-tuning for proprietary skill-parsing transformers.',
    benchmark: '10M+ edge ontology clustering'
  }
];

const CREDIT_ALLOCATION_GOALS = [
  {
    step: '01',
    title: 'NIM CONCURRENCY PROFILING',
    detail:
      'Validate p99 latency thresholds for embedding and conversational NIM microservices under high enterprise concurrency.'
  },
  {
    step: '02',
    title: 'CUGRAPH & CUVS BENCHMARKING',
    detail:
      'Benchmark speedups of RAPIDS cuGraph and cuVS versus distributed CPU NetworkX and HNSW graph/vector implementations.'
  },
  {
    step: '03',
    title: 'TRITON & TENSORRT OPTIMIZATION',
    detail:
      'Optimize dynamic batching configurations in Triton Inference Server using TensorRT execution backends on G6 L4 nodes.'
  },
  {
    step: '04',
    title: 'NEMO BIAS & REGRESSION SUITES',
    detail:
      'Execute automated regression and demographic bias-detection suites using NVIDIA NeMo Evaluator against HR benchmarks.'
  }
];

const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: '01',
    phase: 'PHASE 1 • Q3',
    title: 'DEPLOY TRITON & TENSORRT SKILL TAGGERS',
    summary:
      'Stand up production NVIDIA Triton Inference Server on AWS EC2 G6 instances hosting TensorRT-optimized transformer encoders for continuous workplace artifact skill tagging.',
    deliverables: ['AWS EC2 G6 (L4) Triton Cluster', 'TensorRT NER & Skill Token Encoders']
  },
  {
    step: '02',
    phase: 'PHASE 1 • Q3',
    title: 'MIGRATE ONTOLOGY TO RAPIDS CUGRAPH & CUDF',
    summary:
      'Transition core skill-ontology graph algorithms, role clustering, and multi-hop career pathways from CPU implementations to GPU-accelerated RAPIDS cuDF and cuGraph pipelines.',
    deliverables: ['Multi-hop Shortest-Path Mobility', '8–12x Graph Traversal Acceleration']
  },
  {
    step: '03',
    phase: 'PHASE 1 • Q3',
    title: 'ACTIVATE SUB-50MS CUVS & NIM MICROSERVICES',
    summary:
      'Implement GPU-accelerated ANN vector indices via cuVS for candidate-to-role matching and deploy embedding/LLM NIMs via the NIM Operator on AWS EKS.',
    deliverables: ['Sub-50ms cuVS Vector Search', 'VPC-Isolated NIM Operator Pods']
  },
  {
    step: '04',
    phase: 'PHASE 2 • Q4',
    title: 'ENFORCE NEMO GUARDRAILS & EVALUATOR GATES',
    summary:
      'Integrate NVIDIA NeMo Guardrails for anti-bias, PII prevention, and evidence-grounding constraints alongside automated NeMo Evaluator regression pipelines.',
    deliverables: ['Demographic Bias Blind-Spots', 'Ground-Truth HR Fidelity Scoring']
  },
  {
    step: '05',
    phase: 'PHASE 2 • Q4',
    title: 'ROLL OUT RUN:AI, DCGM & ENTERPRISE GA',
    summary:
      'Deploy Run:ai (KAI Scheduler) for fractional GPU sharing and priority preemption with DCGM telemetry, finalize multi-tenant SOC 2 controls, and launch General Availability.',
    deliverables: ['Run:ai Fractional Preemption', 'SOC 2 Compliance & GA Launch']
  }
];

const DEFAULT_PILLAR: PillarFeature = ARCHITECTURAL_PILLARS[0] as PillarFeature;
const DEFAULT_SDK: SdkMatrixRow = NVIDIA_SDK_MATRIX[0] as SdkMatrixRow;

export function DofintaTechnicalProfilePage() {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(DEFAULT_PILLAR.id);
  const [selectedSdkId, setSelectedSdkId] = useState<string>(DEFAULT_SDK.id);
  const [capabilityCoverage, setCapabilityCoverage] = useState<number>(78);

  const selectedPillar = useMemo(
    () => ARCHITECTURAL_PILLARS.find((pillar) => pillar.id === selectedPillarId) ?? DEFAULT_PILLAR,
    [selectedPillarId]
  );

  const selectedSdk = useMemo(
    () => NVIDIA_SDK_MATRIX.find((row) => row.id === selectedSdkId) ?? DEFAULT_SDK,
    [selectedSdkId]
  );

  return (
    <div className="bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground">

      <main>
        <section id="home" className="relative overflow-hidden border-b border-border">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_60%)] pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,var(--primary)_1px,transparent_1px),linear-gradient(to_bottom,var(--primary)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-24 sm:pb-28 text-center">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-muted-foreground mb-5">
              <span>AI WORKFORCE SKILLS &amp; TALENT INTELLIGENCE PLATFORM</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-black uppercase tracking-tight text-primary leading-[1.04] max-w-5xl mx-auto">
              UNLOCK THE INTELLIGENCE BEHIND YOUR WORKFORCE
            </h1>
            <p className="mt-6 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Dofinta constructs an active, GPU-accelerated Enterprise Skills Knowledge Graph from
              HRIS telemetry and real-time work artifacts—delivering sub-50ms talent matching,
              non-linear career mobility, and bias-verified workforce readiness.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#architecture"
                className="px-7 py-3.5 rounded-full bg-primary hover:opacity-90 text-primary-foreground text-xs font-extrabold tracking-[0.14em] uppercase transition-all"
              >
                EXPLORE THE PLATFORM
              </a>
              <a
                href="https://app.dofinta.net"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full border border-primary/50 text-primary hover:bg-primary/10 text-xs font-extrabold tracking-[0.14em] uppercase transition-all"
              >
                GO TO DASHBOARD
              </a>
            </div>
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto text-left">
              {[
                { k: '<50ms', v: 'Vector talent matching' },
                { k: '8–12x', v: 'Faster graph traversal' },
                { k: 'Zero', v: 'HR data egress' },
                { k: '+35%', v: 'GPU utilization lift' },
              ].map((s) => (
                <div key={s.k} className="border-l border-primary/40 pl-4">
                  <div className="font-display text-2xl font-bold text-primary">{s.k}</div>
                  <div className="text-xs text-muted-foreground mt-1 tracking-wide">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="overview" className="border-b border-border py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">Platform Overview</p>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
                A living map of what your workforce can do
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Dofinta fuses HRIS systems, collaboration artifacts, and learning signals into a governed skills graph that powers matching, mobility, and readiness in real time.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {OVERVIEW_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="group rounded-xl border border-border bg-card/60 p-6 hover:border-primary/40 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-wide text-foreground">{card.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="architecture" className="border-b border-border py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">System Architecture</p>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
                Six pillars. One governed intelligence plane.
              </h2>
            </div>
            <div className="grid lg:grid-cols-[320px_1fr] gap-6">
              <div className="space-y-2">
                {ARCHITECTURAL_PILLARS.map((p) => {
                  const active = p.id === selectedPillarId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPillarId(p.id)}
                      className={`w-full text-left rounded-lg border px-4 py-3 transition-colors cursor-pointer ${
                        active ? 'border-primary bg-primary/10' : 'border-border bg-card/40 hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`font-display text-sm font-bold ${active ? 'text-primary' : 'text-muted-foreground'}`}>{p.number}</span>
                        <span className={`text-xs font-bold tracking-[0.08em] uppercase leading-snug ${active ? 'text-foreground' : 'text-muted-foreground'}`}>{p.title}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-xl border border-border bg-card/60 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-display text-3xl font-black text-primary/40">{selectedPillar.number}</span>
                  <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-primary">{selectedPillar.badge}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-foreground">{selectedPillar.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{selectedPillar.subtitle}</p>
                <ul className="mt-6 space-y-3">
                  {selectedPillar.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="nvidia-sdk" className="border-b border-border py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">NVIDIA SDK Integration Matrix</p>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
                Purpose-built on the NVIDIA stack
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Each SDK is mapped to a concrete workforce-intelligence workload, implementation pattern, and measurable outcome.
              </p>
            </div>

            <div className="grid lg:grid-cols-[1fr_360px] gap-6">
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm min-w-[760px]">
                  <thead className="bg-card/80 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-bold">Technology</th>
                      <th className="px-4 py-3 font-bold">Purpose</th>
                      <th className="px-4 py-3 font-bold">KPI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NVIDIA_SDK_MATRIX.map((row) => {
                      const active = row.id === selectedSdkId;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedSdkId(row.id)}
                          className={`border-t border-border cursor-pointer transition-colors ${active ? 'bg-primary/10' : 'hover:bg-card/60'}`}
                        >
                          <td className={`px-4 py-4 font-semibold align-top ${active ? 'text-primary' : 'text-foreground'}`}>{row.technology}</td>
                          <td className="px-4 py-4 text-muted-foreground align-top leading-relaxed">{row.purpose}</td>
                          <td className="px-4 py-4 align-top">
                            <span className="inline-flex rounded-full bg-primary/10 border border-primary/30 px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary whitespace-nowrap">{row.kpi}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-border bg-card/60 p-6">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-2">Selected integration</p>
                <h3 className="font-display text-xl font-bold text-foreground leading-snug">{selectedSdk.technology}</h3>
                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground mb-1">Implementation</p>
                    <p className="text-muted-foreground leading-relaxed">{selectedSdk.implementation}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground mb-1">Measurable benefit</p>
                    <p className="text-muted-foreground leading-relaxed">{selectedSdk.benefit}</p>
                  </div>
                  <div className="pt-2 border-t border-border flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-primary">{selectedSdk.kpi}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="compute" className="border-b border-border py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">Compute &amp; Deployment</p>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
                Right-sized GPU tiers per workload
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Dofinta isolates real-time inference, interactive graph search, and heavy batch analytics onto dedicated AWS GPU tiers for predictable latency and cost control.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {COMPUTE_INSTANCES.map((c) => (
                <div key={c.id} className="rounded-xl border border-border bg-card/60 p-6 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-display text-xl font-bold text-primary">{c.instance}</span>
                    <Cpu className="w-5 h-5 text-primary/70" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{c.gpu}</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.16em] uppercase text-primary/80">{c.tier}</p>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">{c.workload}</p>
                  <div className="mt-5 pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span className="font-semibold text-foreground">{c.benchmark}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-border bg-card/40 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">Credit allocation &amp; validation goals</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CREDIT_ALLOCATION_GOALS.map((g) => (
                  <div key={g.step} className="rounded-lg border border-border/80 bg-background/40 p-4">
                    <span className="font-display text-lg font-bold text-primary">{g.step}</span>
                    <p className="mt-2 text-xs font-bold tracking-[0.08em] uppercase text-foreground leading-snug">{g.title}</p>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{g.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="roadmap" className="border-b border-border py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
              <div>
                <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">Implementation Roadmap</p>
                <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight max-w-3xl">
                  From GPU foundation to enterprise GA
                </h2>
                <div className="mt-10 space-y-6">
                  {ROADMAP_STEPS.map((step) => (
                    <div key={step.step} className="relative pl-8 border-l border-primary/30">
                      <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span className="font-display text-sm font-bold text-primary">{step.step}</span>
                        <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-muted-foreground">{step.phase}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {step.deliverables.map((d) => (
                          <span key={d} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground">
                            <CheckCircle2 className="w-3 h-3 text-primary" />
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card/60 p-6 lg:sticky lg:top-36">
                <div className="flex items-center gap-2 mb-4">
                  <Radar className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">Readiness signal</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Model how capability coverage shifts as the GPU-accelerated pipeline comes online.
                </p>
                <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground mb-2">
                  Capability coverage: <span className="text-primary">{capabilityCoverage}%</span>
                </label>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={capabilityCoverage}
                  onChange={(e) => setCapabilityCoverage(Number(e.target.value))}
                  className="w-full accent-[var(--primary)] cursor-pointer"
                />
                <div className="mt-6 space-y-3">
                  {[
                    { label: 'Verified skill evidence', value: Math.min(100, Math.round(capabilityCoverage * 0.95)) },
                    { label: 'Role match confidence', value: Math.min(100, Math.round(capabilityCoverage * 0.9)) },
                    { label: 'Mobility path coverage', value: Math.min(100, Math.round(capabilityCoverage * 0.82)) },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">{m.label}</span>
                        <span className="text-foreground font-semibold">{m.value}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-border overflow-hidden">
                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${m.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="text-primary font-semibold">Projected impact:</span> at {capabilityCoverage}% coverage, Dofinta surfaces internal matches before external reqs for most priority roles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-primary mb-3">Dofinta X.1</p>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
              Built to make workforce intelligence operational
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              From artifact-level evidence to GPU-accelerated matching and governed recommendations, Dofinta turns fragmented talent data into defensible decisions.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#home"
                className="px-7 py-3.5 rounded-full bg-primary hover:opacity-90 text-primary-foreground text-xs font-extrabold tracking-[0.14em] uppercase transition-all"
              >
                Back to top
              </a>
              <a
                href="/#contact"
                className="px-7 py-3.5 rounded-full border border-primary/50 text-primary hover:bg-primary/10 text-xs font-extrabold tracking-[0.14em] uppercase transition-all"
              >
                Contact Dofinta
              </a>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

export default DofintaTechnicalProfilePage;
