const article = {
    title: "Why Stairs Never Change Their Slope",
    subtitle: "A few millimeters of variation are enough to trip the human body, which is why breaking the linear rule turns architecture into sculpture.",
    category: "Design",
    sections: [
        {
            type: "hero",
            data: {
                title: "Why Stairs Never Change Their Slope",
                subtitle: "A few millimeters of variation are enough to trip the human body, which is why breaking the linear rule turns architecture into sculpture.",
                image: "./img/minimalist-concrete-staircase-in-natural-daylight.webp",
                alt: "A straight cast-concrete staircase illuminated by sharp diagonal sunlight against a smooth plaster wall"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Most people can climb a familiar flight of stairs in complete darkness or while staring down at a phone screen without ever stumbling. Your eyes scan only the first two or three steps at the bottom, measuring their height and depth in a fraction of a second. Once that brief calibration is complete, the brain switches to motor autopilot, locking the legs into a rhythmic, repetitive stride that assumes every remaining step will behave identically to the first.",
                        bold: true
                    },
                    {
                        content: "This quiet reliability is not an accident of construction convenience; it is an invisible contract between architecture and human proprioception. In ergonomics and building safety research, engineers often point to a five-millimeter threshold. A variation of barely half a centimeter in the vertical height of a single step is enough to disrupt the body's predictive rhythm, causing a toe to catch on the ascent or a foot to drop unexpectedly into empty air on the way down. An ordinary staircase works precisely because it disappears from conscious thought."
                    },
                    {
                        content: "To keep that rhythm effortless, architects rely on a geometric rule formalized in 1675 by the French engineer and theorist François Blondel. Measuring the natural length of a human stride on level ground, Blondel observed that climbing requires roughly twice as much effort to lift the body vertically as it does to move forward horizontally. He expressed this relationship as a simple formula: two risers plus one tread should equal approximately sixty-three centimeters, or about twenty-five inches. Whether a staircase is shallow and ceremonial or steep and compact, its slope remains strictly linear so that every step preserves that exact biomechanical balance."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/close-up-of-stone-stair-risers-and-treads.webp",
                alt: "Side profile of cut limestone steps showing identical vertical risers and horizontal treads forming a sharp geometric rhythm"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Imagine what would happen if a designer abandoned that linear rule and shaped a staircase along a mathematical curve instead. On a flight following a quadratic progression, where elevation increases exponentially with distance, the first few steps would be absurdly long and shallow, forcing you to shuffle forward with tiny, awkward hops. Within a few meters, however, the geometry would invert: the treads would shrink to narrow ledges while the risers stretched upward into a near-vertical wall that no one could climb without using their hands."
                    },
                    {
                        content: "A logarithmic curve would invert the experience without solving the problem. You would begin at the bottom facing a steep, punishing climb, only for the slope to flatten out gradually into wide, elongated platforms where your natural stride never aligns with the edge of a step. Instead of a smooth ascent, you would be forced into an erratic sequence of half-steps and hesitant pauses. Because the human nervous system cannot recalibrate its stride on every single step, modern building codes across the world strictly prohibit varying riser heights within the same flight."
                    }
                ]
            }
        },
        {
            type: "quote",
            data: {
                content: "When a staircase refuses to obey the rhythm of a human stride, it stops being a means of circulation and becomes a deliberate spatial obstacle."
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Yet when the goal shifts from rapid circulation to architectural expression, designers have found clever ways to introduce non-linear geometry without endangering the people walking through it. The most effective strategy separates the vertical climb from the horizontal pace. In landscaped civic plazas and garden terraces, architects often keep every riser at a strict, uniform height while expanding the depth of each tread along a geometric or logarithmic progression. From the side, the staircase traces a sweeping, organic curve across the terrain, yet the foot never encounters an unexpected vertical drop. Instead, the lengthening treads gently force pedestrians to take one or two level paces between steps, slowing their walk and turning a climb into a measured promenade."
                    },
                    {
                        content: "Another approach bends the geometry in plan rather than in elevation. During the Baroque era, Gian Lorenzo Bernini designed the Scala Regia in the Vatican with constant step heights, but he narrowed the width of the staircase and lowered its flanking colonnade as it ascended. By compressing the space exponentially toward the top, Bernini created an optical illusion that made the royal stairway appear far deeper and more monumental than its actual footprint. In the twentieth century, the Italian architect Carlo Scarpa took the opposite philosophical stance, crafting staggered, asymmetrical steps in museums and gardens that deliberately interrupt muscle memory, compelling visitors to look down and engage consciously with the stone beneath their feet."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/wide-landscaped-steps-with-varying-tread-depth.webp",
                alt: "Wide travertine garden steps set into a grassy hillside with uniform riser heights and progressively deeper horizontal treads"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "At the furthest edge of this spectrum, a staircase can abandon its functional destination altogether. In a courtyard in Munich, the artist Olafur Eliasson built Umschreibung, a continuous double-helix staircase made of brushed steel that spirals upward and loops back down without ever connecting to a floor or doorway. Stripped of the obligation to move people efficiently from one level to another, its curvature shifts continuously in space, transforming the familiar mechanics of climbing into pure sculptural motion."
                    }
                ]
            }
        },
        {
            type: "image",
            data: {
                image: "./img/sculptural-double-helix-steel-staircase-courtyard.webp",
                alt: "A continuous double-helix brushed steel staircase curving upward in an open modern courtyard against an overcast sky"
            }
        },
        {
            type: "text",
            data: {
                paragraphs: [
                    {
                        content: "Seen through that lens, the rigid straightness of an ordinary domestic or public staircase reveals a quiet sophistication. Its uniform slope is neither a failure of imagination nor a sign that architecture has settled for the simplest geometric line. Every identical riser and tread represents centuries of careful compromise between gravity, safety, and human anatomy, calibrated to the millimeter so that the body can move effortlessly while the mind is free to wander elsewhere."
                    }
                ]
            }
        },
        {
            type: "suggested",
            data: {
                articles: [
                    "why-good-design-disappears",
                    "le-corbusier-more-than-just-designs",
                    "the-architecture-of-security"
                ]
            }
        }
    ]
};

loadArticle(article);
