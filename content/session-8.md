## How Much Detail?
**Two teams tested detailed prompts, and found the right amount depends on the tool and the project.**
*Session 8 · Live virtual workshop · July 2025 · 60 min · 5 participants · Creative team · Mentimeter, Microsoft Teams, ChatGPT*

**The situation**
This was the second session of the animation series that began in Session 7, where the creative team learned a prompt framework. This one focused on a single skill: adding details and descriptions to a prompt. The task: a click-to-jump animation, where clicking makes a character jump to collect coins.

**Who was in the room**
Five people from the creative team, live on Teams, working in two teams. To warm up, they named favorite games, from Zelda to chess to *Wheel of Fortune*.

**Learning objectives**
By the end of the session, learners can:
- Prompt an animation prototype with AI, using detailed descriptions.
- Test, in real time, how the amount of detail in a prompt changes what the AI does.

**Design choices**
- **Start from games people love.** Before any prompting, I asked what makes a digital game feel rewarding. Answers like *"The sounds after specific actions and the vivid colors"* gave us words to describe animations with.
  [image: rewarding-games answers]
- **Show examples first.** I made three example jump animations, choosing ideas that would be fun and doable in the time we had. The group ranked them and discussed why.
- **Build a tool that asks for details.** Since the skill was adding detail, I made a custom GPT, the *Jump-to-Collect Coach*. It asked people questions to draw out the details, then built the animation from their answers.
- **Take the pressure off finishing.** The slides said: *"Goal = Learn + Experiment + Fun"* and *"The Goal IS NOT to Finish the Prototype."*

**Results**
- **We found the right amount of detail moves.** With detailed prompts, the AI did a lot of work before checking in with us, and we lost time. When I asked what was a struggle, the group named this, and we agreed: there's a line between enough detail and too much, and it moves depending on the tool and the project.
- **The prototypes didn't get far.** One team had a semi-working prototype. The other had some cool images, but not much animation.
- **The custom GPT hit a limit.** One team lost access to it mid-build when their chat ran out of context, meaning the conversation got too long for the AI to keep going.

**Learning foundations**
- **Adult learning principles (Knowles):** the session started from people's own experience of games.
- **Psychological safety (Edmondson):** the slides said the goal wasn't to finish, and the discussion asked what was a struggle. The group named what didn't work, and that became the session's main lesson.

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. The slides after the discussion were backups we didn't use. https://www.mentimeter.com/app/presentation/al6vkhdk93yo3f7cwt8pnbheubzc668j/view
- **Jump-to-Collect Coach (custom GPT):** the tool I made for the session. It needs a ChatGPT account. https://chatgpt.com/g/g-6881015be5c8819194e21a12caf35279-jump-to-collect-coach

**What I'd do next**
- **Test prompt lengths live:** write three prompts for the same animation, with more and less description, and run them together for a few minutes, so the group sees and discusses the results in real time.
- **Swap the custom GPT for a form:** a version of the Prototype Builder with inputs for details, so people can use the AI tool of their choice and use less of the chat's context.

<!--
Notes for review (not for publishing):
- Deck title: "AI & Animation Prototyping, Session #2: Example Driven Prompting." Page title "How Much Detail?" chosen by Teresa (reviewer: "example-driven" reads as few-shot prompting).
- July 2025, 60 min, Teams, 5 people, 2 teams, same mixed creative team (Teresa).
- Objectives built afterwards. Objective 2 reworded by Teresa: they didn't know going in that the detail was too much; they saw the effect live.
- Warm-up: 5 people, 12 game names; rewarding question: 4 people, 6 answers (anonymous).
- Examples made by Teresa. Ranking (4 people): Mario & Car 1, Penguin 2, Rainbow Dog 3. Mario (Nintendo) in the public deck: Teresa OK'd.
- Custom GPT: asked questions, then built the animation itself (Teresa). Deck slide planned feeding the Prototype Builder; not how it ran, so not stated. One team lost access (context). Link OK'd.
- Lesson stated by the group in the discussion.
- Backup slides not used (Teresa).
- Screenshot: rewarding-games answers (slide 3).
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-08 and added to `public/js/sessions.js` on the `content/session-8` branch.

```js
{
  number: 8,
  title: "How Much Detail?",
  goal: "Two teams tested detailed prompts, and found the right amount depends on the tool and the project.",
  meta: {
    format: "Live virtual workshop",
    date: "July 2025",
    duration: "60 min",
    participants: 5,
    audience: "Creative team",
    tools: ["Mentimeter", "Microsoft Teams", "ChatGPT"]
  },
  situation: "This was the second session of the animation series that began in Session 7, where the creative team learned a prompt framework. This one focused on a single skill: adding details and descriptions to a prompt. The task: a click-to-jump animation, where clicking makes a character jump to collect coins.",
  audience: "Five people from the creative team, live on Teams, working in two teams. To warm up, they named favorite games, from Zelda to chess to *Wheel of Fortune*.",
  objectives: [
    "Prompt an animation prototype with AI, using detailed descriptions.",
    "Test, in real time, how the amount of detail in a prompt changes what the AI does."
  ],
  designChoices: [
    {
      label: "Start from games people love.",
      text: "Before any prompting, I asked what makes a digital game feel rewarding. Answers like *\"The sounds after specific actions and the vivid colors\"* gave us words to describe animations with.",
      image: {
        src: "/images/session-8/rewarding-games.jpg",
        alt: "Mentimeter answers to: When playing a digital game, what makes the experience feel rewarding and enticing? Answers: animation; money in the bank; sounds; Unlocking new areas, finding new items, sounds associated with that; The sounds after specific actions and the vivid colors; Unpredictability of what comes next, discovering new things.",
        caption: "What makes a digital game rewarding, in the team's words.",
        width: 640,
        height: 357
      }
    },
    {
      label: "Show examples first.",
      text: "I made three example jump animations, choosing ideas that would be fun and doable in the time we had. The group ranked them and discussed why."
    },
    {
      label: "Build a tool that asks for details.",
      text: "Since the skill was adding detail, I made a custom GPT, the *Jump-to-Collect Coach*. It asked people questions to draw out the details, then built the animation from their answers."
    },
    {
      label: "Take the pressure off finishing.",
      text: "The slides said: *\"Goal = Learn + Experiment + Fun\"* and *\"The Goal IS NOT to Finish the Prototype.\"*"
    }
  ],
  results: [
    {
      label: "We found the right amount of detail moves.",
      text: "With detailed prompts, the AI did a lot of work before checking in with us, and we lost time. When I asked what was a struggle, the group named this, and we agreed: there's a line between enough detail and too much, and it moves depending on the tool and the project.",
      highlight: true
    },
    { label: "The prototypes didn't get far.", text: "One team had a semi-working prototype. The other had some cool images, but not much animation." },
    { label: "The custom GPT hit a limit.", text: "One team lost access to it mid-build when their chat ran out of context, meaning the conversation got too long for the AI to keep going." }
  ],
  foundations: [
    { name: "Adult learning principles (Knowles)", text: "the session started from people's own experience of games." },
    { name: "Psychological safety (Edmondson)", text: "the slides said the goal wasn't to finish, and the discussion asked what was a struggle. The group named what didn't work, and that became the session's main lesson." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/al6vkhdk93yo3f7cwt8pnbheubzc668j/view",
    embed: "https://www.mentimeter.com/app/presentation/al6vkhdk93yo3f7cwt8pnbheubzc668j/embed",
    note: "The full session flow, with the live answers. The slides after the discussion were backups we didn't use."
  },
  tool: {
    title: "Jump-to-Collect Coach",
    description: "A custom GPT I made for the session. It asks questions to draw out the details, then builds the animation. It needs a ChatGPT account.",
    objective: "Prompt an animation prototype with AI, using detailed descriptions.",
    builtWith: ["ChatGPT (custom GPT)"],
    credit: "Designed and built by Teresa.",
    url: "https://chatgpt.com/g/g-6881015be5c8819194e21a12caf35279-jump-to-collect-coach"
  },
  nextSteps: [
    { label: "Test prompt lengths live:", text: "write three prompts for the same animation, with more and less description, and run them together for a few minutes, so the group sees and discusses the results in real time." },
    { label: "Swap the custom GPT for a form:", text: "a version of the Prototype Builder with inputs for details, so people can use the AI tool of their choice and use less of the chat's context." }
  ]
}
```
