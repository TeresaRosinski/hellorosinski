## AI Animation Prototyping Series
**Four teams, four animated prototypes, built with AI.**
*Session 7 · Live virtual workshop · May 2025 · 60 min · 10 participants · Creative team · Mentimeter, Microsoft Teams, ChatGPT, Claude, CodePen*

**The situation**
Session 6 showed that, with AI, building a prototype took little to no code. So I opened the series to the whole creative team. My director and I set the aims: help everyone build AI skills, get the team to where anyone can rapid-prototype, and have fun.

**Who was in the room**
Ten people, live on Teams: creative technologists, art directors, digital producers, and a creative director. Asked how they felt about AI, the top answer was *Here for the chaos*. No one picked *Send help*.

**Learning objectives**
By the end of the session, learners can:
- Brief an AI with the four-part Creative Director Framework.
- Build an animation prototype with AI in a team that mixes roles.

**Design choices**
- **Ask what people want to build.** Before the series, a survey asked the creative team whether they'd like to join a four-part series on prototyping with AI, and which animations they wanted to build. About 30 people said they'd like to join.
- **Show why clear instructions matter.** We watched the first three minutes of a video in which a dad follows his kids' sandwich instructions exactly as written, with messy results. Then I asked: *Does AI ever feel like this for you? What strategies or techniques help you avoid this?*
- **Give everyone a reusable prompt pattern.** I researched prompting frameworks with ChatGPT and taught one it suggested, the Creative Director Framework. My slide said, *"Because communicating can be hard, and re-usable patterns can help."* A prompt has four parts. The key: keep the first prompt simple, get a basic version working, then iterate with clear feedback.
  1. **Role** for the AI, like *"an innovative and creative front-end web developer"*
  2. **Task** to complete, like *"a dog icon spins and sparkles when hovered"*
  3. **Tone** of the animation, like *"playful and over-the-top"*
  4. **Tools** to build it with, like HTML, CSS, JavaScript, and GSAP (an animation library)
  [image: the example prompt slide]
- **Build a tool to write the prompt.** For the session, I built the Prototype Builder. People filled in each part of the framework, with ideas to choose from, and it wrote the full prompt to copy. It linked to AI tools to paste the prompt into, and to CodePen to run the code, because AI tools weren't yet reliable at running code themselves.
- **Mix the teams.** In each team, a driver shared their screen and typed, and a navigator helped steer. Almost every team paired a creative technologist with someone from a non-technical role. I asked who had a paid Claude or ChatGPT plan to drive; the other teams used free plans.

**Results**
- **Every team finished a prototype.** Four teams, four animated prototypes, in a 30-minute build. Some teams added audio. I hosted all four on our team's prototyping page.
- **I changed how I invite people.** About 30 people said they'd like to join; 10 came. I realized later that with how busy work gets, people won't commit ahead of time to a recurring series. By Session 9, I'd switched to lunch-and-learns open to the whole creative team.

**Learning foundations**
- **Cognitive load theory:** the framework gave every prompt a template, and the Prototype Builder offered partly completed answers to start from.
- **Adult learning principles (Knowles):** the survey asked which animations people wanted to build, and the prototypes were the kind of ad animations we make for clients.
- **Self-determination theory:** *relatedness* (teams that mixed creative technologists with non-technical creatives).

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. https://www.mentimeter.com/app/presentation/alh31cx9nnhzc7ku349qio2gog6wjhc2/view
- **Prototype Builder:** a rebuild of the tool I made for the session. /tools/prototype-builder/
- **Shared in the session:** *Exact Instructions Challenge - THIS is why my kids hate me.* (Josh Darnit). We watched the first 3 minutes, to show how much well-crafted instructions matter. https://www.youtube.com/watch?v=cDA3_5982h8

<!--
Notes for review (not for publishing):
- Objectives built afterwards from what learners did. Iteration objective dropped: Teresa thinks teams iterated but isn't sure.
- May 2025, 60 min, Teams, 10 people; up to 8 answered polls. Roles confirmed (digital producers).
- Feeling poll (8 pins): Here for the chaos 3 (top), Send help 0.
- Survey: asked whether to join and which animations they'd want to build; ~30 said yes; 10 came. Aims set with her director.
- Framework: suggested by ChatGPT when Teresa researched prompting frameworks (Teresa corrected "created").
- Prototype Builder: Teresa built it for the session; original gone; rebuilt for the portfolio.
- Paid plan: 1 yes, 3 no; the other teams used free plans.
- 30-minute build: Teresa ("they had 30 minutes").
- Lunch-and-learns: Teresa's realization, later (Agent Building session). Session 9's 27 not cited here to avoid implying cause.
- Tie vote (Hover-to-Collect 3, Tap-to-Jump 3) left out: unclear how it was settled.
- Screenshot: example prompt slide (slide 10).
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-08 and added to `public/js/sessions.js` on the `content/session-7` branch.

```js
{
  number: 7,
  title: "AI Animation Prototyping Series",
  goal: "Four teams, four animated prototypes, built with AI.",
  meta: {
    format: "Live virtual workshop",
    date: "May 2025",
    duration: "60 min",
    participants: 10,
    audience: "Creative team",
    tools: ["Mentimeter", "Microsoft Teams", "ChatGPT", "Claude", "CodePen"]
  },
  situation: "Session 6 showed that, with AI, building a prototype took little to no code. So I opened the series to the whole creative team. My director and I set the aims: help everyone build AI skills, get the team to where anyone can rapid-prototype, and have fun.",
  audience: "Ten people, live on Teams: creative technologists, art directors, digital producers, and a creative director. Asked how they felt about AI, the top answer was *Here for the chaos*. No one picked *Send help*.",
  objectives: [
    "Brief an AI with the four-part Creative Director Framework.",
    "Build an animation prototype with AI in a team that mixes roles."
  ],
  designChoices: [
    {
      label: "Ask what people want to build.",
      text: "Before the series, a survey asked the creative team whether they'd like to join a four-part series on prototyping with AI, and which animations they wanted to build. About 30 people said they'd like to join."
    },
    {
      label: "Show why clear instructions matter.",
      text: "We watched the first three minutes of a video in which a dad follows his kids' sandwich instructions exactly as written, with messy results. Then I asked: *Does AI ever feel like this for you? What strategies or techniques help you avoid this?*"
    },
    {
      label: "Give everyone a reusable prompt pattern.",
      text: "I researched prompting frameworks with ChatGPT and taught one it suggested, the Creative Director Framework. My slide said, *\"Because communicating can be hard, and re-usable patterns can help.\"* A prompt has four parts. The key: keep the first prompt simple, get a basic version working, then iterate with clear feedback.",
      steps: [
        { text: "**Role** for the AI, like *\"an innovative and creative front-end web developer\"*" },
        { text: "**Task** to complete, like *\"a dog icon spins and sparkles when hovered\"*" },
        { text: "**Tone** of the animation, like *\"playful and over-the-top\"*" },
        { text: "**Tools** to build it with, like HTML, CSS, JavaScript, and GSAP (an animation library)" }
      ],
      image: {
        src: "/images/session-7/prompt-example.jpg",
        alt: "Mentimeter slide titled Example: 1. Role: You are an innovative and creative front-end web developer who excels in JavaScript, GSAP, HTML, and CSS. You specialize in transforming animation ideas into smooth, engaging web interactions. 2. Task: Create an animation where a dog icon spins and sparkles when hovered. 3. Tone: The tone should be playful and over-the-top. 4. Tools: Use HTML, CSS, JavaScript and Greensock Animation Library.",
        caption: "The example prompt, with all four parts.",
        width: 640,
        height: 357
      }
    },
    {
      label: "Build a tool to write the prompt.",
      text: "For the session, I built the Prototype Builder. People filled in each part of the framework, with ideas to choose from, and it wrote the full prompt to copy. It linked to AI tools to paste the prompt into, and to CodePen to run the code, because AI tools weren't yet reliable at running code themselves."
    },
    {
      label: "Mix the teams.",
      text: "In each team, a driver shared their screen and typed, and a navigator helped steer. Almost every team paired a creative technologist with someone from a non-technical role. I asked who had a paid Claude or ChatGPT plan to drive; the other teams used free plans."
    }
  ],
  results: [
    {
      label: "Every team finished a prototype.",
      text: "Four teams, four animated prototypes, in a 30-minute build. Some teams added audio. I hosted all four on our team's prototyping page.",
      highlight: true
    },
    {
      label: "I changed how I invite people.",
      text: "About 30 people said they'd like to join; 10 came. I realized later that with how busy work gets, people won't commit ahead of time to a recurring series. By Session 9, I'd switched to lunch-and-learns open to the whole creative team."
    }
  ],
  foundations: [
    { name: "Cognitive load theory", text: "the framework gave every prompt a template, and the Prototype Builder offered partly completed answers to start from." },
    { name: "Adult learning principles (Knowles)", text: "the survey asked which animations people wanted to build, and the prototypes were the kind of ad animations we make for clients." },
    { name: "Self-determination theory", text: "*relatedness* (teams that mixed creative technologists with non-technical creatives)." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/alh31cx9nnhzc7ku349qio2gog6wjhc2/view",
    embed: "https://www.mentimeter.com/app/presentation/alh31cx9nnhzc7ku349qio2gog6wjhc2/embed",
    note: "The full session flow, with the live answers."
  },
  tool: {
    title: "Prototype Builder",
    description: "A rebuild of the tool I made for the session: fill in the four parts, copy the prompt, and run the code in CodePen.",
    objective: "Brief an AI with the Creative Director Framework.",
    builtWith: ["HTML", "CSS", "JavaScript", "Claude"],
    credit: "Designed by Teresa; built with AI coding assistance.",
    url: "/tools/prototype-builder/"
  },
  materials: [
    { type: "Video", title: "Exact Instructions Challenge - THIS is why my kids hate me.", source: "Josh Darnit", url: "https://www.youtube.com/watch?v=cDA3_5982h8", note: "We watched the first 3 minutes, to show how much well-crafted instructions matter." }
  ]
}
```
