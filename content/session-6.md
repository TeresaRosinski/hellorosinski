## AI & Prototyping
**Two groups, one growing garden, built with AI in 30 minutes.**
*Session 6 · Live virtual workshop · December 2024 · 60 min · 6 participants · Creative technology team · Mentimeter, Microsoft Teams, Claude*

**The situation**
Session 5 got us building with AI. This session kept the practice going with a small interactive animation, the kind of prototype we make to enhance ads, and introduced five prompting strategies along the way. The goal on the slide: *Have fun while Prototyping with AI.*

**Who was in the room**
The creative technology team: six creative technologists (front-end developers), live on Teams.

**Learning objectives**
By the end of the session, learners can:
- Rank five prompting strategies by how much they rely on each.
- Build an interactive animation prototype with AI in a small group.
- Describe an animation to AI in their own words.

**Design choices**
- **Teach prompting through a poll.** A set of slides on prompting strategies might have lost people. Instead, I asked: *What's Your Go-To AI Prompt Strategy?* Each of five strategies came with an example, such as *Role Setting: "Act as an expert in [field]…"* and *Knowledge Check: "What do you know about [topic] before we start?"* Ranking them, people became familiar with each strategy without a lecture.
  [image: prompting strategy ranking]
- **Let the group pick the prototype.** I offered three small animations to build: *Catch The Deal*, *Growing Garden*, and *Power Tool Action*. The group voted, and *Growing Garden* won with 3 of 6 votes: a seed grows into a flower when you click to plant it.
- **Keep the build low-pressure.** Two groups of three had 30 minutes to code. The slide said: *"The goal is to have fun and focus on the process over the results."*
- **Build on one version together.** Both groups built a flower that grew. One group, using Claude, got a better animation, so we kept improving theirs as a whole team. Everyone could suggest ideas and hear how others described movement to the AI. I kept reflection questions *"in your back pocket,"* in case the conversation needed them.

**Results**
- **It led to opening the series to the whole creative team.** Building the garden, we wrote little to no code ourselves. These prototypes are meant to enhance our ads, and others on the creative team know our clients well. If code isn't the barrier, they could rapid-prototype ideas for clients too. So I opened the series to the whole creative team.
- My director and teammates asked for the prototype we finished together to be added to our team's prototyping page. I don't know whether it was.
- One person asked the AI to make the flower's stalk move up *"like a snake."* I loved it as a creative way to describe movement.
- In the poll, the team ranked *Knowledge Check* first and *Role Setting* second.

**Learning foundations**
- **ADKAR:** strongest at *Ability* (building a prototype with AI in the session), with a first introduction to prompting strategies toward *Knowledge*.
- **Self-determination theory:** *autonomy* (the group voted on what to build) and *relatedness* (groups of three, then improving one prototype together).
- **Adult learning principles (Knowles):** learners chose the prototype, and ranked prompting strategies against their own habits.

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. The last four slides were backup questions we didn't use. https://www.mentimeter.com/app/presentation/alfketivq5ojdcgxfve8csx2kjefd4gb/view

**What I'd do next**
- **Go deeper on one strategy:** spend three minutes on one prompting technique, so everyone leaves with one clear takeaway.

<!--
Notes for review (not for publishing):
- Objectives built afterwards from what learners did.
- December 2024, 60 min, Teams, 6 people (CT team), 2 groups of 3 (Teresa confirmed).
- Ranking poll: Teresa's stated purpose (familiarity with strategies without "force-feeding"). Worded without "sneakily." Poll order from the deck: Knowledge Check 1, Role Setting 2, Format 3, Examples 4, Boundaries 5, Other 6.
- Both groups built flowers that grew; the Claude group's animation was better and became the shared one. Other group's tool: not stated, so the facts line lists Claude only.
- Closing iteration on one group's build happened at the end; not stated as pre-planned.
- Snake quote: Teresa said "close to their exact words"; only "like a snake" quoted.
- Director + teammates requested the prototype for the CT prototyping page; Teresa doesn't know if it was added. "Loved it" not used.
- Opening the series: Teresa's reasoning (little to no code; prototypes enhance ads; creative team knows clients; everyone could rapid-prototype). Gold intro: "After six sessions, I opened the series to the whole creative team."
- Slides 11–14: backup questions, not used (Teresa confirmed).
- Wheel-of-life icebreaker (6 pins) left out: an icebreaker, not a result.
- Screenshot: prompting strategy ranking (slide 6).
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-08 and added to `public/js/sessions.js` on the `content/session-6` branch.

```js
{
  number: 6,
  title: "AI & Prototyping",
  goal: "Two groups, one growing garden, built with AI in 30 minutes.",
  meta: {
    format: "Live virtual workshop",
    date: "December 2024",
    duration: "60 min",
    participants: 6,
    audience: "Creative technology team",
    tools: ["Mentimeter", "Microsoft Teams", "Claude"]
  },
  situation: "Session 5 got us building with AI. This session kept the practice going with a small interactive animation, the kind of prototype we make to enhance ads, and introduced five prompting strategies along the way. The goal on the slide: *Have fun while Prototyping with AI.*",
  audience: "The creative technology team: six creative technologists (front-end developers), live on Teams.",
  objectives: [
    "Rank five prompting strategies by how much they rely on each.",
    "Build an interactive animation prototype with AI in a small group.",
    "Describe an animation to AI in their own words."
  ],
  designChoices: [
    {
      label: "Teach prompting through a poll.",
      text: "A set of slides on prompting strategies might have lost people. Instead, I asked: *What's Your Go-To AI Prompt Strategy?* Each of five strategies came with an example, such as *Role Setting: \"Act as an expert in [field]…\"* and *Knowledge Check: \"What do you know about [topic] before we start?\"* Ranking them, people became familiar with each strategy without a lecture.",
      image: {
        src: "/images/session-6/prompt-strategy-ranking.jpg",
        alt: "Mentimeter ranking: What's Your Go-To AI Prompt Strategy? Results in order: 1. Knowledge Check, \"What do you know about [topic] before we start?\"; 2. Role Setting, \"Act as an expert in [field]\"; 3. Format Specification, \"Output this as [format type]\"; 4. Give Examples, \"Here's what I want: [example]\"; 5. Boundary Setting, \"Focus only on [specific aspect]\"; 6. Other.",
        caption: "Five strategies, each with an example, ranked by the team.",
        width: 640,
        height: 357
      }
    },
    {
      label: "Let the group pick the prototype.",
      text: "I offered three small animations to build: *Catch The Deal*, *Growing Garden*, and *Power Tool Action*. The group voted, and *Growing Garden* won with 3 of 6 votes: a seed grows into a flower when you click to plant it."
    },
    {
      label: "Keep the build low-pressure.",
      text: "Two groups of three had 30 minutes to code. The slide said: *\"The goal is to have fun and focus on the process over the results.\"*"
    },
    {
      label: "Build on one version together.",
      text: "Both groups built a flower that grew. One group, using Claude, got a better animation, so we kept improving theirs as a whole team. Everyone could suggest ideas and hear how others described movement to the AI. I kept reflection questions *\"in your back pocket,\"* in case the conversation needed them."
    }
  ],
  results: [
    {
      label: "It led to opening the series to the whole creative team.",
      text: "Building the garden, we wrote little to no code ourselves. These prototypes are meant to enhance our ads, and others on the creative team know our clients well. If code isn't the barrier, they could rapid-prototype ideas for clients too. So I opened the series to the whole creative team.",
      highlight: true
    },
    { text: "My director and teammates asked for the prototype we finished together to be added to our team's prototyping page. I don't know whether it was." },
    { text: "One person asked the AI to make the flower's stalk move up *\"like a snake.\"* I loved it as a creative way to describe movement." },
    { text: "In the poll, the team ranked *Knowledge Check* first and *Role Setting* second." }
  ],
  foundations: [
    { name: "ADKAR", text: "strongest at *Ability* (building a prototype with AI in the session), with a first introduction to prompting strategies toward *Knowledge*." },
    { name: "Self-determination theory", text: "*autonomy* (the group voted on what to build) and *relatedness* (groups of three, then improving one prototype together)." },
    { name: "Adult learning principles (Knowles)", text: "learners chose the prototype, and ranked prompting strategies against their own habits." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/alfketivq5ojdcgxfve8csx2kjefd4gb/view",
    embed: "https://www.mentimeter.com/app/presentation/alfketivq5ojdcgxfve8csx2kjefd4gb/embed",
    note: "The full session flow, with the live answers. The last four slides were backup questions we didn't use."
  },
  nextSteps: [
    { label: "Go deeper on one strategy:", text: "spend three minutes on one prompting technique, so everyone leaves with one clear takeaway." }
  ]
}
```
