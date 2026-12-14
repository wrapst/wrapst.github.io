const article = {
    title: "What Vibe Coding Reveals About Software",
    subtitle: "Describing an application into existence feels like the final step in programming abstraction, until you discover what disappears when nobody reads the code.",
    category: "Tech",
    sections: [
        {
            type: "hero",
            data: {
                title: "What Vibe Coding Reveals About Software",
                subtitle: "Describing an application into existence feels like the final step in programming abstraction, until you discover what disappears when nobody reads the code.",
                image: "./img/open-laptop-on-timber-desk-in-morning-daylight.webp",
                alt: "An open minimalist aluminum laptop resting on a pale oak desk beside a ceramic coffee mug in angled morning sunlight, its screen showing minimalist pale geometric interface blocks"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Sit down at a laptop with a modest idea on a quiet morning, perhaps a small organizer for personal bookmarks or a visual calculator for a weekend project, and the old rituals of software creation barely appear. You do not open a reference manual, choose a boilerplate template, or untangle a syntax error by hand. Instead, you type a few plain sentences into a prompt box, watch files materialize across the workspace, click through the running screen, and paste any error messages straight back into the conversation until the interface behaves the way you pictured it.",
                        bold: true
                    },
                    {
                        content: "In February 2025, AI researcher and OpenAI co-founder Andrej Karpathy gave this habit a name that stuck almost overnight. In a brief post describing how he built small weekend projects with language models, he called it vibe coding: a way of working where you \"fully give in to the vibes, embrace exponentials, and forget that the code even exists.\" Within months, the phrase jumped far beyond developer circles, and by November 2025 Collins Dictionary named \"vibe coding\" its Word of the Year, capturing a cultural moment in which ordinary prose stepped into territory long guarded by formal syntax."
                    },
                    {
                        content: "As the term spread, it quickly blurred into a catch-all label for any software written with artificial intelligence. Developer and commentator Simon Willison drew an essential boundary shortly afterward: using a language model as a coding partner while reading, reviewing, and testing every diff remains conventional software engineering with faster typing. True vibe coding begins only when you stop inspecting the generated implementation altogether, accepting changes on trust and judging the program strictly from its outside behavior."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/stacked-vintage-punch-cards-beside-modern-silicon-wafer.webp",
                alt: "Overhead studio view of cream paper punch cards resting beside an iridescent silicon wafer and a dark matte keyboard keycap on a pale stone surface"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "That distinction exposes a hidden fault line running beneath fifty years of computing history. From the outside, prompting an application in English looks like just another rung on a very old ladder of abstraction. Programmers once toggled physical switches and fed perforated punch cards into room-sized machines before moving to assembly mnemonics, early compilers such as Fortran and C, garbage-collected runtimes, and modern web frameworks. Each leap allowed people to ignore lower layers of machinery so they could spend more attention on what the software was meant to accomplish."
                    },
                    {
                        content: "Yet every earlier abstraction rested on a strict, deterministic contract. When a compiler translates source code into processor instructions, it follows rigid mathematical rules that produce identical behavior every time you run the build. Because that bridge is exact and inspectable, a developer can write in a high-level language without worrying about individual memory registers, confident that nothing in the translation layer will improvise or guess at unstated intentions."
                    },
                    {
                        content: "Natural language paired with a large language model breaks that contract completely. A language model is probabilistic rather than deterministic, generating plausible code by predicting patterns rather than compiling formal specifications. Ordinary English is also deeply underspecified: a sentence like \"let users save their notes\" leaves dozens of quiet decisions about storage, authentication, concurrency, and error recovery unanswered, so the model silently invents those assumptions behind the curtain."
                    }
                ]
            }
        },
        {
            type: "quote",
            data: {
                content: "For fifty years, writing code and understanding a system were the same act. Vibe coding quietly pulled them apart."
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Still, dismissing the practice as mere carelessness misses why so many people find it liberating. For most of the software era, building a working program required enough time and specialized training that it only made economic sense to build general-purpose products aimed at thousands or millions of users. Vibe coding collapses the upfront cost of creation so sharply that bespoke software built for an audience of one becomes practical for a single afternoon."
                    },
                    {
                        content: "When a program is meant to live for an hour or serve only its author, the economics of craft flip upside down. A custom trip itinerary map, an interactive chart built for one meeting, or a quick script to sort an archive of family photographs does not need ten years of architectural resilience. Treating software as ephemeral, closer to a rough pencil sketch or a disposable spreadsheet than to permanent infrastructure, opens digital toolmaking to people who previously had to settle for rigid off-the-shelf apps."
                    },
                    {
                        content: "The trouble begins when a disposable prototype quietly refuses to stay disposable. A quick weekend web tool gets shared with a few colleagues, collects real customer records, connects to a payment processor, or settles into a team's daily routine. What worked smoothly inside a twenty-minute demonstration suddenly meets slow mobile networks, unexpected inputs, browser updates, and months of shifting requirements that the original prompt never anticipated."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/minimalist-glass-pavilion-over-exposed-concrete-foundation.webp",
                alt: "A clean minimalist glass and steel architectural pavilion perched above an exposed raw concrete utility basement filled with neatly routed pipes and conduits"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "In traditional software engineering, typing out the first version was rarely the hardest part of the job. The durable cost lay in holding an accurate mental model of how pieces depend on one another so that changing one feature tomorrow does not break three others elsewhere. Accepting generated files without reading them borrows velocity in the present against comprehension in the future, leaving behind a polished surface resting over unmapped plumbing."
                    },
                    {
                        content: "Because software hides its interior, that missing comprehension rarely announces itself on the screen. An application can look cohesive and survive every happy-path click while concealing fragile state transitions, exposed API keys, missing permission checks, or duplicated logic scattered across unrelated files. Visual polish becomes a misleading proxy for structural soundness, inviting confidence precisely when nobody knows what rules enforce safety underneath."
                    },
                    {
                        content: "Once the screen stops behaving, the early speed advantage can invert almost immediately. Debugging a program nobody understands turns into blind negotiation: you describe a symptom, the model patches a symptom in one corner, and a subtle side effect appears somewhere else because the full context exceeds what fits cleanly in a single fix. After enough layers of reactive patches, a seemingly simple tool becomes harder to repair than to discard and regenerate from scratch."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/hands-sketching-system-diagram-in-linen-notebook-beside-laptop.webp",
                alt: "Close-up of a person's hands drawing a clean geometric box-and-arrow system diagram with a black fine-liner pen inside an open linen-bound notebook next to a closed silver laptop"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "This friction clarifies where human skill actually moves when generating code becomes nearly free. Typing loops and syntax stops being the scarce resource; the leverage shifts upstream into framing clear boundaries and downstream into rigorous verification. Knowing what invariants must never break, writing automated tests that prove behavior independently, and deciding what complexity to leave out matter far more than producing lines quickly."
                    },
                    {
                        content: "That shift also creates a quiet paradox for how people learn the craft. Experienced engineers often get extraordinary leverage from conversational coding because decades of debugging and system design let them smell structural trouble the moment an architecture feels off. Newcomers who rely exclusively on prompts risk skipping the slow friction through which that intuition is built, inheriting impressive output without developing the judgment required to tell solid foundations from lucky accidents."
                    },
                    {
                        content: "Return to that quiet morning at the laptop, and the phenomenon looks less like the end of programming than a sudden X-ray of what programming always involved. Vibe coding did not abolish the discipline of software, nor is it merely a passing curiosity. It revealed that we spent half a century treating writing code and understanding a system as inseparable only because one used to force the other. Now that working programs can be conjured in minutes, the real craft is knowing which things are meant to be sketches and which ones must be understood from the inside out."
                    }
                ]
            }
        },
        {
            type: "suggested",
            data: {
                articles: [
                    "the-end-of-the-software-version",
                    "the-day-ai-stopped-being-a-tool",
                    "the-things-we-build-and-never-see"
                ]
            }
        }
    ]
};

loadArticle(article);
