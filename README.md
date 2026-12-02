# ChronoTask

**Advanced weekly scheduling for Home Assistant**

ChronoTask is a Home Assistant integration that lets you create, visualize and manage **recurring weekly schedules** through a clear, editable and truly usable visual planner.

<img width="784" height="563" alt="ChronoTask_1" src="https://github.com/user-attachments/assets/561024b8-fb1b-431c-928f-f957454f1b9c" />


## 📖 Contents

- [Was this really necessary?](#-was-this-really-necessary--yes)
- [Why ChronoTask](#-why-chronotask)
- [The honest story behind the project](#-the-honest-story-behind-the-project)
- [Features](#-features)
- [Project components](#-project-components)
- [Installation](#-installation)
- [Contributing](#-contributing)

---

## ❓ Was this really necessary? ✅ Yes.

Over the past months, tado° [announced](https://community.home-assistant.io/t/tado-rate-limiting-api-calls/928751) significant limitations to the usage of its cloud APIs, introducing very restrictive daily quotas for users without a paid subscription.

One thing needs to be made clear right away: the official tado° integration for Home Assistant still works.
This project does **not** exist because “tado stopped working”.

The real problem is **where the logic lives**.

I could have kept using the tado° planner, but that would have meant:

- relying on an external cloud service for a critical part of my home automation
- being subject to usage limits introduced after the hardware was purchased
- risking to suddenly lose functionality when the daily API rate limit is reached

In my setup, the planner was not only used to schedule heating. It was also used to:
- restore radiator valves to “auto” mode (scheduled operation)
- after window open/close events
- or after temporary manual overrides

In other words, part of my **automation logic** was running outside my home.

Delegating such a central piece of logic to an external service —with the concrete risk of being locked out due to an arbitrarily imposed limit— **was not a sustainable option**.

That is why I decided to bring the **scheduling logic back home**.

---

## 🔍 Why ChronoTask

I looked for alternatives.

There are valid scheduling components in Home Assistant, but **none of them provided a clear and intuitive weekly visual representation** comparable to the tado° planner.

The problem was not “how to schedule things”, but **how to see, understand and manage a whole week at a glance**.

ChronoTask was born from this gap, more from a **missing user experience** than from a technical limitation.

---

## 🧠 The honest story behind the project

I do not have a software development background.

When I decided to try building ChronoTask, I immediately hit a wall: **I did not know how to do it**.

Fortunately (or unfortunately? 🤔), we live in the age of **AI**.

With **a lot of patience**, **many hours of testing**, trial and error, and continuous iteration, I gradually guided AI tools toward the development of this component.

👉 **ChronoTask is developed 100% with the help of AI.**

This also means that:
- some parts of the code may look “unusual”
- not every solution is perfectly idiomatic or elegant

For this reason:
- **everyone is invited to read and review the code**
- pull requests, suggestions and improvements are more than welcome
- issues and feature requests will be evaluated — often together with AI 🙂

ChronoTask is an **open**, **honest** and **evolving** project.

---

## 🚀 Features

ChronoTask provides:

- 📅 **Weekly planner** with configurable time slots
- 🧩 **Recurring rules** with optional start / end
- 🗓 **Multi-slot rules** — one rule, one action, covering multiple days/times at once: pick several days for the same times (with Mon–Fri / Weekend / All shortcuts) and duplicate a slot in one tap
- 🎛 **Any Home Assistant action, with all its parameters** — the menu shows the actions of the chosen entity's domain, and *Other actions…* opens every Home Assistant action (e.g. `notify.*` for an Alexa announcement); the fields are built like in *Developer tools → Actions*: proper inputs for numbers, choices, yes/no, colours and JSON, only the fields the entity supports, required fields checked, names translated
- 🌙 **Overnight and multi-day slots** — e.g. Monday 22:00 → 06:00, or Monday 09:00 → Thursday 09:00, drawn across every day they cover
- 🔲 **Lane layout** — overlapping rules are shown side by side instead of stacking
- ⏸ **Hold / resume / resync** — pause single entities (manual override, open window, away) and let the schedule take over again when the pause ends, with the current expected state exposed for automations
- 💾 **Export / import rules** — download all rules as a JSON file and load it back (this or another Home Assistant), with a dedicated card
- 🔎 **Searchable entity picker** — find an entity by name or id, with icon and friendly name
- 🎨 **Colors and icons** for quick visual recognition
- 🏷 **Tags** to organize and manage groups of rules
- ✅ **Single or bulk enable / disable**
- 🔄 **Real-time UI updates** (always in sync with state)
- 🖥 **Weekly Card** with calendar-style layout
- 🗂 **Rules card** — all rules grouped by tag (or only some tags or rules), enable/disable groups, tap to edit
- 📱 **Mobile-friendly UI** (scrolling, adaptive layout, readable)
- 🌍 **Multi-language UI** — Italian, English, French, German, Spanish, Chinese (auto-detected from Home Assistant, English fallback)


![ChronoTask_2](https://github.com/user-attachments/assets/0f7e469a-06fe-4eff-8d6b-91bcf57c0a5f)

![ChronoTask_3](https://github.com/user-attachments/assets/f8aac1e5-ba6e-4bea-be85-9b82e7408733)

![ChronoTask_4](https://github.com/user-attachments/assets/25d5f971-a89a-47c1-8dde-73f37c371c02)


---

## 🧩 Project components

ChronoTask is not just a card, but a small ecosystem:

### 🔧 Backend integration
- Centralized management of planners and rules
- Services to create, update and remove rules
- Single source of truth for scheduling state

### 📅 Weekly Card
- Weekly calendar-style visualization (slots crossing midnight or spanning several days continue in the next day's column)
- Rule creation and editing directly from the UI, with a searchable entity picker
- Time slots edited as rows of days + times; rules with many slots (e.g. 20) stay readable because slots with the same times are grouped in one row
- Fully usable on desktop and mobile

### 💾 Backup Card
- Export all rules to a JSON file and import them back (add to existing rules, or replace all)
- Invalid rules in a file are skipped and reported; a rule whose id already exists is never overwritten (it gets a new id)
- Also available as services, see below

### 🏷 Rules Card
- All the planner's rules at a glance, **grouped by tag** (a rule with several tags appears in each of its groups), plus a *No tag* group
- Optional filters: only some tags (`tags: [heating, lights]`) and/or single rules (`rules: [...]`), chosen from menus in the card editor
- Enable / disable a whole group with one click, or a single rule with its switch
- Tap a rule to open it in the same edit dialog as the weekly card (the weekly card doesn't need to be on the same view)
- Cards created before with a single `tag:` keep working and look the same (`type: custom:chronotask-tag-manager`)

#### Several actions at once, with delays?
Each rule runs **one** start action and **one** end action. For a sequence (several actions, delays, conditions) use a Home Assistant **script** as the action: ChronoTask shows the script's fields as parameters, so one script can serve many rules.

```yaml
script:
  morning_heating:
    fields:
      room: {selector: {entity: {domain: climate}}}
      temperature: {selector: {number: {min: 5, max: 30, step: 0.5}}}
    sequence:
      - action: climate.set_hvac_mode
        target: {entity_id: "{{ room }}"}
        data: {hvac_mode: heat}
      - delay: "00:00:30"
      - action: climate.set_temperature
        target: {entity_id: "{{ room }}"}
        data: {temperature: "{{ temperature }}"}
```

---

## 📦 Installation

### ✅ Installation via HACS (recommended)

Requires Home Assistant **2024.7** or newer.

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=andker87&repository=Home-Assistant-ChronoTask&category=integration)

ChronoTask is available in the **HACS default store**.

1. Open **HACS**
2. Go to **Integrations**
3. Search for **ChronoTask**
4. Click **Download**
5. Restart Home Assistant
6. Go to **Settings → Devices & Services → Add integration**
7. Search for **ChronoTask**

#### 📌 Frontend cards (automatic)
ChronoTask includes two custom Lovelace cards. The integration registers them **automatically** (with the version in the URL, so an update is never masked by a browser or CDN cache such as Cloudflare): there is nothing to add under Resources.

After the restart, the cards appear in the Custom card section when adding a new card to a dashboard.

> If you previously added `/local/chronotask/...` under **Settings → Dashboards → ⋮ → Resources**, you can safely remove those two entries. Versions up to 1.7.1-beta1 also copied the card files into `<config>/www/chronotask`: those copies are removed automatically.

#### 💾 Backup and restore
Add the card **ChronoTask Backup** to a dashboard (`type: custom:chronotask-backup-card`, optional `planner_id` and `title`). *Export rules* downloads a `.json` file; *Import rules* loads one and lets you choose between **Add to existing** and **Replace all**.

The same is available as services, e.g. to automate a periodic backup:
- `chronotask.export_rules` — returns the document (use it as a response variable)
- `chronotask.import_rules` — `rules` (the list from an export) and `mode`: `merge` (default) or `replace`; a `replace` with no valid rule is refused and changes nothing

#### ⏸ Hold, resume and resync
ChronoTask is event-driven: at the start of a slot it calls `service`, at the end `end_service`. Three services let other automations coexist with the schedule, for **any** service that targets entities (`entity_id` or `target.entity_id`; rules that target areas or devices cannot be held):

- `chronotask.hold` — `entity_id` (one or more), `minutes` *or* `until` (optional: without them the hold never expires), `reason` (free text, e.g. `override`, `window`, `away`). While an entity is held, rules **do not touch it**: if a rule targets several entities only the held ones are skipped. A new hold replaces the previous one; when a timed hold expires the entity is resumed automatically. Holds survive restarts.
- `chronotask.resume` — `entity_id`, `apply` (default `true`). Removes the hold and, if `apply`, runs the action of the **current state**: the last past event (up to 7 days back) among the *enabled* rules that target the entity — a slot start runs the start action, a slot end runs the end action; overnight slots, explicit end days and slots without an end work as expected. Returns `{entity_id: {applied: start|end|null, rule: title|null}}`. Entities that are `unavailable`/`unknown` are skipped with a warning, no retry.
- `chronotask.resync` — `entity_id` (optional; default: every entity targeted by the planner). Applies the current state to the entities that are not held. It is **never called automatically**: call it from an automation after Home Assistant starts, or after enabling a group of rules (`enable_tag` does not apply anything by itself).

At startup, holds that expired while Home Assistant was off are simply removed (nothing is applied: entities may not be available yet — use `resync`).

The sensor `sensor.<planner>_rules` exposes the current state of every targeted entity in the attribute `entities`, updated **before** a rule calls its service, so an automation can compare the real state with the expected one to tell a manual change from a ChronoTask action:

```yaml
entities:
  climate.trv_living:
    scheduled: start            # start | end | null (no enabled rule)
    rule: Living room
    since: "2026-11-03T06:40:00+01:00"
    expected_service: climate.set_temperature
    expected_data: {temperature: 25, hvac_mode: heat}   # without entity_id
    next_change: "2026-11-03T07:10:00+01:00"
    hold: true
    hold_until: "2026-11-03T07:25:00+01:00"             # null = no expiry
    hold_reason: override
```

Each action is also announced with the event `chronotask_action` (`planner_id`, `rule_id`, `title`, `part`: `start` / `end` / `resume` / `resync` / `run_now`, `entity_ids`, `context_id`); the service call carries the same context. `rules` and `entities` are excluded from the recorder history.

**Good to know**
- Only rules that name an `entity_id` (in the data or in `target`) can be held; for rules that target areas or devices `hold` has no effect, and they don't appear in `entities`.
- A `resume` that finds the entity `unavailable`/`unknown` logs a warning and does not retry: that's why a `resync` after startup is recommended.
- Holds are a temporary state: they are not included in export/import.
- With an explicit `planner_id`, `hold` also works on entities that have no rule (e.g. a room without a schedule); `resume` then returns `applied: null`.
- For simple cases `hold(minutes: N)` is all you need. Use a Home Assistant `timer` instead when you want to see the remaining time on a dashboard, or when the end of the pause must run your own logic (is a window still open? are you away?) rather than a plain `resume`.

<details>
<summary><b>Real-world example: Tado-style radiator valves</b> (manual override, open windows, away, restart)</summary>

<br>

This is how ChronoTask replaces the Tado app logic for thermostatic valves integrated via HomeKit (`off`/`heat` only), with the Tado app set not to intervene. Behaviour to reproduce: a weekly schedule; after a **manual change** the valve is left alone for N minutes (different per room), then goes back to the schedule; with a **window open** for 40 s the valve turns off and stays off until the window is closed, then goes back to the schedule.

**Rules: one per room, with multiple slots** (in the real setup 25 single-day rules became 4):

```yaml
action: chronotask.add_rule
data:
  planner_id: <planner_id>
  title: Kids room
  tags: [kids_room, heating]
  service: climate.set_temperature
  service_data: {entity_id: climate.trv_kids_room, hvac_mode: heat, temperature: 21}
  end_service: climate.turn_off
  end_service_data: {entity_id: climate.trv_kids_room}
  slots:
    - {day: 0, start: "06:30", end: "07:00"}
    - {day: 1, start: "06:30", end: "07:00"}
    # ...
    - {day: 6, start: "21:15", end: "21:45"}
```

**The key piece: one "back to schedule" script, called by every scenario:**

```yaml
script:
  trv_back_to_schedule:
    mode: parallel
    fields:
      trv: {}
    sequence:
      - variables:
          room: "{{ trv.split('.')[1][4:] }}"        # climate.trv_living -> living
      - action: timer.cancel
        target: {entity_id: "timer.override_trv_{{ room }}"}
      - if:
          - "{{ is_state('input_boolean.away_mode', 'on') or is_state('binary_sensor.windows_' ~ room, 'on') }}"
        then:
          - action: chronotask.hold
            data:
              planner_id: <planner_id>
              entity_id: "{{ trv }}"
              reason: "{{ 'away' if is_state('input_boolean.away_mode', 'on') else 'window' }}"
          - action: climate.turn_off
            target: {entity_id: "{{ trv }}"}
        else:
          - action: chronotask.resume
            data: {planner_id: <planner_id>, entity_id: "{{ trv }}"}
            response_variable: resumed
          # no enabled rule (heating season off, room without a schedule) -> off
          - if: "{{ resumed[trv].applied is none }}"
            then:
              - action: climate.turn_off
                target: {entity_id: "{{ trv }}"}
```

**Telling a manual change from a scheduled one** — compare the real state with the expected one from `entities` (e.g. in `custom_templates/heating.jinja`):

```jinja
{%- macro trv_expected(trv) -%}
  {%- set room = trv.split('.')[1][4:] -%}
  {%- set sched = (state_attr('sensor.heating_rules', 'entities') or {}).get(trv) or {} -%}
  {%- if is_state('input_boolean.away_mode', 'on')
        or is_state('binary_sensor.windows_' ~ room, 'on')
        or not is_state('input_boolean.heating', 'on')
        or sched.get('scheduled') is none -%}
    {{- {'mode': 'off', 'temp': none} | to_json -}}
  {%- else -%}
    {%- set data = sched.get('expected_data') or {} -%}
    {%- set mode = data.get('hvac_mode') or ('off' if (sched.get('expected_service') or '').endswith('turn_off') else 'heat') -%}
    {{- {'mode': mode, 'temp': data.get('temperature') if mode != 'off' else none} | to_json -}}
  {%- endif -%}
{%- endmacro -%}

{%- macro trv_off_schedule(trv) -%}
  {%- set expected = trv_expected(trv) | from_json -%}
  {%- set s = states(trv) -%}
  {{- s in ['heat', 'off'] and (s != expected.mode
        or (s == 'heat' and expected.temp is not none
            and (state_attr(trv, 'temperature') | float(0) - expected.temp | float(0)) | abs > 0.25)) -}}
{%- endmacro -%}
```

The override automation triggers on a change of the valve's mode or target temperature (room temperature readings are ignored) and waits 20 s to let the valve settle. If the valve is now off schedule → `chronotask.hold(reason: override)` plus `timer.start` with the duration from `input_number.override_trv_<room>`; if it was put back on schedule by hand → the override is over, call the script. No "who did it" flag is needed: any change that takes the valve off schedule — app, voice assistant, the physical knob — is an override. This works because ChronoTask updates the expected state **before** calling its service.

**All the other scenarios call the same script:**

| Scenario | Trigger | Effect |
|---|---|---|
| Override ends | `timer.finished` of `timer.override_trv_*` | back to schedule |
| Windows | `binary_sensor.windows_<room>` (template with `delay_on: 40s`; several windows per room in OR, e.g. an open-plan living room + kitchen) | open: hold `window` and off; closed: back to schedule (an override in progress is cancelled) |
| Heating season | `input_boolean.heating` | `enable_tag` / `disable_tag heating`, then the script on every valve |
| Away | `input_boolean.away_mode` | leaving: hold `away` and off; back home: back to schedule |
| Home Assistant start | `homeassistant` start + 2 min | the script on every valve without an override in progress (a "smart" `resync`) |

</details>

#### 🌙 Overnight and multi-day rules
No extra setting is needed for a slot that crosses midnight: if the end time is earlier than the start time (e.g. Monday 22:00 → 06:00) and *End day* is left on “Same as start”, the end action runs the **next day**. For slots longer than that (e.g. Monday 09:00 → Thursday 09:00) choose the *End day* explicitly.

---
### 🛠️ Manual Installation

If you prefer not to use HACS, you can install the integration manually:

1. Download the latest release from this repository
2. Extract the archive
3. Copy the folder custom_components/chronotask into:
```
<config>/custom_components/chronotask
```
4. Restart Home Assistant  
5. Go to Settings → Devices & Services → Add Integration  
6. Search for ChronoTask

The cards are served directly from the integration folder and registered automatically, both with storage-mode and YAML-mode dashboards: nothing is copied into `<config>/www`.

---
### ℹ️ Notes
- After an update, restart Home Assistant and refresh the browser once
- On mobile apps, if you notice UI issues, try fully closing and reopening the app
- The integration is actively evolving; some parts may change over time

---

## 🔮 Next steps

ChronoTask is a work in progress, actively developed based on real-world usage and community feedback.

### Coming soon

- 📅 Rule validity period — valid_from / valid_until to define seasonal or temporary rules (e.g. summer mode, school schedule)

### On the roadmap

- ⏸ Hold in the card — a badge on held entities with reason and remaining time, a "resume" button, and a "now" line per entity (scheduled on/off, next change)
- 🚀 `chronotask.boost` — run a rule's start action for N minutes and then resume, without waiting for the slot (like the "boost" button of thermostats)
- ⚡ Execution conditions — optionally run a rule only if a specific HA entity is in a given state (rules without a condition keep running as usual)
- 🔔 Trigger notifications — optional, per rule and off by default; an HA event is fired on every execution so automations can hook in without any notification
- 🔁 Non-weekly recurrence — support for "every N days" or "first Monday of the month"
- 📆 One-off exceptions — skip or force a rule on a specific date without modifying the base rule

### Longer term

- 📊 Daily / compact view — agenda-style card, useful on mobile dashboards
- 🔀 Drag & drop rescheduling — move a block directly from the planner card
- ✋ Optional built-in manual-override detection — a per-rule setting (e.g. `manual_hold_minutes`): when a targeted entity changes without a ChronoTask context, it is held automatically (for simple cases without windows or away logic)
- 🧩 More automation helpers — a native trigger/condition on an entity's scheduled state, and an optional per-planner `resync_on_start` with a configurable delay
- 🔄 Optional retry of `resume` when the entity becomes available again, instead of just a warning
- 🗂 Seasons / profiles — mutually exclusive groups of tags (e.g. "winter" and "winter holidays") switched with a single service

---

## 🤝 Contributing

ChronoTask was born from a real need and grows through collaboration.

- Report bugs and issues via **GitHub Issues**
- Propose ideas and improvements
- Open a **Pull Request** if you want to contribute
- Run the tests (no Home Assistant needed, only `voluptuous`): `for t in tests/test_*.py; do python3 $t; done`

ChronoTask does not aim to replace anything.  
It simply aims to make **weekly scheduling in Home Assistant readable, manageable and fully local**.
