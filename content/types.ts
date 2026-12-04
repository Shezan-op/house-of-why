/**
 * House of Why — Curriculum & Visual Learning TypeScript Schema
 *
 * Pure declarative, strictly typed definitions for all 4 courses,
 * 20 VisualBlock diagram types, interactive module simulations,
 * lesson sections, knowledge checks, assignments, rubrics, and
 * course reference libraries (frameworks, drills, case studies, glossary).
 *
 * Security & Epistemic Rule:
 * - Zero executable JavaScript strings anywhere in VisualBlock or content data.
 * - Debrief notes in SimulationStage are revealed only after learner attempt.
 * - KnowledgeCheckItem supports concept recall and never reveals assignment solutions.
 */

export const VISUAL_BLOCK_TYPES = [
  'flowchart',
  'process-diagram',
  'decision-tree',
  'mind-map',
  'concept-map',
  'framework-diagram',
  'step-sequence',
  'comparison-diagram',
  'before-after',
  'funnel',
  'timeline',
  'matrix-grid',
  'relationship-diagram',
  'hierarchy',
  'customer-journey-map',
  'decision-model',
  'annotated-example',
  'interactive-demo',
  'formula',
  'cause-effect',
] as const;

export type VisualBlockType = (typeof VISUAL_BLOCK_TYPES)[number];

export interface BaseVisualBlock {
  id: string;
  title: string;
  caption: string;
  textSummary: string;
}

export interface FlowchartNode {
  id: string;
  label: string;
  detail?: string;
  kind?: 'start' | 'process' | 'decision' | 'outcome';
}

export interface FlowchartEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FlowchartVisualBlock extends BaseVisualBlock {
  type: 'flowchart';
  direction?: 'horizontal' | 'vertical';
  nodes: FlowchartNode[];
  edges: FlowchartEdge[];
}

export interface ProcessStage {
  id: string;
  title: string;
  summary: string;
  inputs?: string[];
  outputs?: string[];
}

export interface ProcessDiagramVisualBlock extends BaseVisualBlock {
  type: 'process-diagram';
  stages: ProcessStage[];
  feedbackLoopLabel?: string;
}

export interface DecisionTreeBranch {
  id: string;
  condition: string;
  outcome?: string;
  recommendation?: string;
  followUpQuestion?: string;
  children?: DecisionTreeBranch[];
}

export interface DecisionTreeVisualBlock extends BaseVisualBlock {
  type: 'decision-tree';
  rootQuestion: string;
  branches: DecisionTreeBranch[];
}

export interface MindMapLeaf {
  id: string;
  label: string;
  detail?: string;
}

export interface MindMapBranch {
  id: string;
  label: string;
  summary?: string;
  children: MindMapLeaf[];
}

export interface MindMapVisualBlock extends BaseVisualBlock {
  type: 'mind-map';
  centralTopic: string;
  centralDetail?: string;
  branches: MindMapBranch[];
}

export interface ConceptNode {
  id: string;
  label: string;
  category?: string;
  summary?: string;
}

export interface ConceptLink {
  from: string;
  to: string;
  relationship: string;
}

export interface ConceptMapVisualBlock extends BaseVisualBlock {
  type: 'concept-map';
  concepts: ConceptNode[];
  links: ConceptLink[];
}

export interface FrameworkPart {
  id: string;
  code?: string;
  label: string;
  purpose: string;
  promptQuestion?: string;
  example?: string;
}

export interface FrameworkDiagramVisualBlock extends BaseVisualBlock {
  type: 'framework-diagram';
  frameworkName: string;
  layout?: 'pillars' | 'layers' | 'cycle' | 'quadrant';
  parts: FrameworkPart[];
}

export interface SequenceStep {
  stepNumber: number;
  title: string;
  action: string;
  why?: string;
  example?: string;
}

export interface StepSequenceVisualBlock extends BaseVisualBlock {
  type: 'step-sequence';
  steps: SequenceStep[];
}

export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
  takeaway?: string;
}

export interface ComparisonDiagramVisualBlock extends BaseVisualBlock {
  type: 'comparison-diagram';
  leftLabel: string;
  rightLabel: string;
  rows: ComparisonRow[];
}

export interface BeforeAfterPanel {
  label: string;
  content: string;
  notes: string[];
}

export interface BeforeAfterVisualBlock extends BaseVisualBlock {
  type: 'before-after';
  context?: string;
  before: BeforeAfterPanel;
  after: BeforeAfterPanel;
}

export interface FunnelStage {
  id: string;
  label: string;
  audienceState: string;
  goal: string;
  dropOffRisk?: string;
  metricHint?: string;
}

export interface FunnelVisualBlock extends BaseVisualBlock {
  type: 'funnel';
  stages: FunnelStage[];
}

export interface TimelineMilestone {
  id: string;
  marker: string;
  title: string;
  description: string;
  actionNote?: string;
}

export interface TimelineVisualBlock extends BaseVisualBlock {
  type: 'timeline';
  unitLabel?: string;
  milestones: TimelineMilestone[];
}

export interface MatrixCell {
  rowIndex: number;
  colIndex: number;
  title: string;
  summary: string;
  action?: string;
  highlight?: boolean;
}

export interface MatrixGridVisualBlock extends BaseVisualBlock {
  type: 'matrix-grid';
  xAxisLabel: string;
  yAxisLabel: string;
  columns: string[];
  rows: string[];
  cells: MatrixCell[];
}

export interface RelationshipEntity {
  id: string;
  label: string;
  role: string;
  isPrimary?: boolean;
}

export interface RelationshipConnection {
  from: string;
  to: string;
  label: string;
  direction?: 'one-way' | 'two-way';
}

export interface RelationshipDiagramVisualBlock extends BaseVisualBlock {
  type: 'relationship-diagram';
  pattern?: 'hub-spoke' | 'loop' | 'network' | 'tension';
  entities: RelationshipEntity[];
  connections: RelationshipConnection[];
}

export interface HierarchyLevel {
  id: string;
  rank: number;
  label: string;
  description: string;
  items: string[];
}

export interface HierarchyVisualBlock extends BaseVisualBlock {
  type: 'hierarchy';
  levels: HierarchyLevel[];
}

export interface JourneyStage {
  id: string;
  stageName: string;
  customerThought: string;
  emotion: string;
  frictionPoint: string;
  opportunity: string;
  touchpoint?: string;
}

export interface CustomerJourneyMapVisualBlock extends BaseVisualBlock {
  type: 'customer-journey-map';
  personaLabel?: string;
  stages: JourneyStage[];
}

export interface DecisionFactor {
  id: string;
  name: string;
  weightLabel?: string;
  questionToAsk: string;
  strongSignal: string;
  weakSignal: string;
}

export interface DecisionModelVisualBlock extends BaseVisualBlock {
  type: 'decision-model';
  decisionQuestion: string;
  factors: DecisionFactor[];
  decisionRule: string;
}

export interface AnnotatedSegment {
  id: string;
  text: string;
  annotationLabel: string;
  explanation: string;
  highlight?: boolean;
}

export interface AnnotatedExampleVisualBlock extends BaseVisualBlock {
  type: 'annotated-example';
  formatLabel: string;
  subjectOrHeader?: string;
  segments: AnnotatedSegment[];
}

export interface InteractiveDemoControl {
  id: string;
  label: string;
  summary: string;
  outputTitle: string;
  outputBody: string;
  breakdown: Array<{
    label: string;
    detail: string;
  }>;
  takeaway: string;
}

export interface InteractiveDemoVisualBlock extends BaseVisualBlock {
  type: 'interactive-demo';
  prompt: string;
  controlLabel: string;
  controls: InteractiveDemoControl[];
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  role: 'numerator' | 'denominator' | 'multiplier' | 'term';
  meaning: string;
  leverHint: string;
}

export interface FormulaVisualBlock extends BaseVisualBlock {
  type: 'formula';
  expression: string;
  attribution?: string;
  variables: FormulaVariable[];
  workedExample?: {
    scenario: string;
    application: string;
  };
}

export interface CauseEffectChain {
  id: string;
  cause: string;
  mechanism: string;
  effect: string;
  intervention?: string;
}

export interface CauseEffectVisualBlock extends BaseVisualBlock {
  type: 'cause-effect';
  chains: CauseEffectChain[];
}

export type VisualBlock =
  | FlowchartVisualBlock
  | ProcessDiagramVisualBlock
  | DecisionTreeVisualBlock
  | MindMapVisualBlock
  | ConceptMapVisualBlock
  | FrameworkDiagramVisualBlock
  | StepSequenceVisualBlock
  | ComparisonDiagramVisualBlock
  | BeforeAfterVisualBlock
  | FunnelVisualBlock
  | TimelineVisualBlock
  | MatrixGridVisualBlock
  | RelationshipDiagramVisualBlock
  | HierarchyVisualBlock
  | CustomerJourneyMapVisualBlock
  | DecisionModelVisualBlock
  | AnnotatedExampleVisualBlock
  | InteractiveDemoVisualBlock
  | FormulaVisualBlock
  | CauseEffectVisualBlock;

export type ExampleTier =
  | 'bad'
  | 'average'
  | 'good'
  | 'excellent'
  | 'weak'
  | 'improved'
  | 'professional'
  | 'incorrect'
  | 'effective';

export interface LessonCallout {
  label: string;
  body: string;
  tone?: 'insight' | 'warning' | 'principle';
}

export interface LessonExample {
  tier: ExampleTier;
  label: string;
  context?: string;
  copy: string;
  analysis: string;
}

export interface LessonScenario {
  context: string;
  situation: string;
  application: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: LessonCallout;
  examples?: LessonExample[];
  scenarios?: LessonScenario[];
  checklist?: string[];
}

export interface KnowledgeCheckItem {
  id: string;
  question: string;
  selfCheckHint: string;
}

export interface RubricCriterion {
  criterion: string;
  weight: number;
  description: string;
}

export interface AssignmentSpec {
  id: string;
  title: string;
  instructions: string;
  scenarioContext?: string;
  deliverables: string[];
  minWords: number;
  isCapstone?: boolean;
  rubric: RubricCriterion[];
}

export interface SimulationStage {
  id: string;
  stageTitle: string;
  situation: string;
  prompt: string;
  selfCheckPoints: string[];
  debriefNote: string;
}

export interface SimulationBlock {
  id: string;
  title: string;
  personaRole: string;
  scenarioBrief: string;
  constraints: string[];
  stages: SimulationStage[];
}

export interface Lesson {
  slug: string;
  lessonNumber: string;
  title: string;
  estimatedMinutes: number;
  isCapstone?: boolean;
  objectives: string[];
  sections: LessonSection[];
  visualBlocks: VisualBlock[];
  knowledgeCheck?: KnowledgeCheckItem[];
  assignment: AssignmentSpec;
}

export interface Module {
  slug: string;
  moduleNumber: number;
  title: string;
  description: string;
  simulation?: SimulationBlock;
  lessons: Lesson[];
}

export type FrameworkClassification =
  | 'established-framework'
  | 'scientific-theory'
  | 'management-tool'
  | 'practitioner-heuristic'
  | 'creative-technique';

export interface FrameworkEntry {
  id: string;
  name: string;
  category: string;
  classification: FrameworkClassification;
  origin?: string;
  purpose: string;
  definition: string;
  psychologyOrFoundation: string;
  structure: string[];
  howItWorks?: string;
  whenToUse: string[];
  whenNotToUse: string[];
  simpleExample: string;
  professionalExample?: string;
  realWorldApplications?: string[];
  badApplication?: string;
  howToImprove?: string;
  commonMistake: string;
  limitations?: string[];
  overlapsWith?: string[];
  practicePrompt: string;
}

export interface FrameworkCategoryGroup {
  category: string;
  description: string;
  frameworks: FrameworkEntry[];
}

export interface FrameworkSelectionRule {
  goal: string;
  recommendedFramework: string;
  why: string;
}

export interface DrillEntry {
  id: string;
  title: string;
  category: string;
  difficulty: 'foundational' | 'intermediate' | 'advanced';
  suggestedMinutes: number;
  limitedInfoMode?: boolean;
  prompt: string;
  constraints: string[];
  selfReviewChecklist: string[];
  whyThisTrainsYourBrain: string;
}

export interface CaseStudyEntry {
  id: string;
  title: string;
  companyOrSubject: string;
  industry: string;
  outcome: 'success' | 'failed-offer' | 'mixed-pivot';
  isDocumentedCase: boolean;
  sourceNote: string;
  marketContext: string;
  customerProblem: string;
  targetAudience: string;
  consumerMotivation: string;
  existingAlternatives: string;
  offerDesign: string;
  valueProposition: string;
  pricing: string;
  positioning: string;
  buyingFriction: string;
  competitiveAdvantage: string;
  businessModel: string;
  risks: string[];
  lessons: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  plainEnglishDefinition: string;
  whyItMatters: string;
  example: string;
  evidenceStatus?: 'empirical-research' | 'commercial-framework' | 'practitioner-heuristic';
  relatedTerms?: string[];
}

export interface Course {
  slug: string;
  sortOrder: number;
  title: string;
  shortTitle: string;
  description: string;
  intendedLevel: string;
  estimatedHours: number;
  learningOutcomes: string[];
  skillsDeveloped?: string[];
  graduationCriteria?: string[];
  frameworkCategories?: FrameworkCategoryGroup[];
  frameworkSelectionGuide?: FrameworkSelectionRule[];
  drills?: DrillEntry[];
  caseStudies?: CaseStudyEntry[];
  glossary?: GlossaryTerm[];
  modules: Module[];
}
