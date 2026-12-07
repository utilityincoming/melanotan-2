"""Migrate reviewed homepage, protocol and side-effect prose. Defaults to a dry run."""
import argparse
from pathlib import Path

HOME = Path("src/pages/index.astro")
EFFECTS = Path("src/pages/side-effects.astro")


def claim(key, cite=False):
    return f'<ClaimText id="{key}"' + (' cite' if cite else '') + ' />'


replacements = {
    HOME: [
        ('Melanotan 2 activates melanocortin receptors. In pigment-producing skin cells, signaling through MC1R stimulates production of eumelanin, a dark pigment.', claim('mechanism', True)),
        ('In a phase I pilot study{SUBJECT_COUNT.verified ? ` of ${SUBJECT_COUNT.value} volunteers` : ""}, two participants showed increased skin pigmentation at follow-up.', claim('pilotPigment')),
        ('MC1R activation on melanocytes triggers cAMP-dependent melanogenesis — the\n        production of eumelanin, the dark pigment behind tanning. Dorr and colleagues measured pigmentation one week after the study ended.', claim('mechanism') + ' ' + claim('pilotPigment')),
        ('MT-2 is a cyclic heptapeptide analogue of α-MSH. It binds MC1R, MC3R, MC4R, and MC5R.', claim('structure', True) + ' ' + claim('receptorProfile', True)),
        ('Two participants showed increased pigmentation when researchers checked one week after the pilot ended.', claim('pilotPigment')),
        ('Some volunteers reported nausea during the pilot. The abstract gives no day of onset.', claim('pilotNausea')),
        ('The pilot was still underway. Researchers reported skin colour at follow-up, leaving the order of freckle and skin changes unknown.', claim('onset')),
        ('One week after the two-week study period, researchers measured increased pigmentation in two volunteers.', claim('pilotPigment')),
        ('Follow-up ended in week three. The study gives no duration for the colour change.', claim('duration')),
        ('The pilot reported pigmentation at follow-up. It did not establish a maintenance schedule.', claim('scheduleLimit')),
        ('Nausea was more common after MT-2 than after placebo in the crossover trial.', claim('nausea')),
        ('Have a clinician assess any new or changing mole, including a change in colour, shape or border.', claim('moleReferral', True)),
        ('Have a new or changing mole assessed by a clinician.', claim('moleReferral')),
        ('Participants reported nausea more often after MT-2 than after placebo (Wessells 1998).', claim('nausea', True)),
        ('Synthesis uses organic solvents and TFA. A legitimate COA reports residual levels against safety thresholds.', claim('solvents')),
        ('"Two of the three volunteers showed increased pigmentation one week after MT-2 dosing ended."', 'claims.pilotPigment.text'),
        ('"In a trial of 28 men, skin darkened in participants who received NDP-α-MSH (MT-1). The placebo group showed no darkening."', 'claims.mt1Trial.text'),
        ('"In the sunlight study, tanning on the back lasted at least three weeks longer in the MT-1 group than in the sunlight-only group."', 'claims.mt1Uv.text'),
    ],
    Path("src/pages/protocol.astro"): [
        ("""<li>Swab the vial stopper with an alcohol wipe.</li>
      <li>Draw {volumeMl} mL of bacteriostatic water into a sterile syringe.</li>
      <li>Insert the needle through the stopper at an angle, aiming the stream at the glass wall — not directly at the powder.</li>
      <li>Gently roll the vial between palms. Do not shake. Let it sit for 5–10 minutes if cloudy.</li>""",
         '<li>' + claim('procedure') + '</li>'),
        ('{figures[key].value}<FigureStatus figure={figures[key]} />', '<ClaimText id={key} />'),
        *[(f'{{figures.{key}.value}}<FigureStatus figure={{figures.{key}}} />', claim(key))
          for key in ('needle', 'angle')],
    ],
    EFFECTS: [
        ('In a crossover trial of 10 men, participants reported nausea, reduced appetite, stretching and yawning more often after MT-2 than after placebo.', claim('trialSummary', True)),
        ('Seek emergency care for an erection lasting four hours or longer.', claim('emergency', True)),
        ('Researchers compared MT-2 with placebo. In the crossover trial, participants reported nausea more often after MT-2.', claim('nausea')),
        ('Clinicians documented mole changes in one patient. This observation cannot tell us how often those changes occur.', claim('newMoles')),
        ('One patient developed new moles and noticed existing moles darken after MT-2 exposure. A single case cannot tell us how often this happens.', claim('darkening') + ' ' + claim('newMoles')),
        ('Have a clinician assess any new or changing mole.', claim('moleReferral', True)),
        ('The MT-2 pilot abstract reports increased facial pigmentation in two volunteers one week after dosing ended. It gives no separate account of facial flushing.', claim('flushing')),
        ('The Dorr phase I pilot{SUBJECT_COUNT.verified ? ` enrolled ${SUBJECT_COUNT.value} volunteers` : " was small"}.\n      The Wessells crossover trial enrolled men with psychogenic erectile dysfunction and monitored erections for six hours.', claim('pilotDesign') + ' ' + claim('monitoring')),
    ],
}

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--apply', action='store_true')
args = parser.parse_args()
changes = {}
for path, mapping in replacements.items():
    original = path.read_text()
    updated = original
    for old, new in mapping:
        if old not in updated and new in updated:
            continue
        if updated.count(old) != 1:
            raise SystemExit(f'{path}: unmatched or ambiguous: {old}')
        updated = updated.replace(old, new)
    if 'import ClaimText ' not in updated:
        imports = 'import ClaimText from "../components/ClaimText.astro";\n'
        if path == HOME:
            imports += 'import { claims } from "../content/claim-registry";\n'
        updated = updated.replace('---\n', '---\n' + imports, 1)
    if original != updated:
        changes[path] = updated

for path, updated in changes.items():
    print(path)
    if args.apply:
        path.write_text(updated)
print(f'{len(changes)} files differ')
