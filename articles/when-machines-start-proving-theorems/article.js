const article = {
    title: "When Machines Start Proving Theorems",
    subtitle: "From a controversial 1976 map-coloring run to Olympiad-level proof engines and formal verifiers, artificial intelligence is changing how hard mathematics gets done.",
    category: "Science",
    sections: [
        {
            type: "hero",
            data: {
                title: "When Machines Start Proving Theorems",
                subtitle: "From a controversial 1976 map-coloring run to Olympiad-level proof engines and formal verifiers, artificial intelligence is changing how hard mathematics gets done.",
                image: "./img/geometric-glass-and-brass-solids-on-slate-desk.webp",
                alt: "Minimalist optical glass icosahedron, brushed brass cube, and dark matte stone pyramid arranged at the center of a dark slate desk in soft natural side light"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "For centuries, mathematical proof rested on a simple social contract: one person wrote down an argument, and another person could follow every single line on paper to verify it. Computers broke that expectation long before modern neural networks arrived. Today, artificial intelligence goes well beyond checking long lists of arithmetic cases by hand; it proposes new algorithms, solves Olympiad problems under contest clocks, and feeds candidate proofs into strict software checkers that catch subtle errors immediately.",
                        bold: true
                    },
                    {
                        content: "The first major fracture appeared in June 1976 at the University of Illinois, when Kenneth Appel and Wolfgang Haken announced a proof of the Four Color Theorem. Posed in 1852, the conjecture asked whether any flat map of neighboring regions could be colored with at most four shades so no two touching countries shared a hue. After reducing the infinite family of possible maps to nearly 1,500 critical configurations, Appel and Haken spent more than 1,200 hours of IBM mainframe time testing every case by machine."
                    },
                    {
                        content: "Mathematicians greeted the announcement with mixed relief and unease. Nobody could sit in an office chair and audit thousands of computer-generated branches with a pencil, which raised awkward questions about compiler bugs, memory glitches, and what a proof was supposed to accomplish. Even critics who trusted the final answer felt cheated out of intuition: knowing that a program exhausted a giant list of cases confirmed the theorem without explaining why four colors worked in the first place."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/vintage-mainframe-magnetic-tape-reels-in-warm-light.webp",
                alt: "Vintage dark-gray mainframe magnetic tape drives with brushed metal reels aligned inside a softly lit archival computer room"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Half a century later, machines stopped waiting for programmers to encode a finite search checklist. In 2022, Google DeepMind introduced AlphaTensor, a reinforcement-learning system that framed matrix multiplication as a single-player puzzle played over three-dimensional grids of numbers. In modulo-2 arithmetic, it discovered a way to multiply two 4x4 matrices in 47 scalar multiplications, trimming two operations off the benchmark Volker Strassen had set in 1969."
                    },
                    {
                        content: "A year later, DeepMind released FunSearch, which paired a large language model with an automated scoring loop. Instead of trying to output a finished answer in one shot, the model wrote small programs describing candidate patterns, kept whichever scored highest, and mutated those snippets across thousands of cycles. Working on the cap set problem in extremal combinatorics, FunSearch produced larger valid sets than earlier human constructions had reached, showing that code evolution could unearth usable mathematical structure."
                    },
                    {
                        content: "By mid-2025, a successor system called AlphaEvolve pushed that approach into territory long considered settled. Testing the agent across more than fifty open problems, researchers watched it find a complex-valued 4x4 matrix multiplication method requiring only 48 scalar multiplications, finally beating Strassen's 1969 general bound of 49 after fifty-six years; weeks later, mathematicians projected the same scheme onto rational numbers. In eleven-dimensional geometry, AlphaEvolve also raised the lower bound on the kissing number problem to 593 touching spheres around a central ball."
                    }
                ]
            }
        },
        {
            type: "quote",
            data: {
                content: "Artificial intelligence is least interesting when it replaces a calculator and most revealing when it searches corners of mathematics no human patience could reach."
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Those discoveries showed that software could navigate giant combinatorial spaces, yet proving abstract theorems line by line looked like a harder hurdle. In July 2024, AlphaProof and AlphaGeometry 2 crossed partway over it by scoring at the silver-medal level on that year's International Mathematical Olympiad problems. AlphaGeometry 2 paired a neural network that suggested clever auxiliary lines with a fast symbolic geometry engine, while AlphaProof translated algebra and number theory problems into formal logic code and searched for verified proofs using reinforcement learning."
                    },
                    {
                        content: "Just twelve months later, at the 66th International Mathematical Olympiad in Queensland, Australia, the bottleneck shifted sharply again. Both Google DeepMind's Gemini Deep Think and an experimental model from OpenAI tackled the contest directly in natural language under standard two-session, 4.5-hour limits without external search tools. Each system solved five of the six problems and reached 35 out of 42 points, passing the official gold-medal threshold, with Gemini's written proofs graded directly by IMO coordinators."
                    },
                    {
                        content: "The one blind spot shared by both models told a sobering story. Problem 6, a demanding combinatorics puzzle built around grid coverings, left both Gemini and OpenAI at zero points. Solving five Olympiad problems cleanly under exam pressure proves that statistical models can chain together long deductive paths. Still, running aground on a single unfamiliar construction shows how much daylight remains between rapid contest reasoning and the creative leaps that invent whole branches of theory."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/packed-metallic-spheres-in-geometric-lattice.webp",
                alt: "Macro photograph of tightly packed satin-finished chrome steel spheres arranged in a hexagonal cluster around a central brushed-brass sphere on a matte pale gray surface"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Natural-language proofs also carry a treacherous weakness: fluency disguises errors. A language model can write two pages of confident algebra that reads like a textbook chapter while slipping an invalid step into the middle of an argument. In mathematics, one flawed implication ruins the entire chain, which makes unverified prose unreliable for serious research papers where reviewers already struggle to check dense technical arguments."
                    },
                    {
                        content: "That vulnerability has pushed formal proof assistants from a niche academic hobby into the center of modern computation. In 2005, Georges Gonthier and Benjamin Werner closed the old doubts around the Four Color Theorem by verifying every line inside Coq, removing reliance on custom Fortran or C programs. Today, Lean 4 plays that referee role across active research: when an AI proposes a proof in Lean, the kernel checks every inference down to basic axioms, converting plausible bluffs into instant compiler errors rather than subtle mistakes in print."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/interlocking-maple-and-steel-joinery-blocks.webp",
                alt: "Precision interlocking pale maple wood and brushed steel blocks fitted tightly together on a light architectural workbench"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Fields Medalist Terence Tao has treated this combination as a practical shift in working style rather than a replacement for human mathematicians. In essays and public talks, he has described using Lean 4 and AI assistants to organize large collaborative projects, letting dozens of contributors tackle separate lemmas while the compiler guarantees every piece fits together. At the same time, Tao warns against optimizing solely for exam scores, pointing out that deep mathematical work still depends on choosing productive definitions, posing sharp questions, and grasping why a theorem holds."
                    },
                    {
                        content: "Mathematics is moving away from the solitary ideal of a single scholar filling notebooks behind a closed office door. A century of theory still relies on human judgment to decide which problems deserve attention and which proofs offer genuine clarity. Increasingly, though, those questions meet software engines capable of testing millions of structural guesses overnight and formal kernels willing to verify every last step before anyone trusts the result."
                    }
                ]
            }
        },
        {
            type: "suggested",
            data: {
                articles: [
                    "the-equations-we-still-cannot-fully-solve",
                    "what-vibe-coding-reveals-about-software",
                    "the-day-ai-stopped-being-a-tool"
                ]
            }
        }
    ]
};

loadArticle(article);
