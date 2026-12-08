## AI + Prompting
**From everyday GPT use to a list of our own AI use cases.**
*Session 4 · Live virtual workshop · May 2024 · 60 min · 7 participants · Creative technology team · Mentimeter, Microsoft Teams, ChatGPT, Excel*

**The situation**
Session 3 looked at how others used AI. This one turned to our own work: how we already used AI, what we'd learned about prompting, and which of our daily tasks AI might help with. This time the whole team joined, including teammates in India.

**Who was in the room**
The full creative technology team, seven people including my director, live on Teams.

**Learning objectives**
By the end of the session, learners can:
- Share a prompting technique with colleagues.
- List the team's day-to-day tasks as possible AI use cases.
- Check AI output against the original for logic and meaning.

**Design choices**
- **Warm up from easy to harder.** Three questions, each a step harder: *What's your GPT of Choice?*, then *How are you currently integrating GPT models into your workflow + life?*, then *Are there any strategies or techniques you like to use when prompting a GPT?* The last one asked people to pass on what they knew, so we could learn from each other.
  [image: prompting techniques]
- **Make the brainstorm a low-stakes competition.** In three random groups, people listed the tasks creative technologists do day to day. The group with the most ideas won, and *"They don't need to be good."* It's easier to be creative when the stakes are low and it's fun. I mixed the groups and used a spinner to pick note-takers, to help different people connect.
- **Show what "specific" looks like.** Examples went from vague (*"Complete Custom Requirements"*) to specific (*"Use javascript to dynamically show and hide images based on specific conditions"*). AI works best with specific instructions, so I wanted us to start practicing.
- **Demo AI on our own list, live.** The brainstorm had a second purpose: a list of possible AI use cases from our own work, to try later. To combine the three groups' lists, I gave ChatGPT this prompt in front of everyone: *"Several groups of developers have brainstormed the tasks they perform at work. Your task is to consolidate their ideas into a cohesive, themed bullet point list. Please organize the tasks into categories, creating subheadings for each theme. Place the corresponding bullet points under the appropriate themes without altering the original text. Highlight any repetitive tasks."* Then we checked the result together: was it combined logically, and did it keep everyone's intent and meaning?

**Results**
- **My director asked me for the prompt from the live demo. He told me it was so he could do more things like it.**
- The three groups listed at least 20 tasks the team does regularly. My director told me he kept the list. As far as I know, it wasn't used much after that.
- All 7 people answered the word cloud, with 17 uses, from *code refactoring* and *prototyping* to *food suggestions* and *research* (both named twice).
- Prompting techniques people shared, as typed: *"Specifying the role I want the gpt to act as,"* *"Try giving as much information as possible,"* and *"Ask it 'Are you sure?' before even reading it's response."*

**Learning foundations**
- **Adult learning principles (Knowles):** the session started from how people already used AI, and the brainstorm used their own daily tasks.
- **Psychological safety (Edmondson):** the competition rewarded quantity, and ideas *"don't need to be good,"* to lower the risk of being wrong.
- **Self-determination theory:** *relatedness* (mixed groups, and a warm-up built for passing on what each person knew).

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. https://www.mentimeter.com/app/presentation/al4eehv14jjqoamgzrvfmnpyf1za4vzr/view

**What I'd do next**
- **Keep the list in sight:** pin it in our Teams channel, and work through it, adding an example of how AI could help with each task.
- **Bring it back:** in a future session, have people team up to try AI on one of the use cases together.

<!--
Notes for review (not for publishing):
- Objectives built afterwards from what learners did; Teresa approved them. Objective 3 is backed by the group check of ChatGPT's combined list.
- 7 people = full CT team including the director; India teammates joined.
- "At least 20 tasks", 3 groups: Teresa's account. No Excel file or combined list survives.
- Director asked for the prompt and told Teresa in a meeting it was so he could do more things like it; he told her he kept the list. "Loved" paraphrased out.
- "I don't think the list was used much" kept honest as "As far as I know, it wasn't used much."
- Demo tool: ChatGPT (Teresa confirmed). Excel: the deck says "Open The Excel File."
- Public deck shows "Publicis Sandbox GPT" on the ranking slide; Teresa OK'd the link.
- Slide 10 (prompts people use) has no recorded answers.
- Kept on purpose: title "AI + Prompting" though only Teresa prompted live; "What I'd do next" has people try AI themselves.
- Low-stakes competition, random groups, and vague-to-specific examples: all deliberate (Teresa confirmed).
- Screenshot: prompting techniques (slide 5) only; a design choice holds one image, and Teresa chose to skip the word cloud image (its answers are in the results and the deck).
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-07 and added to `public/js/sessions.js` on the `content/session-4` branch.

```js
{
  number: 4,
  title: "AI + Prompting",
  goal: "From everyday GPT use to a list of our own AI use cases.",
  meta: {
    format: "Live virtual workshop",
    date: "May 2024",
    duration: "60 min",
    participants: 7,
    audience: "Creative technology team",
    tools: ["Mentimeter", "Microsoft Teams", "ChatGPT", "Excel"]
  },
  situation: "Session 3 looked at how others used AI. This one turned to our own work: how we already used AI, what we'd learned about prompting, and which of our daily tasks AI might help with. This time the whole team joined, including teammates in India.",
  audience: "The full creative technology team, seven people including my director, live on Teams.",
  objectives: [
    "Share a prompting technique with colleagues.",
    "List the team's day-to-day tasks as possible AI use cases.",
    "Check AI output against the original for logic and meaning."
  ],
  designChoices: [
    {
      label: "Warm up from easy to harder.",
      text: "Three questions, each a step harder: *What's your GPT of Choice?*, then *How are you currently integrating GPT models into your workflow + life?*, then *Are there any strategies or techniques you like to use when prompting a GPT?* The last one asked people to pass on what they knew, so we could learn from each other.",
      image: {
        src: "/images/session-4/prompting-techniques.jpg",
        alt: "Mentimeter answers to: Are there any strategies or techniques you like to use when prompting a GPT? (EX: Anticipating Misinterpretation) Answers: I talk to these LLMs like it is a real person; try giving as much information as possible; ask it \"Are you sure?\" before even reading it's response; specifying the role I want the gpt to act as; tell it when it is wrong and give it what I think is the correct path or right idea.",
        caption: "Five prompting techniques the team passed on.",
        width: 640,
        height: 360
      }
    },
    {
      label: "Make the brainstorm a low-stakes competition.",
      text: "In three random groups, people listed the tasks creative technologists do day to day. The group with the most ideas won, and *\"They don't need to be good.\"* It's easier to be creative when the stakes are low and it's fun. I mixed the groups and used a spinner to pick note-takers, to help different people connect."
    },
    {
      label: "Show what \"specific\" looks like.",
      text: "Examples went from vague (*\"Complete Custom Requirements\"*) to specific (*\"Use javascript to dynamically show and hide images based on specific conditions\"*). AI works best with specific instructions, so I wanted us to start practicing."
    },
    {
      label: "Demo AI on our own list, live.",
      text: "The brainstorm had a second purpose: a list of possible AI use cases from our own work, to try later. To combine the three groups' lists, I gave ChatGPT this prompt in front of everyone: *\"Several groups of developers have brainstormed the tasks they perform at work. Your task is to consolidate their ideas into a cohesive, themed bullet point list. Please organize the tasks into categories, creating subheadings for each theme. Place the corresponding bullet points under the appropriate themes without altering the original text. Highlight any repetitive tasks.\"* Then we checked the result together: was it combined logically, and did it keep everyone's intent and meaning?"
    }
  ],
  results: [
    {
      label: "My director asked me for the prompt from the live demo.",
      text: "He told me it was so he could do more things like it.",
      highlight: true
    },
    { text: "The three groups listed at least 20 tasks the team does regularly. My director told me he kept the list. As far as I know, it wasn't used much after that." },
    { text: "All 7 people answered the word cloud, with 17 uses, from *code refactoring* and *prototyping* to *food suggestions* and *research* (both named twice)." },
    { text: "Prompting techniques people shared, as typed: *\"Specifying the role I want the gpt to act as,\"* *\"Try giving as much information as possible,\"* and *\"Ask it 'Are you sure?' before even reading it's response.\"*" }
  ],
  foundations: [
    { name: "Adult learning principles (Knowles)", text: "the session started from how people already used AI, and the brainstorm used their own daily tasks." },
    { name: "Psychological safety (Edmondson)", text: "the competition rewarded quantity, and ideas *\"don't need to be good,\"* to lower the risk of being wrong." },
    { name: "Self-determination theory", text: "*relatedness* (mixed groups, and a warm-up built for passing on what each person knew)." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/al4eehv14jjqoamgzrvfmnpyf1za4vzr/view",
    embed: "https://www.mentimeter.com/app/presentation/al4eehv14jjqoamgzrvfmnpyf1za4vzr/embed",
    note: "The full session flow, with the live answers."
  },
  nextSteps: [
    { label: "Keep the list in sight:", text: "pin it in our Teams channel, and work through it, adding an example of how AI could help with each task." },
    { label: "Bring it back:", text: "in a future session, have people team up to try AI on one of the use cases together." }
  ]
}
```
