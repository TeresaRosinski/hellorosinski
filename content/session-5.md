## AI in Action: Collaborative Development Workshop
**Three pairs, three AI tools, three different games.**
*Session 5 · Live virtual workshop · October 2024 · 60 min · 6 participants · Creative technology team · Mentimeter, Microsoft Teams, Claude, ChatGPT, a local LLM*

**The situation**
After a few sessions building awareness, we needed to start practicing AI in our own workflows. I checked with my director, who agreed it was time. This was our first session prototyping with AI: a low-stakes, fun way to practice together and get curious about prompting well.

**Who was in the room**
The full creative technology team: six creative technologists (front-end developers), live on Teams. People already used Claude, ChatGPT, and Llama, an AI model that can run on your own computer. Of the five who answered a poll, three had tried pair programming before.

**Learning objectives**
By the end of the session, learners can:
- Build a small web project with a partner and an AI coding tool.
- Explain how they prompted the AI, and what that led to.
- Compare their prompting with other pairs' approaches.

**Design choices**
- **Give everyone a why.** Before the challenge, I asked: *Why are we taking our precious time to do a collaborative AI challenge?* The answer, on the next slide: *"True learning happens when students teach one another, combining their strengths to fill in each other's gaps."* (author unknown). I wanted everyone to have a reason to be there, including anyone who doubted it was worth the time.
- **Pick the game from everyone's job interview.** My director and I brainstormed the challenge together: a memory card game. Everyone on the team had built one for their job interview, so they could compare building it on their own with building it with AI.
- **Pair program, with a twist.** In three pairs, one person drove: shared the screen, typed, and ran the code. The other navigated: said what to type. We needed to be clear about who was typing and in charge of the AI. But the session was about learning from each other, so the driver shared ideas too, and the navigator took them on board.
  [image: pair programming poll]
- **Any tool, plus starter prompts.** Each pair used the AI tool of their choice. Three starter prompts built on each other:
  1. *"Can you create a version of the memory card game using javascript, html, and css?"*
  2. *"I want this game to be super engaging and fun – do you have suggestions for how to up-level this code?"*
  3. *"Can you re-write all the code to include the great suggestions you just gave me?"*
- **Let the prompting conversation run.** After the demos, each pair explained how they prompted. That let us see how differently people prompt AI. The conversation filled the rest of the hour, so I set aside the discussion questions I'd prepared. They were there for structure, and this conversation didn't need it.

**Results**
- **Three tools, three different games.** One pair finished a fully working game. The pair using a local model, with little prompting, had a very basic setup. Side by side, the games showed how differently the same challenge could turn out, and got us comparing how we each prompted.
- **The first of our building sessions.** This was our first session prototyping with AI. Every session after it had us building with AI.

**Learning foundations**
- **ADKAR:** strongest at *Desire*: the *"Why?"* question addressed what each person would get from the session: learning from each other. The challenge was the team's first practice toward *Ability*.
- **Self-determination theory:** *autonomy* (any AI tool, and a game as *"creative and unique as you would like"*) and *relatedness* (working in pairs, then learning from each other's process).
- **Adult learning principles (Knowles):** the challenge drew on experience everyone shared, building a memory game for their job interview.

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. https://www.mentimeter.com/app/presentation/aldqqrgc4cwq7fepiruk97q2rmn7bemz/view

<!--
Notes for review (not for publishing):
- Objectives built afterwards from what learners did. Teresa: "each group produced a project" and "explained their process afterwards."
- Date: October 2024 (Teresa corrected from December). 6 participants, full CT team, 3 groups, 60 min on Teams.
- Director: Teresa checked with him before shifting the series to building; he agreed (earlier he wanted familiarity; now saw the benefit of practice). He helped brainstorm the memory game.
- All six had built a memory game for their job interview (Teresa confirmed). Whether it came up in the session: she doesn't remember, so it's a design reason, not a result.
- Pair-programming twist: deliberate; clarity on who types and controls the AI, without the driver losing a voice.
- Results: one pair had a fully working game (ChatGPT or Claude; Teresa isn't sure which, so no tool named). The local-LLM pair, with minimal prompting, had a very basic setup. Wording avoids claiming tool or prompting alone caused the difference.
- "The first of our building sessions": the shift to building was decided with the director before the session; the session was its first step.
- "Every session after it had us building with AI": Teresa's account of the series.
- Discussion: the prompting conversation took the rest of the hour; prepared questions (slides 15–18) went unused. Winner vote (slide 19) has no responses.
- No screenshots of the games survive.
- No "What I'd do next": Teresa felt the session did its job; no change invented.
- Screenshot: pair programming poll (slide 6).
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-08 and added to `public/js/sessions.js` on the `content/session-5` branch.

```js
{
  number: 5,
  title: "AI in Action: Collaborative Development Workshop",
  goal: "Three pairs, three AI tools, three different games.",
  meta: {
    format: "Live virtual workshop",
    date: "October 2024",
    duration: "60 min",
    participants: 6,
    audience: "Creative technology team",
    tools: ["Mentimeter", "Microsoft Teams", "Claude", "ChatGPT", "a local LLM"]
  },
  situation: "After a few sessions building awareness, we needed to start practicing AI in our own workflows. I checked with my director, who agreed it was time. This was our first session prototyping with AI: a low-stakes, fun way to practice together and get curious about prompting well.",
  audience: "The full creative technology team: six creative technologists (front-end developers), live on Teams. People already used Claude, ChatGPT, and Llama, an AI model that can run on your own computer. Of the five who answered a poll, three had tried pair programming before.",
  objectives: [
    "Build a small web project with a partner and an AI coding tool.",
    "Explain how they prompted the AI, and what that led to.",
    "Compare their prompting with other pairs' approaches."
  ],
  designChoices: [
    {
      label: "Give everyone a why.",
      text: "Before the challenge, I asked: *Why are we taking our precious time to do a collaborative AI challenge?* The answer, on the next slide: *\"True learning happens when students teach one another, combining their strengths to fill in each other's gaps.\"* (author unknown). I wanted everyone to have a reason to be there, including anyone who doubted it was worth the time."
    },
    {
      label: "Pick the game from everyone's job interview.",
      text: "My director and I brainstormed the challenge together: a memory card game. Everyone on the team had built one for their job interview, so they could compare building it on their own with building it with AI."
    },
    {
      label: "Pair program, with a twist.",
      text: "In three pairs, one person drove: shared the screen, typed, and ran the code. The other navigated: said what to type. We needed to be clear about who was typing and in charge of the AI. But the session was about learning from each other, so the driver shared ideas too, and the navigator took them on board.",
      image: {
        src: "/images/session-5/pair-programming-poll.jpg",
        alt: "Mentimeter poll: Have you ever tried pair-programming before? Yes 3, No 1, Sort of 1, Maybe 0.",
        caption: "Three of the five who answered had tried pair programming.",
        width: 640,
        height: 360
      }
    },
    {
      label: "Any tool, plus starter prompts.",
      text: "Each pair used the AI tool of their choice. Three starter prompts built on each other:",
      steps: [
        { text: "*\"Can you create a version of the memory card game using javascript, html, and css?\"*" },
        { text: "*\"I want this game to be super engaging and fun – do you have suggestions for how to up-level this code?\"*" },
        { text: "*\"Can you re-write all the code to include the great suggestions you just gave me?\"*" }
      ]
    },
    {
      label: "Let the prompting conversation run.",
      text: "After the demos, each pair explained how they prompted. That let us see how differently people prompt AI. The conversation filled the rest of the hour, so I set aside the discussion questions I'd prepared. They were there for structure, and this conversation didn't need it."
    }
  ],
  results: [
    {
      label: "Three tools, three different games.",
      text: "One pair finished a fully working game. The pair using a local model, with little prompting, had a very basic setup. Side by side, the games showed how differently the same challenge could turn out, and got us comparing how we each prompted.",
      highlight: true
    },
    { label: "The first of our building sessions.", text: "This was our first session prototyping with AI. Every session after it had us building with AI." }
  ],
  foundations: [
    { name: "ADKAR", text: "strongest at *Desire*: the *\"Why?\"* question addressed what each person would get from the session: learning from each other. The challenge was the team's first practice toward *Ability*." },
    { name: "Self-determination theory", text: "*autonomy* (any AI tool, and a game as *\"creative and unique as you would like\"*) and *relatedness* (working in pairs, then learning from each other's process)." },
    { name: "Adult learning principles (Knowles)", text: "the challenge drew on experience everyone shared, building a memory game for their job interview." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/aldqqrgc4cwq7fepiruk97q2rmn7bemz/view",
    embed: "https://www.mentimeter.com/app/presentation/aldqqrgc4cwq7fepiruk97q2rmn7bemz/embed",
    note: "The full session flow, with the live answers."
  }
}
```
