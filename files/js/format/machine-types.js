// ══════════════════════════════════════════════════════════════════
//  WHAT A MACHINE IS
// ══════════════════════════════════════════════════════════════════
// The kinds of machine, what each has, and the settings that change what one
// decides. Import-free: every other part of the app, the engine included, may
// read this and it knows about none of them. js/core/state.js re-exports it.

// `label` is the compact name used wherever space is tight (the header button,
// badges, formal definitions). `fullName` is the unabbreviated textbook name and
// is what the model picker lists; it falls back to `label` if ever omitted.
export const MachineTypes = {
  'DFA': { label: 'DFA', noun: 'a DFA', fullName: 'Deterministic Finite Automaton', category: 'fa', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, badge: 'bd-dfa', file: 'dfa' },
  'NFA': { label: 'NFA', noun: 'an NFA', fullName: 'Nondeterministic Finite Automaton', category: 'fa', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, badge: 'bd-nfa', file: 'nfa' },
  'ε-NFA': { label: 'ε-NFA', noun: 'an ε-NFA', fullName: 'Finite Automaton with ε-Transitions', category: 'fa', implemented: true, hasEpsilon: true, hasStack: false, hasTape: false, isTransducer: false, badge: 'bd-enfa', file: 'enfa' },
  '2DFA': { label: '2DFA', noun: 'a 2DFA', fullName: 'Two-Way Deterministic Finite Automaton', category: 'fa', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, hasEndMarkers: true, isTransducer: false, badge: 'bd-2dfa', file: 'twdfa' },
  '2NFA': { label: '2NFA', noun: 'a 2NFA', fullName: 'Two-Way Nondeterministic Finite Automaton', category: 'fa', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, hasEndMarkers: true, isTransducer: false, badge: 'bd-2nfa', file: 'twnfa' },
  // isWeighted: edges carry a numeric probability rather than only a symbol, and
  // a run is a distribution over Q instead of a single state. isOmega: the input
  // is an infinite (ultimately periodic) word, so acceptance is a property of the
  // run's cycle rather than of a final configuration.
  'PFA': { label: 'PFA', noun: 'a PFA', fullName: 'Probabilistic Finite Automaton', category: 'fa', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isWeighted: true, badge: 'bd-pfa', file: 'pfa' },
  // The ω-automata are one structure — Q, Σ, δ, q₀ — crossed over two axes:
  // determinism, and the acceptance condition α that judges inf(r). Both are
  // named by the type, so the label on screen is always the machine you have.
  //
  //   omegaCondition — which predicate decides a run. Drives the simulator, the
  //                    tuple, and the class label; see the OmegaAcceptance
  //                    registry below.
  //   deterministic  — δ must be single-valued. Costs expressive power under
  //                    Büchi alone: DBA ⊊ NBA, while DPA = NPA and
  //                    DcoBA = NcoBA.
  'DBA': { label: 'DBA', noun: 'a DBA', fullName: 'Deterministic Büchi Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'buchi', deterministic: true, badge: 'bd-dba', file: 'dba' },
  'DcoBA': { label: 'DcoBA', noun: 'a DcoBA', fullName: 'Deterministic co-Büchi Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'cobuchi', deterministic: true, badge: 'bd-dba', file: 'dcoba' },
  'DPA': { label: 'DPA', noun: 'a DPA', fullName: 'Deterministic Parity Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'parity', deterministic: true, badge: 'bd-dba', file: 'dpa' },
  'DWA': { label: 'DWA', noun: 'a DWA', fullName: 'Deterministic Weak Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'weak', deterministic: true, badge: 'bd-dba', file: 'dwa' },
  'NBA': { label: 'NBA', noun: 'an NBA', fullName: 'Nondeterministic Büchi Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'buchi', deterministic: false, badge: 'bd-nba', file: 'buchi' },
  'NcoBA': { label: 'NcoBA', noun: 'an NcoBA', fullName: 'Nondeterministic co-Büchi Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'cobuchi', deterministic: false, badge: 'bd-nba', file: 'ncoba' },
  'NPA': { label: 'NPA', noun: 'an NPA', fullName: 'Nondeterministic Parity Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'parity', deterministic: false, badge: 'bd-nba', file: 'npa' },
  'NWA': { label: 'NWA', noun: 'an NWA', fullName: 'Nondeterministic Weak Automaton', category: 'omega', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, isOmega: true, omegaCondition: 'weak', deterministic: false, badge: 'bd-nba', file: 'nwa' },

  'DPDA': { label: 'DPDA', noun: 'a DPDA', fullName: 'Deterministic Pushdown Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-dpda', file: 'pda' },
  'NPDA': { label: 'NPDA', noun: 'an NPDA', fullName: 'Nondeterministic Pushdown Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-npda', file: 'npda' },
  'QA': { label: 'Queue Automaton', noun: 'a queue automaton', fullName: 'Queue Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-qa', file: 'queue' },
  'Counter': { label: 'Counter Automaton', noun: 'a counter automaton', fullName: 'One-Counter Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-counter', file: 'counter' },
  '2PDA': { label: '2-Stack PDA', noun: 'a 2-stack PDA', fullName: 'Two-Stack Pushdown Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-2pda', file: 'twopda' },
  // Recognises exactly the tree-adjoining languages (see the `tag` page in
  // js/reference/concept-guide.js). Its store is a *stack of stacks*, which is strictly
  // more than one stack and strictly less than two independent ones: 2PDA
  // above is Turing-equivalent, and this is not.
  'EPDA': { label: 'EPDA', noun: 'an EPDA', fullName: 'Embedded Pushdown Automaton', category: 'mem', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: false, badge: 'bd-epda', file: 'epda' },

  'TM': { label: 'TM (DTM)', noun: 'a TM', fullName: 'Deterministic Turing Machine', category: 'tm', implemented: true, hasEpsilon: false, hasStack: true, hasTape: true, isTransducer: false, badge: 'bd-tm', file: 'tm' },
  'NDTM': { label: 'NDTM', noun: 'an NDTM', fullName: 'Nondeterministic Turing Machine', category: 'tm', implemented: true, hasEpsilon: false, hasStack: true, hasTape: true, isTransducer: false, badge: 'bd-ndtm', file: 'ndtm' },
  'MTM': { label: 'MTM', noun: 'an MTM', fullName: 'Multi-Tape Turing Machine', category: 'tm', implemented: true, hasEpsilon: true, hasStack: true, hasTape: true, isTransducer: false, badge: 'bd-mtm', file: 'mtm' },
  'LBA': { label: 'LBA', noun: 'an LBA', fullName: 'Linear Bounded Automaton', category: 'tm', implemented: true, hasEpsilon: false, hasStack: true, hasTape: true, hasEndMarkers: true, isTransducer: false, badge: 'bd-lba', file: 'lba' },
  // Turing-complete without a tape: k registers holding natural numbers, and
  // moves that add one, take one away or test for zero (js/machines/register.js).
  // hasRegisters: the input is the registers' starting values rather than a
  // word, so there is no Σ — everything that enumerates Σ* counts inputs
  // instead, and the Registers section stands where the alphabet does.
  'Minsky': { label: 'Minsky Machine', noun: 'a Minsky machine', fullName: 'Minsky Register Machine', category: 'tm', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: false, hasRegisters: true, badge: 'bd-minsky', file: 'minsky' },

  'Moore': { label: 'Moore', noun: 'a Moore machine', fullName: 'Moore Machine', category: 'special', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: true, badge: 'bd-moore', file: 'moore' },
  'Mealy': { label: 'Mealy', noun: 'a Mealy machine', fullName: 'Mealy Machine', category: 'special', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, isTransducer: true, badge: 'bd-mealy', file: 'mealy' },
  'FST': { label: 'FST', noun: 'an FST', fullName: 'Finite State Transducer', category: 'special', implemented: true, hasEpsilon: true, hasStack: false, hasTape: false, isTransducer: true, badge: 'bd-fst', file: 'fst' },
  'PDT': { label: 'Pushdown Transducer', noun: 'a pushdown transducer', fullName: 'Pushdown Transducer', category: 'special', implemented: true, hasEpsilon: true, hasStack: true, hasTape: false, isTransducer: true, badge: 'bd-pdt', file: 'pdt' },
  '2DFT': { label: '2-Way Transducer', noun: 'a 2-way transducer', fullName: 'Two-Way Deterministic Finite Transducer', category: 'special', implemented: true, hasEpsilon: false, hasStack: false, hasTape: false, hasEndMarkers: true, isTransducer: true, badge: 'bd-2dft', file: 'twodft' }
};

// The acceptance conditions an ω-automaton can carry, keyed by a machine type's
// omegaCondition. All four judge the same object: inf(r), the set of states the
// run visits infinitely often. On an ultimately periodic input that set is
// exactly the states on the run's lasso cycle, which is why the eight types
// share one simulator and differ only in a predicate over that cycle.
//
//   usesPriority — α is a per-state integer instead of a subset of Q.
//   structural   — α is a subset of Q judged the Büchi way, but the *automaton*
//                  must additionally satisfy a shape constraint.
export const OmegaAcceptance = {
  buchi: {
    label: 'Büchi', tuple: 'F',
    plain: 'Accepts when an accepting state comes back forever.',
    say: 'inf(r) ∩ F ≠ ∅ — some accepting state recurs forever',
    usesPriority: false, structural: false
  },
  cobuchi: {
    label: 'co-Büchi', tuple: 'F',
    plain: 'Accepts when the marked states stop coming back.',
    say: 'inf(r) ∩ F = ∅ — every state of F is visited only finitely often',
    usesPriority: false, structural: false
  },
  parity: {
    label: 'Parity', tuple: 'Ω',
    plain: 'States have numbers. Accepts when the smallest one that comes back forever is even.',
    say: 'the least priority recurring forever is even',
    usesPriority: true, structural: false
  },
  weak: {
    label: 'Weak', tuple: 'F',
    plain: 'Like Büchi, where states that can reach each other all accept or all do not.',
    say: 'Büchi acceptance, on an automaton whose every SCC lies inside F or outside it',
    usesPriority: false, structural: true
  }
};

export const MachineCategories = [
  { id: 'fa', label: 'Finite Automata', machines: ['DFA', 'NFA', 'ε-NFA', '2DFA', '2NFA', 'PFA'] },
  { id: 'omega', label: 'Omega Automata', machines: ['DBA', 'DcoBA', 'DPA', 'DWA', 'NBA', 'NcoBA', 'NPA', 'NWA'] },
  { id: 'mem', label: 'Memory Automata', machines: ['DPDA', 'NPDA', 'QA', 'Counter', '2PDA', 'EPDA'] },
  { id: 'tm', label: 'Turing Machines', machines: ['TM', 'NDTM', 'MTM', 'LBA', 'Minsky'] },
  { id: 'special', label: 'Transducers', machines: ['Moore', 'Mealy', 'FST', 'PDT', '2DFT'] }
];

// ── types that were folded into another ───────────────────────────
// Two names were a second name for a machine the app already had: `ITM` was a TM
// whose tape runs on to the left, and `PDA` a DPDA. Files, links, tabs and
// exercises written before December 2026 still say them, so they are read here, and
// nothing writes them.
const OLD_TYPES = Object.freeze({
  ITM: Object.freeze({ machine: 'TM', twoWayTape: true }),
  PDA: Object.freeze({ machine: 'DPDA' })
});

/** The name a type goes by now. */
export const typeNow = m => (Object.hasOwn(OLD_TYPES, m) ? OLD_TYPES[m].machine : m);

/**
 * A document, a tab or a target that says an old type, made to say what it means
 * now, setting included. Changes the object it is given, and returns it.
 */
export function renameOldType(d) {
  if (!d || !Object.hasOwn(OLD_TYPES, d.machine)) return d;
  const { machine, twoWayTape } = OLD_TYPES[d.machine];
  d.machine = machine;
  if (twoWayTape) {
    d.config = { ...d.config, twoWayTape };
    if ('twoWayTape' in d) d.twoWayTape = twoWayTape;
  }
  return d;
}

/** The type's row. One this build does not know reads as a DFA. */
export function getMachineConfig(m) { return MachineTypes[typeNow(m)] || MachineTypes['DFA']; }

// ── how many tapes ────────────────────────────────────────────────
// A multi-tape machine's arity used to be the literal 2..4, written out in
// seven places — the picker's markup, the picker's clamp, the wizard's
// clamp, the wizard's validation, the wizard's option list, StateMate's
// schema and its agent tool. Four is not a fact about anything: k tapes are
// k Tape objects and k columns on a transition, and nothing in the
// simulators, the tracker or the save format counts to four.

/** Fewer than two tapes is a single-tape machine, which is a different type. */
export const MIN_TAPES = 2;

/**
 * The hard ceiling, which is a UI limit rather than a theoretical one.
 * Every rule of a k-tape machine is a k-column row and the tracker draws k
 * rows, so this is the point past which the *dialog* stops being usable —
 * the machine layer itself has no opinion.
 */
export const TAPE_LIMIT = 64;

/** Any integer arity, held inside the bounds the app can actually draw. */
export function clampTapeCount(n) {
  const v = Math.floor(Number(n));
  if (!Number.isFinite(v)) return MIN_TAPES;
  return Math.max(MIN_TAPES, Math.min(TAPE_LIMIT, v));
}

/**
 * The settings that belong to a machine rather than to the reader: what a run
 * decides, how its symbols are written, what its states are called. A tab and a
 * file carry these and no others. Settings marks their rows "This workspace".
 *
 * Every other key of App.config is the app's, and has one value whichever tab
 * is up. A tab used to bring all of them back with it, so a state size or an
 * autosave interval set in one tab was undone by switching to another.
 */
export const MACHINE_SETTINGS = Object.freeze([
  'transducerAccepts', 'twoWayTape', 'pfaCutPoint', 'detectLoops', 'maxPdaSteps',
  'maxTapeCount', 'maxTmSteps', 'maxRegSteps', 'pdaParadigm', 'sym', 'statePrefix'
]);

/** Those of `config` and nothing else, in the order a file writes them. */
export function machineSettingsOf(config) {
  const out = {};
  for (const k of MACHINE_SETTINGS) {
    if (config[k] !== undefined) out[k] = k === 'sym' ? { ...config.sym } : config[k];
  }
  return out;
}

/** Those settings as shipped, and the Language panel's budget for one word. */
export const MACHINE_DEFAULTS = Object.freeze({
  transducerAccepts: false, twoWayTape: false, pfaCutPoint: 0.5, detectLoops: true,
  maxPdaSteps: 2000, maxTapeCount: 8, maxTmSteps: 10000, maxRegSteps: 100000,
  pdaParadigm: 'explicit', statePrefix: 'q', langStepBudget: 400,
  sym: Object.freeze({ eps: 'ε', any: 'Σ', blank: '⊔', leftMarker: '⊢', rightMarker: '⊣', stackBottom: 'Z', lambda: 'λ' })
});

/**
 * A machine as the engine takes it, from a document, a target or a worker's
 * message: alphabets as sets, every setting said. Nothing is shared with what
 * it was made from but the states and moves, which the engine only reads.
 */
export function machineFrom(from) {
  const doc = renameOldType({ ...from });
  const config = { ...MACHINE_DEFAULTS, ...doc.config, sym: { ...MACHINE_DEFAULTS.sym, ...doc.config?.sym } };
  return {
    machine: doc.machine || 'DFA', config,
    states: doc.states || [], transitions: doc.transitions || [],
    startId: doc.startId ?? null, accepts: new Set(doc.accepts || []),
    sigma: new Set(doc.sigma || []), stackAlpha: new Set(doc.stackAlpha || [config.sym.stackBottom]),
    outputAlpha: new Set(doc.outputAlpha || []),
    tapeCount: clampTapeCount(doc.tapeCount), registers: doc.registers || []
  };
}
