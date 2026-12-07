## AI + The Entertainment Industry
**Two real uses of AI in entertainment, and what they mean for creators.**
*Session 3 · Live virtual discussion · February 2024 · 60 min · 5 participants · Creative technology team · Mentimeter, Microsoft Teams*

**The situation**
Before we could find uses for AI in our own work, we needed to see how others were already using it. *AI use cases* was one of the topics the team suggested in Session 1. I planned this session to build awareness of current uses, through real examples and each other's ideas.

**Who was in the room**
Five creative technologists on Epsilon's creative technology team, live on Teams. Teammates in India couldn't join at that time of day. From what people shared in our weekly team meetings, most were aware of AI but not really using it yet.

**Learning objectives**
By the end of the session, learners can:
- Name ways AI is already used in entertainment, from the video and from each other.
- Give an opinion on whether a use of AI helps or limits creators.

**Design choices**
- **Start with what people already know.** Before the video, I asked: *What comes to mind when you think of AI and the Entertainment Industry?* I wanted the conversation to start from the team's own examples, not the video's.
  [image: word cloud]
- **Pick two examples: one that helps artists, one that might not.** I chose The Economist's *How AI is generating a revolution in entertainment* for its first two examples. A record label uses AI and data to find new musical talent, giving individual artists more of a chance. Cinelytic uses data to predict how well a movie will do, which could push studios to make more of the same. Both use data to predict what people will like, close to Epsilon's work personalizing ads.
- **Show 10 minutes, not the whole video.** The first 10 minutes covered both examples, one positive and one negative. More would have been too much for a 60-minute meeting.
- **Let the discussion set the pace.** This group was often quiet in meetings, so when people started sharing ideas, I let the conversation run instead of moving through the deck. Ideas for using AI could come from each other as well as from the video. We didn't reach the later prompts, including a ChatGPT image of AI's future in entertainment to compare with the group's own view.

**Results**
- **In the opening word cloud, 4 people gave 16 different answers, hopeful and wary side by side:** *new opportunities*, *improved workflows*, and *language voice dubbing*, next to *unoriginal*, *endless marvel movies*, and *copyright*.
- On the record label's approach: *"I think it gives artists more power which is important,"* *"Sounds like analytics on steroids,"* and *"good way to sift through a lot of artists."* (participants, in the live poll)
  [image: record label answers]
- Recorded answers stop after the second question: the discussion on the first questions took the time.

**Learning foundations**
- **Adult learning principles (Knowles):** the topic came from the team's own suggestions in Session 1, and the opening question started from what people already knew.
- **Self-determination theory:** *autonomy* (the team suggested the topic) and *relatedness* (a shared discussion where colleagues heard each other's reactions).
- **Bloom's taxonomy:** information before judgment. People saw the record label example, then gave opinions on whether it helps artists, a first step toward *evaluate*.

**See it**
- **Workshop (Mentimeter):** the full session flow, with the live answers. The one answer on the image slide is my test from before the session. https://www.mentimeter.com/app/presentation/alogbmn3vs3ipvk17yfucibyuf37oqdy/view
- **Shared in the session:** *How AI is generating a revolution in entertainment* (The Economist). We watched the first 10 minutes: the music and movie examples. https://www.youtube.com/watch?v=bvXgJKqpnSk

**What I'd do next**
- **Ask more pointed questions.** I noticed some people on this team needed a specific question, closely tied to their work, before they'd share an opinion. I tried a new engagement technique in each session. Later ones used more choice-based questions, like Session 9's vote between three agents.
- **Make the movie question true or false:** *Cinelytic got it wrong because you can't predict human behavior using data.* Then discuss. Our industry predicts human behavior with data, so this brings the question closer to our work.
- **Turn the open question into a ranking:** list five ways generative AI could use data to help the creative technology team. People rank them from favorite to least favorite, then discuss and add their own ideas.

<!--
Notes for review (not for publishing):
- Objectives were written afterwards, built from what learners did; Teresa approved them. Her aim (awareness of current AI use cases) is in "The situation," not stated as an outcome. Objective 1 is backed by the word cloud (netflix movie suggestions, youtube algorithms, language voice dubbing, ai artists); objective 2 by the slide 3 answers (music example only).
- Pace: Teresa said the discussion on the first questions was strong and she let it set the pace ("this group is often quiet… I like to roll with it"). She doesn't remember exactly how the end went; the page doesn't describe it.
- What the unrecorded discussion covered: Teresa doesn't remember, so the page doesn't say.
- Later sessions' choice-based questions came from trying new engagement techniques each session, not specifically from this session; worded as "later ones used," not "because of this."
- Slide 6's single pin is Teresa's own test.
- Topic: "AI use cases" was one team suggestion in Session 1; Teresa chose the entertainment angle and found the video herself.
- ADKAR dropped after review: nothing showed the group linked the examples to their own work.
- Screenshots: the word cloud (slide 2) and the record label answers (slide 3), in public/images/session-3/. Results can't hold images, so the record label answers sit under the "Pick two examples" design choice.
-->

---

## Proposed sessions.js entry

Approved by Teresa on 2026-12-07 and added to `public/js/sessions.js` on the `content/session-3` branch.

```js
{
  number: 3,
  title: "AI + The Entertainment Industry",
  goal: "Two real uses of AI in entertainment, and what they mean for creators.",
  meta: {
    format: "Live virtual discussion",
    date: "February 2024",
    duration: "60 min",
    participants: 5,
    audience: "Creative technology team",
    tools: ["Mentimeter", "Microsoft Teams"]
  },
  situation: "Before we could find uses for AI in our own work, we needed to see how others were already using it. *AI use cases* was one of the topics the team suggested in Session 1. I planned this session to build awareness of current uses, through real examples and each other's ideas.",
  audience: "Five creative technologists on Epsilon's creative technology team, live on Teams. Teammates in India couldn't join at that time of day. From what people shared in our weekly team meetings, most were aware of AI but not really using it yet.",
  objectives: [
    "Name ways AI is already used in entertainment, from the video and from each other.",
    "Give an opinion on whether a use of AI helps or limits creators."
  ],
  designChoices: [
    {
      label: "Start with what people already know.",
      text: "Before the video, I asked: *What comes to mind when you think of AI and the Entertainment Industry?* I wanted the conversation to start from the team's own examples, not the video's.",
      image: {
        src: "/images/session-3/word-cloud.jpg",
        alt: "Mentimeter word cloud for: What comes to mind when you think of AI and the Entertainment Industry? Sixteen answers, each given once: ai artists, bad netflix shows, content, copyright, endless marvel movies, improved workflows, language voice dubbing, netflix movie suggestions, new opportunities, opposite of indie, overload, podcasts, scripts or stories, unauthentic, unoriginal, youtube algorithms.",
        caption: "Sixteen answers, hopeful and wary side by side.",
        width: 640,
        height: 358
      }
    },
    {
      label: "Pick two examples: one that helps artists, one that might not.",
      text: "I chose The Economist's *How AI is generating a revolution in entertainment* for its first two examples. A record label uses AI and data to find new musical talent, giving individual artists more of a chance. Cinelytic uses data to predict how well a movie will do, which could push studios to make more of the same. Both use data to predict what people will like, close to Epsilon's work personalizing ads.",
      image: {
        src: "/images/session-3/record-label-answers.jpg",
        alt: "Mentimeter answers to: What do you think about Ankit and his record label's approach to finding new talent? Answers: sounds like analytics on steroids; super creative and intelligent, I think it gives artists more power which is important; intelligent, utilizing the current tools available to him; good way to sift through a lot of artists.",
        caption: "Four reactions to the record label's approach.",
        width: 640,
        height: 359
      }
    },
    {
      label: "Show 10 minutes, not the whole video.",
      text: "The first 10 minutes covered both examples, one positive and one negative. More would have been too much for a 60-minute meeting."
    },
    {
      label: "Let the discussion set the pace.",
      text: "This group was often quiet in meetings, so when people started sharing ideas, I let the conversation run instead of moving through the deck. Ideas for using AI could come from each other as well as from the video. We didn't reach the later prompts, including a ChatGPT image of AI's future in entertainment to compare with the group's own view."
    }
  ],
  results: [
    {
      label: "In the opening word cloud, 4 people gave 16 different answers, hopeful and wary side by side:",
      text: "*new opportunities*, *improved workflows*, and *language voice dubbing*, next to *unoriginal*, *endless marvel movies*, and *copyright*.",
      highlight: true
    },
    { text: "On the record label's approach: *\"I think it gives artists more power which is important,\"* *\"Sounds like analytics on steroids,\"* and *\"good way to sift through a lot of artists.\"* (participants, in the live poll)" },
    { text: "Recorded answers stop after the second question: the discussion on the first questions took the time." }
  ],
  foundations: [
    { name: "Adult learning principles (Knowles)", text: "the topic came from the team's own suggestions in Session 1, and the opening question started from what people already knew." },
    { name: "Self-determination theory", text: "*autonomy* (the team suggested the topic) and *relatedness* (a shared discussion where colleagues heard each other's reactions)." },
    { name: "Bloom's taxonomy", text: "information before judgment. People saw the record label example, then gave opinions on whether it helps artists, a first step toward *evaluate*." }
  ],
  mentimeter: {
    link: "https://www.mentimeter.com/app/presentation/alogbmn3vs3ipvk17yfucibyuf37oqdy/view",
    embed: "https://www.mentimeter.com/app/presentation/alogbmn3vs3ipvk17yfucibyuf37oqdy/embed",
    note: "The full session flow, with the live answers. The one answer on the image slide is my test from before the session."
  },
  materials: [
    { type: "Video", title: "How AI is generating a revolution in entertainment", source: "The Economist", url: "https://www.youtube.com/watch?v=bvXgJKqpnSk", note: "We watched the first 10 minutes: the music and movie examples." }
  ],
  nextSteps: [
    { label: "Ask more pointed questions.", text: "I noticed some people on this team needed a specific question, closely tied to their work, before they'd share an opinion. I tried a new engagement technique in each session. Later ones used more choice-based questions, like Session 9's vote between three agents." },
    { label: "Make the movie question true or false:", text: "*Cinelytic got it wrong because you can't predict human behavior using data.* Then discuss. Our industry predicts human behavior with data, so this brings the question closer to our work." },
    { label: "Turn the open question into a ranking:", text: "list five ways generative AI could use data to help the creative technology team. People rank them from favorite to least favorite, then discuss and add their own ideas." }
  ]
}
```
