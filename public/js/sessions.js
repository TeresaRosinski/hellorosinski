/*
  AI Learning Series: the content for the series section on the home page.
  To edit a session, change its entry below. To add one, copy the template at the end of this note.
  Sessions show newest first (highest number on the left), so they can be listed in any order.
  series.js builds the session cards and the detail panel from this list.
  The benchmark for how a session should read is content/gold-example-ai-agent-building.md.

  Text formatting: wrap words in *asterisks* to show them in italics. Nothing else is formatted.

  The series:
    title       the section heading
    intro       one line under the heading: what the series is and who led it
    summary     optional: a few sentences under the intro, like how it started and grew

  Each session (every field except number, title and goal is optional):
    number        shown as "Session 9"; also its link, like hellorosinski.com/work/ai-learning-series/#session-9
    title         the card and panel heading
    goal          one-line promise, shown on the card and under the panel heading
    meta          the facts line under the promise, shown in this order:
                    format ("Live virtual workshop"), date ("March 2026"), duration ("60 min"),
                    participants (a number), audience ("Creative team"), tools (a list)
    situation     why the session was needed (shown under "The situation")
    audience      who was in the room and their starting point (shown under "Who was in the room")
    objectives    what learners can do by the end, one measurable string each (2–3)
    designChoices what I did and why, one entry each:
                    label   the short bold lead-in
                    text    the explanation
                    steps   optional: numbered steps; each is { text, items } where items is
                            an optional list shown under that step
                    image   optional: a slide or screenshot shown under the choice:
                            { src, alt, caption, width, height }. Keep images in
                            public/images/session-N/, compressed, with alt text that says
                            what the image shows. Start src with /images/ so it works
                            from any page.
    results       what happened, one entry each. Use any of:
                    label      optional bold lead-in, like "Afterwards:"
                    text       the result in my words
                    quote      someone's words (shown as a quote)
                    source     who said it, like "a director, on open mic"
                    highlight  true to make it the standout result (use for one at most)
    foundations   learning theories the session aligns with: { name, text } where text says
                  which design choice matches. Only claim what a design choice backs up.
                  Hidden on the site for now (showFoundations in series.js).
    mentimeter    link:  the public view link ("" shows "coming soon")
                  embed: the embed link, if it has one ("" shows a button to the link instead)
                  note:  optional one line about what's in it
    tool          optional: leave it out if the session has no tool
                    title, description (optional: one line on what it is and why I built it),
                    objective, builtWith (a list of tech), credit (one line),
                    url ("" shows "coming soon"; a page on this site starts with /, like /tools/…)
    materials     optional: videos and articles used in the session, shown under "See it" as
                  "Shared in the session". One entry each: { type, title, source, url, note }
                    type    a short tag, like "Video" or "Article"
                    title   the original title, linked to url (opens in a new tab)
                    source  who published it, like "TED-Ed" or "60 Minutes"
                    note    optional: one line on how it was used in the session
                  Link to the original; don't copy or re-host other people's videos.
    nextSteps     what I'd do next time: { label, text }

  Template for a new session (paste it inside "sessions: [ ... ]", with a comma between entries):

    {
      number: 8,
      title: "",
      goal: "",
      meta: { format: "", date: "", duration: "", participants: 0, audience: "", tools: [""] },
      situation: "",
      audience: "",
      objectives: [""],
      designChoices: [
        { label: "", text: "" }
      ],
      results: [
        { text: "" },
        { quote: "", source: "" }
      ],
      foundations: [
        { name: "", text: "" }
      ],
      mentimeter: { link: "", embed: "", note: "" },
      tool: {
        title: "",
        objective: "",
        builtWith: ["HTML", "CSS", "JavaScript"],
        credit: "Designed by Teresa; built with AI coding assistance.",
        url: ""
      },
      materials: [
        { type: "Video", title: "", source: "", url: "", note: "" }
      ],
      nextSteps: [
        { label: "", text: "" }
      ]
    }

*/
var SERIES = {
  title: "AI Learning Series",
  intro: "From 2023 to 2026, I initiated, designed, and led nine AI discussion and learning sessions to help my colleagues at Epsilon learn from each other.",
  summary: "It began with one question to the creative technology team: *What do we want to learn together?* AI came up again and again, and my director agreed it should be our focus. After six sessions, I opened the series to the whole creative team.",
  sessions: [
    {
      number: 1,
      title: "Kickoff: What Should We Learn Together?",
      goal: "A real AI story, open questions, and an agenda built on team input.",
      meta: {
        format: "Live virtual discussion",
        date: "September 2023",
        duration: "60 min",
        participants: 6,
        audience: "Creative technology team",
        tools: ["Mentimeter"]
      },
      situation: "My director asked our team to start experimenting with ChatGPT. It felt powerful but vague, and in team discussions people saw it as mostly for writing creative stories. The team also wanted learning sessions, but no one had started any. So I did, on top of my day-to-day work.",
      audience: "Six front-end developers on Epsilon's creative technology team. Our roles went beyond code to ideas for improving digital ads. Everyone had tried ChatGPT.",
      objectives: [
        "Describe a real AI use case from their own industry: an ad that recreated a late performer with AI.",
        "Identify the creative possibilities and ethical questions that use case raises.",
        "Suggest topics, and choose the format and frequency, for the team's future learning sessions."
      ],
      designChoices: [
        {
          label: "Start with a story from our own industry.",
          text: "Since the team saw AI as mostly for creative writing, I started with a creative use of AI from our own field: a Guardian article about a 2023 Volkswagen Brazil ad that recreated the late singer Elis Regina. Our roles included ideas for digital ads, so it was directly relevant. Everyone took 10 minutes to read it and watch the ad."
        },
        {
          label: "Pick a topic with no right answer.",
          text: "The ad divided opinion, partly because of Volkswagen's history in Brazil during the military dictatorship that Elis Regina had criticized. I chose it because there's no clear right answer, so no one had to worry about being wrong."
        },
        {
          label: "Move from reaction to reflection.",
          text: "Over 20 minutes, three questions built on each other:",
          steps: [
            { text: "*What was your initial reaction to the idea of using AI to recreate the likeness and performance of a deceased person?* (word cloud)" },
            { text: "*Do you think it's appropriate to use technology to recreate the likeness and performances of deceased individuals for advertising purposes?* (yes / no / it depends)" },
            { text: "*Can AI-generated art and performances evoke the same emotional connections and artistic value as those created by living artists?* (open answers)" }
          ],
          image: {
            src: "/images/session-1/reaction-word-cloud.jpg",
            alt: "Mentimeter word cloud for: What was your initial reaction to the idea of using AI to recreate the likeness and performance of a deceased person? Answers: concerning, cool, copyrights, curious, engaging, futuristic, innovative, intelligent, precedence, questioning, realistic, recreate, uncanny.",
            caption: "First reactions, from excitement to concern.",
            width: 514,
            height: 400
          }
        },
        {
          label: "Let learners do the talking.",
          text: "I follow a 75/25 rule: I speak 25% of the time or less, and learners speak 75% or more."
        },
        {
          label: "Ask the team what to learn next.",
          text: "In the last 15 minutes, the team suggested topics and voted on how and how often to meet.",
          image: {
            src: "/images/session-1/topics-word-cloud.jpg",
            alt: "Mentimeter word cloud for: What are 3 (or more) topics, ideas, or things you'd be curious to discuss as a team? Answers include ai, ai generated code, ai use cases, ad industry, augmented reality, big data, css, javascript, javascript frameworks, our competition, python, team pain points, the qr code, third party cookies, topics in codepen emails, and ui current trends.",
            caption: "The 16 topics the team suggested.",
            width: 786,
            height: 400
          }
        }
      ],
      results: [
        {
          text: "The team chose monthly video meetings, and Session 2 followed in October 2023. This kickoff began a nine-session series; by Session 9, 27 people took part, up from 6 here.",
          highlight: true
        },
        { text: "The discussion ran longer than planned and filled the full hour." },
        { text: "Asked whether recreating a late performer for an ad was appropriate, all 5 who answered chose *It depends*. No one said yes or no." },
        {
          quote: "It is more about connection (or nostalgia) than whether they are alive or not. Kind of like looking at a photograph, it is about the memory.",
          source: "a participant, in the live poll"
        },
        { text: "AI appeared in 3 of the 16 topics the team suggested, more than any other theme. Later sessions covered two of them: AI use cases, and generating code with AI." },
        {
          quote: "I hardly even heard you say anything, even though you were leading the session.",
          source: "my manager, afterwards"
        },
        {
          label: "Afterwards:",
          text: "my director reached out to say he loved the session. I sent a follow-up form to confirm which topics the team wanted to go deeper on, and chose to focus the series on AI."
        }
      ],
      foundations: [
        { name: "Adult learning principles (Knowles)", text: "an ad-industry story connected AI to the team's real work, and the team's input shaped what came next." },
        { name: "Self-determination theory", text: "*autonomy* (the team suggested topics and chose the format and frequency) and *relatedness* (a shared discussion where colleagues heard each other's views)." },
        { name: "Psychological safety (Edmondson)", text: "I chose a topic with no clear right answer, so everyone could speak up without risk of being wrong." }
      ],
      mentimeter: {
        link: "https://www.mentimeter.com/app/presentation/ald7uhkf7x1zuno4rqtvptd9xsfrhrhb/embed",
        embed: "https://www.mentimeter.com/app/presentation/ald7uhkf7x1zuno4rqtvptd9xsfrhrhb/embed",
        note: "The full session, including the live polls and open answers."
      },
      materials: [
        { type: "Article", title: "AI resurrection of Brazilian singer for car ad sparks joy and ethical worries", source: "The Guardian, July 2023", url: "https://www.theguardian.com/world/2023/jul/14/brazil-singer-elis-regina-artificial-intelligence-volkswagen", note: "Everyone read it on their own before the discussion." },
        { type: "Video", title: "VW 70 anos | Gerações | VW Brasil", source: "Volkswagen do Brasil", url: "https://www.youtube.com/watch?v=aMl54-kqphE", note: "The ad that recreated the late singer Elis Regina with AI." }
      ],
      nextSteps: [
        { label: "Focus the closing question on AI:", text: "ask only what people want to learn about AI, since the series went on to focus on it." },
        { label: "End with a quick pulse check:", text: "one rating question on how useful the session felt, so I'd have more than anecdotes to learn from." }
      ]
    },
    {
      number: 2,
      title: "Feathers, Frameworks, and Functions: The Arc of Adaptive Learning",
      goal: "From pigeons to AI: how humans and machines learn.",
      meta: {
        format: "Live virtual discussion",
        date: "October 2023",
        duration: "60 min",
        participants: 5,
        audience: "Creative technology team",
        tools: ["Mentimeter", "Microsoft Teams"]
      },
      situation: "AI in coding was still new. In standups and team meetings, most teammates had few uses for AI, and the tone was generally pessimistic. I planned this session to make AI feel more familiar and less stressful: a shared hour to learn how AI learns and talk it through together.",
      audience: "Five front-end developers on Epsilon's creative technology team, live on Teams. Teammates in India couldn't join at that time of day.",
      objectives: [
        "Give an example of classical or operant conditioning from their own life.",
        "Explain how some AI learns the way operant conditioning works: by being rewarded for good results.",
        "Name one reason to stay curious and cautious about AI as it develops."
      ],
      designChoices: [
        {
          label: "Ask the same question at the start and the end.",
          text: "The session opened and closed with one poll, to see whether anything changed: *Do you think humans and machines learn in similar ways?* (yes / no / maybe / other)"
        },
        {
          label: "Start with how humans learn.",
          text: "Before talking about machines, I wanted people to look at how they learn. In my experience, a topic sticks when people connect it to their own lives. A short video by Peggy Andover explained classical and operant conditioning. The question was on screen before it played, so people could take notes: *Can you think of an example of operant or classical conditioning in your life?*",
          image: {
            src: "/images/session-2/conditioning-answers.jpg",
            alt: "Mentimeter answers to: Can you think of an example of operant or classical conditioning in your life? Answers: pairing coffee and meditation; I go for runs in the morning and get coffee or tea after; things I do with Diego, I try to focus on positive reinforcement, operant conditioning; when I open a can, the sound makes my cat think it's tuna even if it's beans or something he doesn't like.",
            caption: "Four examples, all from everyday life.",
            width: 625,
            height: 348
          }
        },
        {
          label: "Let a pigeon make the leap.",
          text: "Next came a short video on Pablo Escobar's carrier pigeons: a fun story that challenges the idea that only humans learn. If a pigeon can be trained to carry messages, what could a machine be trained to do? So I asked: *What problem would you train an AI algorithm to solve for?*",
          image: {
            src: "/images/session-2/train-an-ai-answers.jpg",
            alt: "Mentimeter answers to: What problem would you train an AI algorithm to solve for? Answers: world hunger, politics; optimize time and scheduling but personalized for me; meal prep and grocery shopping lists based on the foods I'll actually eat and cook and that are good for my specific health needs; how to optimize my day by taking in all the data from all of my devices; traffic; healthier, affordable food options; advance medical tech; to know what our pets are thinking.",
            caption: "Eight ideas, from meal prep to medical tech.",
            width: 618,
            height: 355
          }
        },
        {
          label: "Show the good and the bad, from a trusted source.",
          text: "To a pessimistic group, talking only about AI's benefits would sound unrealistic, like I was just selling AI. I needed to earn their trust. So I chose Geoffrey Hinton's *60 Minutes* interview, where an AI expert talks about AI's benefits and risks. It also shows how AI learns: robots that were never taught soccer learned to play because they were rewarded each time they scored."
        },
        {
          label: "Give a long video a focus.",
          text: "The Hinton interview runs 13 minutes and covers a lot. Showing the discussion question first gave people something to listen for: *What threads or connections do you see between the way humans and machines learn?*",
          image: {
            src: "/images/session-2/threads-answers.jpg",
            alt: "Mentimeter answers to: What threads or connections do you see between the way humans and machines learn? Answers: we don't know how either one fully works; both still need some sort of human teaching it, it all comes from something a human made; sounds like we both default to being results-based; both develop a neural network based on previous experience.",
            caption: "What people saw in common between human and machine learning.",
            width: 640,
            height: 373
          }
        },
        {
          label: "Try continuing the discussion in Teams.",
          text: "The last slide promised one or two follow-up questions in our Teams channel. The experiment was for two groups the live hour didn't serve: people who need time to think before they speak, and teammates in India."
        }
      ],
      results: [
        {
          quote: "Both still need some sort of human teaching it, it all comes from something a human made.",
          source: "a participant, in the live poll, on what connects human and machine learning",
          highlight: true
        },
        { text: "Other answers to that question: *\"We don't know how either one fully works\"* and *\"Sounds like we both default to being results-based.\"*" },
        { text: "Asked what they would train an AI to solve, people gave 8 ideas, from meal prep for *\"my specific health needs\"* to traffic, medical technology, and *\"what our pets are thinking.\"* None were about our own work." },
        { text: "All 4 conditioning examples came from everyday life, like a cat who hears a can open and expects tuna." },
        { text: "The opening poll: 3 *Maybe*, 2 *No*. The closing poll: 3 *Maybe*, 2 *Other*. The poll was anonymous, and I don't know what *Other* meant to people." },
        { label: "The Teams discussion got no replies,", text: "while every live question got answers. So I didn't repeat the experiment." }
      ],
      foundations: [
        { name: "Adult learning principles (Knowles)", text: "each discussion question asked people to draw on their own experience, from conditioning in their lives to problems they'd want AI to solve." },
        { name: "Bloom's taxonomy", text: "a first look at the topic, pitched at *understand*: people gave examples from their own lives before comparing human and machine learning." },
        { name: "ADKAR", text: "an early *Awareness* session. The Hinton interview showed why AI matters, risks included, from a credible expert." }
      ],
      mentimeter: {
        link: "https://www.mentimeter.com/app/presentation/alub5b4dswdaz7am52aap2tfvfnh36wc/view",
        embed: "https://www.mentimeter.com/app/presentation/alub5b4dswdaz7am52aap2tfvfnh36wc/embed",
        note: "The full session flow. The live answers are in the screenshots above; the shared deck doesn't show them."
      },
      materials: [
        { type: "Video", title: "The difference between classical and operant conditioning", source: "TED-Ed, Peggy Andover", url: "https://www.youtube.com/watch?v=H6LEcM0E0io", note: "How humans learn: the starting point." },
        { type: "Video", title: "Pablo Escobar's Use of Carrier Pigeons Has a Fascinating History", source: "Smithsonian Channel", url: "https://www.youtube.com/watch?v=PYQzgyMvsn0", note: "The bridge from people to machines." },
        { type: "Video", title: "\"Godfather of AI\" Geoffrey Hinton: The 60 Minutes Interview", source: "60 Minutes", url: "https://www.youtube.com/watch?v=qrvK_KuIeJk", note: "How AI learns, and its benefits and risks." }
      ],
      nextSteps: [
        { label: "Tie it back to our work:", text: "add a follow-up question, *What would we need to teach AI to get it to work well for us?*, so the ideas move from personal life to the team's real tasks." },
        { label: "Make the connection explicit:", text: "after the Hinton interview, ask *Did the robots learn through operant or classical conditioning?* so people link the robots back to how they learn themselves." },
        { label: "Keep discussion live for this team:", text: "keep reflection inside the live session, since the async thread got no replies." }
      ]
    },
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
    },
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
    },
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
    },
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
    },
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
    },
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
    },
    {
      number: 9,
      title: "AI Agent Building",
      goal: "From first-timer to your own AI agent in one hour.",
      meta: {
        format: "Live virtual workshop",
        date: "March 2026",
        duration: "60 min",
        participants: 27,
        audience: "Creative team",
        tools: ["Microsoft Copilot Agent Builder"]
      },
      situation: "Two weeks earlier, every employee had been given Copilot Agent Builder, with a clear message from leadership: bring AI into everything. What I kept hearing from my team: *we don't know where to start.* So I designed this session and led it on my second-to-last day at Epsilon.",
      audience: "27 creatives (art directors, copywriters, front-end developers, producers), from associates to directors, mostly first-timers with agents. AI replacing people's work was a constant topic, at work and in the news.",
      objectives: [
        "Generate agent instructions by answering three guiding questions with a ready-made Copilot prompt.",
        "Build and personalize their own agent in Copilot Agent Builder.",
        "Test their agent and refine its instructions to improve the output.",
        "Share their agent with colleagues."
      ],
      designChoices: [
        {
          label: "Read the room, then set the pace.",
          text: "I opened with two questions: *When you hear \"AI agents,\" what thoughts come to mind?* and *Have you experimented with creating AI agents?* To the second, 19 people answered: 3 yes, 14 no, 2 maybe. I usually open the floor every few slides and wait for three people to share, so the group learns from each other. With mostly first-timers, I waited for one or two and kept the build moving."
        },
        {
          label: "Reframe \"agent\" as \"assistant.\"",
          text: "In the opening word cloud, the most common answers were \"assistant\" and \"helper,\" next to \"suspicious,\" \"insecurity,\" \"confusion,\" and \"Agent Smith from The Matrix.\" The next question built on the helpful side: *If you could have an assistant help you with anything, what would it be?* Answers appeared live on screen, then people unmuted to share.",
          image: {
            src: "/images/session-9/word-cloud.jpg",
            alt: "Mentimeter word cloud for the question: When you hear \"AI Agents\", what thoughts come to mind? The largest words are assistant and helper. Other answers include personal assistant, quick help, task helper, automation, suspicious, confusion, insecurity, hallucinations, clippy, James Bond, the Matrix and Agent Smith from the Matrix.",
            caption: "The opening word cloud, with participants' anonymous answers.",
            width: 786,
            height: 404
          }
        },
        {
          label: "Let the group choose.",
          text: "In a 60-second live poll, participants chose between three agents: a *Skill Sidekick* to help you improve something you want to learn, a *Deadline Therapist* for those \"how is this due tomorrow?\" moments, or a *Creative Partner* for ideas, writing, or design inspiration. The Skill Sidekick won. We built it together, and each person made it their own.",
          image: {
            src: "/images/session-9/agent-vote.jpg",
            alt: "Mentimeter ranking results for: Out of these options, which Agent would you like to create? First, a Skill Sidekick to help you improve something you want to learn. Second, a Deadline Therapist for those how-is-this-due-tomorrow moments. Third, a Creative Partner for ideas, writing, or design inspiration.",
            caption: "The group's ranking: the Skill Sidekick came first.",
            width: 786,
            height: 408
          }
        },
        {
          label: "Skip the lecture, start building.",
          text: "No explanation of what agents are; we went straight to building one together."
        },
        {
          label: "Remove the biggest barrier.",
          text: "From my own experience and conversations with colleagues, I knew where people struggled with AI: explaining clearly what they need. Clear instructions take time, and it's hard to know what to focus on or how to structure them. So I took that off their plate. Each participant:",
          steps: [
            {
              text: "Answered three simple questions in a shared template, with example answers to keep things moving:",
              items: [
                "*When would this agent be helpful?*",
                "*What kind of helper do I want?*",
                "*How should it respond when helping you?*"
              ]
            },
            { text: "Gave those answers to Copilot with a ready-made prompt, and Copilot wrote the agent's instructions for them." },
            { text: "Pasted the instructions into Agent Builder, added extra context, and learned how to share the agent with colleagues." },
            { text: "Tested their agents: asked them questions, reviewed the answers, and updated the instructions to better match the output they wanted." }
          ],
          image: {
            src: "/images/session-9/skill-sidekick-examples.jpg",
            alt: "Slide titled Skill Sidekick listing example answers: when I'm learning something new, when I don't understand a concept, when I'm stuck on a problem, when I want to practice a skill, when I need help studying, when I want to improve at something, when I make mistakes and need help fixing them, when I need help understanding code, when I want to review something, when I want to get better over time.",
            caption: "Example answers for *When would this agent be helpful?*, shown for the Skill Sidekick.",
            width: 786,
            height: 404
          }
        }
      ],
      results: [
        {
          text: "We completed every step together within the hour, so everyone who followed along left with a working agent and knew how to share it.",
          quote: "That was amazing. In one hour I built my own agent start to finish.",
          source: "participant"
        },
        {
          quote: "You hit this out of the park.",
          source: "a director, on open mic"
        },
        {
          label: "Afterwards:",
          text: "a request for a follow-up check-in, a one-on-one brainstorm for a live project, and requests from several people (some through my manager) for the recording and resources."
        },
        {
          text: "More than six months after I left the company, a former colleague told me her team was building an agent. When someone started overcomplicating it, a teammate said:",
          quote: "Why don't we just use what Teresa showed us?",
          highlight: true
        }
      ],
      foundations: [
        {
          name: "Adult learning principles (Knowles)",
          text: "the opening question started from participants' own work, not from the tool."
        },
        {
          name: "Self-determination theory",
          text: "*autonomy* (the group vote, then personal choices), *competence* (a working agent in one hour), *relatedness* (sharing ideas live and sharing agents with colleagues)."
        },
        {
          name: "Worked examples (cognitive load theory)",
          text: "the template and example answers removed the blank-page problem, so attention went to building."
        },
        {
          name: "ADKAR",
          text: "strongest at *Desire* and *Knowledge*, with first practice toward *Ability*. *Reinforcement* would come from follow-up, which participants asked for."
        }
      ],
      mentimeter: {
        link: "https://www.mentimeter.com/app/presentation/alvc2e8sjr76qr4f512i2kni1fwgevh5/embed",
        embed: "https://www.mentimeter.com/app/presentation/alvc2e8sjr76qr4f512i2kni1fwgevh5/embed",
        note: "The full session flow, including the live polls."
      },
      tool: {
        title: "Make it your agent",
        description: "I built this after the session to turn the template and prompt into a guided, step-by-step tool for future learners.",
        objective: "Generate agent instructions with Copilot and a guided prompt.",
        builtWith: ["HTML", "CSS", "JavaScript", "Claude"],
        credit: "Designed by Teresa; built with AI coding assistance.",
        url: "/tools/make-it-your-agent/"
      },
      nextSteps: [
        {
          label: "Follow up with a quick poll:",
          text: "how many people built a working agent, what would make a follow-up session valuable, and what questions or confusion remain. It would give me a real completion number and start the reinforcement participants asked for."
        },
        {
          label: "For returning learners:",
          text: "small groups that choose their own use cases and refine instructions together, moving from guided steps to independence."
        }
      ]
    }
  ]
};
