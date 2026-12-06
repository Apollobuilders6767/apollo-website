// Extra local copy for thin suburb pages, plus new south and south-east suburbs.
// Planning notes are general. A property report on VicPlan is the check for a specific address.
// Nearby project links are real Apollo projects, named in their actual suburb.

const quote = { label: "Request a quote", link: "/contact-us/" };

function build(entry) {
  return {
    detailed: true,
    name: entry.name,
    state: "VIC",
    postcode: entry.postcode,
    council: entry.council,
    seoTitle: `Builders in ${entry.name} | Renovations & Homes | Apollo Builders`,
    metaDescription: entry.meta,
    h1: `Builders and renovations in ${entry.name}`,
    intro: entry.intro,
    introParagraphs: entry.more,
    faqs: entry.faqs,
    projects: entry.projects || [],
    finalCta: {
      heading: `Planning work in ${entry.name}?`,
      text: `Apollo Builders works from Clayton across Melbourne's south and south-east, including ${entry.name}. The first step is a look at the house and a straight conversation about renovation, extension or a new build.`,
      label: "Contact Apollo Builders",
      link: "/contact-us/",
    },
    sections: [
      {
        eyebrow: "The houses",
        title: `Housing in ${entry.name}`,
        paragraphs: entry.housing,
      },
      {
        eyebrow: "The work",
        title: `Typical projects in ${entry.name}`,
        paragraphs: entry.workIntro,
        bullets: entry.work,
        cta: quote,
      },
      {
        eyebrow: entry.council,
        title: `Planning notes for ${entry.name}`,
        paragraphs: entry.planning,
        note: "This is general guidance, not a planning opinion on your block. Check the property on VicPlan, then talk to the council if an overlay is listed.",
      },
    ],
  };
}

const bentleighEastProject = {
  slug: "bentleigh-east-renovation",
  label: "Bentleigh East renovation — kitchen, bathroom and living areas",
};
const berwickProject = {
  slug: "berwick-new-build",
  label: "Berwick new home build",
};
const clydeProject = {
  slug: "clyde-new-build",
  label: "Clyde new home build",
};
const endeavourProject = {
  slug: "endeavour-hills-renovation",
  label: "Endeavour Hills renovation with a new kitchen, bathroom and alfresco",
};

export const suburbAdditions = {
  brighton: build({
    name: "Brighton",
    postcode: "3186",
    council: "Bayside City Council",
    meta: "Renovations, extensions and new homes in Brighton, VIC 3186. Apollo Builders works with Bayside homeowners on fixed-scope residential projects. Call 0422 339 622.",
    intro: "Brighton is a bayside suburb about 11 kilometres from the Melbourne CBD, in the City of Bayside. Houses here range from Victorian and Edwardian homes near Middle Brighton to interwar bungalows and later rebuilds closer to the beach.",
    more: [
      "Land values are high, so many owners improve or replace the house they already have rather than move. The useful question is whether the existing structure, ceiling height and street character can take the brief.",
      "Apollo Builders' studio is in Clayton. Brighton is a regular part of the south-of-the-Yarra work we do, alongside Hampton, Sandringham and the Glen Eira suburbs.",
    ],
    housing: [
      "Street by street, Brighton is not one housing type. Church Street and the Middle Brighton streets still have a lot of period houses. Further towards the Esplanade, later homes and rebuilds sit on wide blocks.",
      "A renovation here often means keeping a composed street front and rebuilding the back of the house for a kitchen, meals and a proper link to the garden. A knockdown rebuild is the other path when the existing house cannot carry a second storey or a new plan.",
    ],
    workIntro: [
      "The projects that come up most often are full renovations of period and interwar houses, kitchen and bathroom replacements, and new homes on established lots.",
    ],
    work: [
      "Rear extensions that open a closed plan",
      "Kitchens and bathrooms in houses that have not been touched for decades",
      "Second-storey additions where the structure and the planning controls allow it",
      "New homes on lots where a rebuild is the honest answer",
    ],
    planning: [
      "Bayside City Council administers the Bayside Planning Scheme. Much of Brighton is in a residential zone, and parts of the suburb — particularly around Middle Brighton, New Street and Bay Street — are affected by heritage controls.",
      "A heritage or neighbourhood character overlay can mean a planning permit for demolition, a first-floor addition or changes that are visible from the street, as well as the usual building permit. The overlay map for the individual property is the document that matters.",
    ],
    faqs: [
      { q: "Do Brighton renovations need a planning permit?", a: "Sometimes. If the property is in a heritage or neighbourhood character overlay, demolition and visible alterations often need a planning permit from Bayside City Council as well as a building permit. Check the address on VicPlan." },
      { q: "Can you keep the front of a period house and rebuild the back?", a: "That is a common Brighton brief. Whether it is the right build depends on the structure, the planning controls and how much of the house you actually want to keep." },
      { q: "Does Apollo Builders work in Brighton?", a: "Yes. We are based in Clayton and take residential projects across Melbourne's south and south-east, including Brighton." },
      { q: "Is a knockdown rebuild common in Brighton?", a: "It is, on lots where the existing house will not support the plan. It is not automatic. The first visit is about which path the property supports." },
    ],
    projects: [bentleighEastProject],
  }),
  "bentleigh-east": build({
    name: "Bentleigh East",
    postcode: "3165",
    council: "City of Glen Eira",
    meta: "Home renovations, extensions and new builds in Bentleigh East, VIC 3165. Apollo Builders has completed a full renovation in the suburb. Call 0422 339 622.",
    intro: "Bentleigh East is a family suburb in the City of Glen Eira, about 14 kilometres south-east of the CBD. Centre Road, the schools and the trip toward the bay are why people stay and renovate rather than sell.",
    more: [
      "The typical house is a 1950s to 1970s cream-brick or weatherboard home on a regular suburban block, often with a small original kitchen, one tired bathroom and living rooms that do not connect.",
      "Apollo Builders has completed a full home renovation in Bentleigh East, including the kitchen, bathroom and living areas. That project is a fair picture of the work we do in Glen Eira.",
    ],
    housing: [
      "Most blocks are in the order of a standard suburban lot, which is enough for a rear extension or a considered knockdown rebuild, and sometimes tight for a large two-storey addition without a proper setback design.",
      "Owners usually want the kitchen, meals and living areas as one room, a second bathroom, and a garden they can actually use. The existing brick shell is often sound enough to renovate rather than demolish.",
    ],
    workIntro: ["The usual Bentleigh East brief is a full internal renovation, sometimes with a rear extension, and sometimes a new home on the same block."],
    work: [
      "Opening a compartmentalised ground floor",
      "A new kitchen and a rebuilt bathroom in the one project",
      "Rear extensions for family living",
      "Knockdown rebuilds where the existing plan is not worth saving",
    ],
    planning: [
      "Glen Eira Council administers the Glen Eira Planning Scheme. Residential streets are generally in a General Residential Zone or a Neighbourhood Residential Zone, and some streets have neighbourhood character controls.",
      "A single house renovation often needs a building permit only. A second storey, a large extension or demolition of a house under an overlay can need a planning permit. The property report tells you which.",
    ],
    faqs: [
      { q: "Have you built in Bentleigh East?", a: "Yes. The Bentleigh East renovation in our projects included a new kitchen, a new bathroom and reworked living areas." },
      { q: "Who is the council?", a: "The City of Glen Eira." },
      { q: "Do I need a planning permit to renovate?", a: "Not always. Internal work and many ground-floor alterations need a building permit. Planning permission depends on the zone, any overlay, and how much you are changing the outside of the house." },
      { q: "Can we stay in the house?", a: "For a kitchen or bathroom, sometimes. For a full renovation that opens the plan, most families move out for the construction period. We talk about that before the contract." },
    ],
    projects: [bentleighEastProject],
  }),
  berwick: build({
    name: "Berwick",
    postcode: "3806",
    council: "City of Casey",
    meta: "New homes, extensions and renovations in Berwick, VIC 3806, in the City of Casey. Apollo Builders has built a new home in Berwick. Call 0422 339 622.",
    intro: "Berwick sits in the City of Casey, around the old village at High Street and the newer housing that spread out along Clyde Road. It is further from Clayton than Bentleigh, and it is a place where we both renovate older family houses and build new ones.",
    more: [
      "Apollo Builders' Berwick new home is a two-storey family house. It is the right reference if you are comparing a new build in this part of Casey with a renovation of an existing house.",
      "The village streets and the hillside edges are a different planning problem from the flat residential estates. Heritage controls around the old village, and vegetation or bushfire controls on some edges, are why a VicPlan check comes before a design.",
    ],
    housing: [
      "Near Old Berwick there are older cottages and established gardens. Further out, the stock is large brick family homes from the 1980s onward, plus newer two-storey houses.",
      "A renovation here is often a kitchen, living and alfresco upgrade of a house that is structurally fine. A new build is the brief when the family wants a different plan entirely.",
    ],
    workIntro: ["We take new homes, extensions and renovations in Berwick. The Berwick project in our portfolio is a new build, not a renovation."],
    work: [
      "New family homes on existing lots",
      "Knockdown rebuilds",
      "Kitchen and living renovations of 1980s and 1990s houses",
      "Decks, pergolas and alfresco rooms",
    ],
    planning: [
      "The City of Casey runs the Casey Planning Scheme. The Berwick Village area has heritage controls. Parts of the hills can have bushfire or vegetation controls. Most ordinary residential lots are in a general residential zone.",
      "A new house on a lot that already has a dwelling is often a building-permit matter unless an overlay says otherwise. Do not assume that from the street. The planning property report is the check.",
    ],
    faqs: [
      { q: "Have you built in Berwick?", a: "Yes. There is a Berwick new home in our projects." },
      { q: "Which council approves planning applications?", a: "The City of Casey." },
      { q: "Is Berwick only new estates?", a: "No. The old village and the established streets are a different kind of house from the newer estates toward Clyde." },
      { q: "Do you renovate as well as build new homes there?", a: "Yes. Both are part of the work we do across Casey." },
    ],
    projects: [berwickProject, clydeProject],
  }),
  clyde: build({
    name: "Clyde",
    postcode: "3978",
    council: "City of Casey",
    meta: "Custom new homes and later alterations in Clyde, VIC 3978. Apollo Builders has completed a new home in Clyde. Call 0422 339 622.",
    intro: "Clyde is a growth suburb in the City of Casey, about 48 kilometres south-east of Melbourne. Most of the housing is recent estate housing, built under precinct structure plans and, often, an estate design guideline as well as the planning scheme.",
    more: [
      "Apollo Builders has completed a new home in Clyde. Owners who come to us there usually want a house that is designed for their lot, rather than a repeated estate plan.",
      "As the earliest estates age, alterations and extensions will become more common. The current work is still mostly new houses.",
    ],
    housing: [
      "Blocks are often smaller than the old suburban lot in Glen Eira or Bayside, and estate rules can control facade, setbacks and fencing on top of the council rules.",
      "A custom home still has to fit the precinct structure plan, the zone and any developer guideline. That is a documentation job, not a reason to avoid a proper design.",
    ],
    workIntro: ["The Clyde work we are set up for is a new home on a lot the owner already holds, including houses that replace an earlier dwelling."],
    work: [
      "Custom new homes",
      "Houses designed around a particular lot rather than a volume plan",
      "Later extensions as older Clyde houses need another bedroom or a bigger living area",
    ],
    planning: [
      "Most Clyde land is managed by the City of Casey under precinct structure plans and, depending on the estate, an Urban Growth Zone or a general residential zone.",
      "Developer design guidelines are private rules of the estate. They are not the same thing as a planning permit, and you can be asked to satisfy both.",
    ],
    faqs: [
      { q: "Have you built in Clyde?", a: "Yes. The Clyde new home is in our projects." },
      { q: "Who is the council?", a: "The City of Casey." },
      { q: "Can you build a one-off house in an estate?", a: "Yes, if the lot, the planning controls and any estate guideline allow the design. We read those before we draw." },
      { q: "Do you only build new homes in Clyde?", a: "New homes are the main brief. We also look at alterations when an earlier house needs more room." },
    ],
    projects: [clydeProject, berwickProject],
  }),
  hampton: build({
    name: "Hampton",
    postcode: "3188",
    council: "Bayside City Council",
    meta: "Renovations, extensions and new homes in Hampton, VIC 3188, for Bayside City Council. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Hampton sits on the bay between Brighton and Sandringham, about 14 kilometres from the CBD. Hampton Street is the village. The houses are a mix of Californian bungalows, Edwardian and interwar homes, and later brick houses.",
    more: [
      "The usual job is a renovation that keeps a tidy front and rebuilds the living part of the house, or a new house where the existing one will not take the plan.",
      "We work across Bayside from our Clayton studio, with Hampton alongside Brighton and Sandringham.",
    ],
    housing: [
      "Bungalows and interwar houses often have good bones and a plan that stops at a small kitchen. Brick houses from the 1960s and 1970s are more often a full internal renovation.",
      "East-west streets with a rear garden are the ones that suit a rear extension. A second storey depends on the structure and on whether an overlay limits what can be seen from the street.",
    ],
    workIntro: ["Hampton briefs are usually renovations first, then extensions, then the occasional new home."],
    work: [
      "Kitchen and bathroom renovations in bungalows and Edwardian houses",
      "Rear extensions with a proper indoor-outdoor connection",
      "Full renovations that keep the street front",
      "New homes where a rebuild is the better build",
    ],
    planning: [
      "Bayside City Council is the planning authority. Parts of Hampton are in heritage or neighbourhood character overlays, in the same way parts of Brighton are.",
      "Coastal proximity does not by itself mean a flood overlay, but some lower sites do have one. The property report is the way to know.",
    ],
    faqs: [
      { q: "Which council is Hampton in?", a: "Bayside City Council." },
      { q: "Are Hampton houses mostly heritage listed?", a: "No. Some streets and precincts are. Many houses are not. The overlay is specific to the property." },
      { q: "What renovation is most common?", a: "A new kitchen and living area, often with a bathroom, in a bungalow or interwar house." },
      { q: "Do you cover Hampton from Clayton?", a: "Yes. Hampton is within the south and south-east area we take work in." },
    ],
    projects: [bentleighEastProject],
  }),
  mentone: build({
    name: "Mentone",
    postcode: "3194",
    council: "City of Kingston",
    meta: "Home renovations, kitchens, bathrooms and extensions in Mentone, VIC 3194. City of Kingston. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Mentone is a bayside suburb in the City of Kingston, about 21 kilometres south-east of the CBD, with the village, the station and the beach within a short distance of each other.",
    more: [
      "The housing is older than the Casey estates: interwar bungalows, post-war weatherboards and 1970s brick veneers. The work is mostly renovation and extension, not greenfield building.",
      "Mentone is a straightforward trip from our Clayton studio, closer than Brighton and well within the area we already work.",
    ],
    housing: [
      "Brick-veneer family houses with a closed kitchen are the renovation we see most. Bungalows need a lighter hand if the owner wants the original front rooms kept.",
      "Second-storey additions come up when a family needs bedrooms without giving up the backyard. They need a structural check of the existing house first.",
    ],
    workIntro: ["Mentone projects are renovations, kitchens, bathrooms and extensions of existing houses."],
    work: [
      "Full renovations of brick-veneer houses",
      "Kitchens opened to the living area",
      "Bathrooms and ensuites",
      "Second-storey additions where the house can carry them",
    ],
    planning: [
      "The City of Kingston administers Mentone. Some streets have neighbourhood character controls. Lower land near the bay and the creek system can be in a special building overlay for flooding.",
      "A renovation that stays inside the existing volume is often a building permit. Extending toward a boundary or going up a storey needs the zone setbacks checked, and an overlay checked, before anyone promises a planning outcome.",
    ],
    faqs: [
      { q: "Which council covers Mentone?", a: "The City of Kingston." },
      { q: "Is flooding a real issue?", a: "It can be, on specific lower sites. It is an overlay question, not a suburb-wide rule. VicPlan shows it for the address." },
      { q: "Do you renovate weatherboard houses there?", a: "Yes, where the structure is sound. Some are better rebuilt. We say which after we have seen the house." },
      { q: "How far is Mentone from your studio?", a: "Our studio is in Clayton. Mentone is in the southern part of the area we cover." },
    ],
    projects: [bentleighEastProject],
  }),
  cheltenham: build({
    name: "Cheltenham",
    postcode: "3192",
    council: "City of Kingston",
    meta: "Renovations and extensions in Cheltenham, VIC 3192. Most of the suburb is in the City of Kingston. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Cheltenham sits on the Frankston line around the Southland shopping centre, about 19 kilometres south-east of the CBD. Residential streets are mostly post-war weatherboard and brick, with townhouses on some main-road sites.",
    more: [
      "Most of Cheltenham is in the City of Kingston. A portion toward the north is in Bayside. The planning scheme that applies is the one on the property report, not the one you assume from the suburb name.",
      "From Clayton, Cheltenham is a short drive. The houses that need work are the older family homes with a small kitchen and a single bathroom, not the new townhouses.",
    ],
    housing: [
      "Weatherboard and brick houses from the 1950s to the 1970s are the renovation stock. Kitchens are often still in a separate room. Bathrooms are original.",
      "Townhouse sites are a different project. We are set up for houses: renovations, extensions and new homes, not multi-unit development.",
    ],
    workIntro: ["The Cheltenham work that fits us is the renovation and extension of an existing house."],
    work: [
      "Kitchen and living renovations",
      "Bathroom replacements",
      "Rear extensions",
      "Full renovations of post-war houses",
    ],
    planning: [
      "Confirm the council on VicPlan. For most Cheltenham addresses it is Kingston. If the site is in the Bayside portion, Bayside's scheme applies.",
      "Southland's commercial zoning does not describe the residential streets. A house renovation is assessed under the residential zone and any overlay on that lot.",
    ],
    faqs: [
      { q: "Is Cheltenham in Kingston or Bayside?", a: "Most of it is in the City of Kingston. Some addresses are in Bayside. The property report settles it." },
      { q: "What do people renovate?", a: "Post-war houses: the kitchen, the bathroom and often the link between the house and the backyard." },
      { q: "Do you build townhouses?", a: "Our work is houses — renovations, extensions and new homes — not multi-unit projects." },
      { q: "Do you cover Cheltenham?", a: "Yes. It is close to our Clayton studio." },
    ],
    projects: [bentleighEastProject],
  }),
  "glen-waverley": build({
    name: "Glen Waverley",
    postcode: "3150",
    council: "City of Monash",
    meta: "Renovations, extensions and new homes in Glen Waverley, VIC 3150, in the City of Monash. Apollo Builders is based in nearby Clayton. Call 0422 339 622.",
    intro: "Glen Waverley is a City of Monash suburb built around The Glen, the station and a large stock of 1960s and 1970s family houses. It is one of the closest established suburbs to our Clayton studio.",
    more: [
      "Owners here often have a brick house that is structurally fine and planned as a set of separate rooms. The brief is to make it work as a family house: kitchen, living, a second bathroom, sometimes another bedroom upstairs.",
      "Monash is also the council for Clayton, Mount Waverley, Oakleigh and Mulgrave, so the planning scheme is one we read often.",
    ],
    housing: [
      "Brick veneer and brick houses on conventional lots are the majority. Some streets have seen knockdown rebuilds and two-storey houses. The original houses still dominate.",
      "A second storey is a frequent question. It depends on the footings, the spans and the setbacks, not on a suburb-wide rule.",
    ],
    workIntro: ["Glen Waverley briefs are renovations, second-storey additions and, where the house is not worth keeping, a new home."],
    work: [
      "Full renovations of 1960s and 1970s brick houses",
      "Second-storey extensions",
      "Kitchens opened to living areas",
      "New homes on established lots",
    ],
    planning: [
      "The City of Monash administers the Monash Planning Scheme. Residential land is typically in a general residential zone. Some sites have a vegetation, design or other overlay.",
      "Monash has spent years on neighbourhood character and garden-city provisions. A two-storey house or a large extension needs those standards read for the zone, not copied from a house three streets away.",
    ],
    faqs: [
      { q: "Which council is Glen Waverley?", a: "The City of Monash, the same council as our Clayton studio." },
      { q: "Are second-storey extensions common?", a: "They are a common request. Whether the house can take one is a structural and planning question we answer after a site visit." },
      { q: "Do I need a planning permit?", a: "Often a building permit is enough for work inside the house. Going up or extending significantly can need planning permission. VicPlan is the first check." },
      { q: "How close are you?", a: "Clayton and Glen Waverley share the City of Monash. The studio is a short drive away." },
    ],
    projects: [bentleighEastProject],
  }),
  oakleigh: build({
    name: "Oakleigh",
    postcode: "3166",
    council: "City of Monash",
    meta: "Renovations and extensions in Oakleigh, VIC 3166, a few minutes from Apollo Builders' Clayton studio. City of Monash. Call 0422 339 622.",
    intro: "Oakleigh is one of the closest suburbs to our studio at Clayton Road. It is in the City of Monash, on the Cranbourne and Pakenham lines, with a town centre on Atherton Road and a lot of post-war brick and weatherboard houses behind it.",
    more: [
      "Because we are based next door in Clayton, Oakleigh is a natural place for a renovation, an extension or a new home. We are not a volume builder for the shopping-strip apartments.",
      "The residential streets are the work: houses with a dated kitchen, a single bathroom and a backyard that does not connect to the living room.",
    ],
    housing: [
      "Oakleigh's houses are mostly post-war. Brick veneer and weatherboard sit on modest lots. Some corner sites have been redeveloped. The streets nearest the station have more units.",
      "A renovation can usually keep the front rooms and rebuild the back. A full rebuild is for houses with stumps, low ceilings or a plan that would cost more to alter than to replace.",
    ],
    workIntro: ["From Clayton, Oakleigh renovations and extensions are everyday travel, not a special trip."],
    work: [
      "Kitchen and bathroom renovations",
      "Rear extensions",
      "Full home renovations",
      "New homes on lots where the house is at the end of its life",
    ],
    planning: [
      "The City of Monash is the planning authority, as it is for Clayton. Most houses are in a residential zone. Overlays vary by street.",
      "Work near the activity centre can sit under different built-form rules from a quiet residential street. The address, not the suburb slogan, decides.",
    ],
    faqs: [
      { q: "How close is Oakleigh to Apollo Builders?", a: "Our studio is at Ste 3/325B Clayton Road, Clayton. Oakleigh is the next suburb." },
      { q: "Which council?", a: "City of Monash." },
      { q: "What housing are you renovating there?", a: "Post-war brick and weatherboard houses, not shop-top apartments." },
      { q: "Do you need a planning permit for a new kitchen?", a: "A kitchen replacement inside the house is usually a building permit. Structural changes and extensions are a separate question." },
    ],
    projects: [bentleighEastProject],
  }),
  "mount-waverley": build({
    name: "Mount Waverley",
    postcode: "3149",
    council: "City of Monash",
    meta: "Renovations, second-storey extensions and new homes in Mount Waverley, VIC 3149. City of Monash. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Mount Waverley is a City of Monash suburb known for its schools and its 1960s and 1970s family houses. Mount Waverley and Syndal stations sit on the Glen Waverley line.",
    more: [
      "The houses are similar to Glen Waverley: brick family homes with separated rooms. Families renovate them to stay in the school zone.",
      "We are in Clayton, in the same council area, and Mount Waverley is part of the Monash work we take.",
    ],
    housing: [
      "Brick veneer on a standard lot is the typical starting point. Driveways and garages are often original. Kitchens are boxed off from the family room.",
      "Some streets have already been rebuilt with two-storey houses. Next door, the original house is often still there and is a renovation, not a teardown.",
    ],
    workIntro: ["Mount Waverley projects are renovations and extensions of family houses, including second storeys where the structure allows."],
    work: [
      "Full internal renovations",
      "Second-storey bedroom additions",
      "Kitchens and extra bathrooms",
      "Knockdown rebuilds when the brief no longer fits the house",
    ],
    planning: [
      "City of Monash. The residential zones and Monash's neighbourhood and garden provisions are the rules for a second storey or a large extension.",
      "A planning permit is not automatic and it is not never required. The zone schedule and any overlay on the lot decide, together with how far you are changing the building.",
    ],
    faqs: [
      { q: "Which council approves Mount Waverley applications?", a: "The City of Monash." },
      { q: "Why do people renovate instead of move?", a: "Schools and a settled street are the usual reason. The house is the thing that no longer fits." },
      { q: "Can every brick house take a second storey?", a: "No. Footings and wall construction have to be checked. Some houses are cheaper to rebuild." },
      { q: "Is Mount Waverley in your area?", a: "Yes. It is in Monash, with our studio in Clayton." },
    ],
    projects: [bentleighEastProject],
  }),
  moorabbin: build({
    name: "Moorabbin",
    postcode: "3189",
    council: "City of Kingston",
    meta: "House renovations and extensions in Moorabbin, VIC 3189. City of Kingston, next to Bentleigh East. Apollo Builders. Call 0422 339 622.",
    intro: "Moorabbin is a City of Kingston suburb on the Frankston line, between Bentleigh East and Cheltenham. South Road and the industrial area sit alongside ordinary residential streets of post-war houses.",
    more: [
      "The houses we are interested in are the family homes off the industrial strips: weatherboard and brick, one bathroom, a kitchen in its own room.",
      "Bentleigh East, where we have completed a full renovation, is the next suburb. Moorabbin is the same era of house.",
    ],
    housing: [
      "Post-war weatherboard and cream brick on modest blocks. Some streets have been replaced with units. The remaining houses are straightforward renovation projects if the frame is sound.",
      "Blocks are often smaller than Brighton or Hampton, so a rear extension has to be drawn to the setbacks, not stretched until it fills the yard.",
    ],
    workIntro: ["Moorabbin work is renovations and modest extensions of existing houses."],
    work: [
      "Kitchen and living renovations",
      "Bathroom replacements",
      "Rear extensions sized to the block",
      "Full renovations of post-war houses",
    ],
    planning: [
      "The City of Kingston is the council for Moorabbin addresses. Industrial zones along the main roads are not the zoning of the residential streets.",
      "Check the zone and overlays for the house itself. A building permit covers much of an internal renovation. Extensions toward a boundary need the siting rules checked.",
    ],
    faqs: [
      { q: "Which council is Moorabbin?", a: "The City of Kingston." },
      { q: "Is Moorabbin near a project you have finished?", a: "Bentleigh East is the neighbouring suburb. Our Bentleigh East renovation is the closest completed project to show." },
      { q: "Do you renovate weatherboards?", a: "Yes, when the structure is worth keeping." },
      { q: "Are you based nearby?", a: "Yes. The studio is in Clayton." },
    ],
    projects: [bentleighEastProject],
  }),
  mordialloc: build({
    name: "Mordialloc",
    postcode: "3195",
    council: "City of Kingston",
    meta: "Renovations and extensions in Mordialloc, VIC 3195, on Port Phillip Bay. City of Kingston. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Mordialloc is a bayside suburb in the City of Kingston, at the mouth of Mordialloc Creek, with the station and the shopping strip on Main Street and the beach a short walk away.",
    more: [
      "Houses range from interwar homes near the village to post-war houses further back, and newer homes on some rebuilt sites. The creek and the foreshore matter for planning on the lower land.",
      "We already list Mordialloc among the suburbs we travel to. This page sets out the kind of house and the council, not a promise about a particular overlay.",
    ],
    housing: [
      "Village streets have smaller, older houses. Further from the creek, family houses are larger and more often a renovation than a rebuild.",
      "Indoor-outdoor living is a practical brief here because the blocks that have a garden are the reason people stay.",
    ],
    workIntro: ["Mordialloc projects are renovations, kitchens, bathrooms and extensions, with a new home where the existing house cannot be kept."],
    work: [
      "Renovations of older village houses",
      "Kitchen and bathroom upgrades",
      "Extensions to family houses off the creek",
      "New homes on individual lots",
    ],
    planning: [
      "City of Kingston. Land near the creek and the foreshore can be affected by flooding overlays. Many residential streets are not.",
      "A planning permit depends on the overlay and the scale of the work. Ask VicPlan for the address before you design a ground-floor extension on low land.",
    ],
    faqs: [
      { q: "Which council?", a: "The City of Kingston." },
      { q: "Does every Mordialloc house have a flood overlay?", a: "No. It is a site-by-site matter, more relevant near the creek and the foreshore." },
      { q: "What work do you do there?", a: "Renovations, extensions and new homes for houses, not commercial fit-outs on Main Street." },
      { q: "Do you travel to Mordialloc?", a: "Yes. It is one of the bayside suburbs in our south and south-east area." },
    ],
    projects: [bentleighEastProject],
  }),
  parkdale: build({
    name: "Parkdale",
    postcode: "3195",
    council: "City of Kingston",
    meta: "House renovations and extensions in Parkdale, VIC 3195, between Mentone and Mordialloc. City of Kingston. Call 0422 339 622.",
    intro: "Parkdale sits on the Frankston line between Mentone and Mordialloc, in the City of Kingston. It is a residential suburb of post-war and later family houses, with the beach at the end of the east-west streets.",
    more: [
      "The houses are similar to Mentone's: brick and weatherboard family homes that need a new kitchen, another bathroom and a living area that faces the garden.",
      "Parkdale is in the same council as Mentone and Mordialloc, and it is part of the same southern run from our Clayton studio.",
    ],
    housing: [
      "Single-storey post-war houses are the common starting point. Some have already had a small rear addition that now needs to be done properly.",
      "Second storeys appear where a family wants bedrooms without losing the backyard. They are not a default. The existing roof framing and footings decide.",
    ],
    workIntro: ["Parkdale work is renovations and extensions of family houses."],
    work: [
      "Kitchens and living areas",
      "Bathrooms",
      "Rear extensions replacing an old lean-to",
      "Full renovations",
    ],
    planning: [
      "City of Kingston. Residential zoning covers the house streets. Overlay coverage is uneven, including character and drainage controls on some sites.",
      "Replacing a small rear addition is often simpler than a first-floor addition, and it can still need a building permit and a siting check.",
    ],
    faqs: [
      { q: "Which council is Parkdale in?", a: "The City of Kingston." },
      { q: "How is Parkdale different from Mentone?", a: "It is the next suburb south, with the same era of family housing and the same council. The beach streets feel different from the shops at Mentone, but the building work is similar." },
      { q: "What is the usual project?", a: "A kitchen, living area and bathroom renovation, sometimes with the old rear addition rebuilt." },
      { q: "Do you cover Parkdale?", a: "Yes, as part of the Kingston suburbs we work in." },
    ],
    projects: [bentleighEastProject],
  }),
  sandringham: build({
    name: "Sandringham",
    postcode: "3191",
    council: "Bayside City Council",
    meta: "Renovations, extensions and new homes in Sandringham, VIC 3191. Bayside City Council. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Sandringham is a bayside suburb in the City of Bayside, between Hampton and Black Rock, with the station, the village and the beach as the landmarks.",
    more: [
      "Houses include period and interwar homes, brick family houses and later rebuilds. As in the rest of Bayside, the choice is often between a careful renovation and a new house.",
      "We treat Sandringham with Hampton and Brighton: south-of-the-Yarra residential work, travelled from Clayton.",
    ],
    housing: [
      "Village and beach streets have a mix of older houses on good gardens. A renovation that respects the front and rebuilds the back is a better fit for some of them than a full demolition.",
      "Where an overlay protects the look of the street, the design has to deal with that before it deals with the kitchen.",
    ],
    workIntro: ["Sandringham briefs are renovations, extensions and the occasional new home."],
    work: [
      "Renovations of period and interwar houses",
      "Rear extensions",
      "Kitchens and bathrooms",
      "New homes where a rebuild is justified",
    ],
    planning: [
      "Bayside City Council. Heritage and neighbourhood character overlays apply to parts of the suburb, not to every house.",
      "Demolition of a house in a heritage overlay is a planning application, not a phone call. Check the address.",
    ],
    faqs: [
      { q: "Which council?", a: "Bayside City Council." },
      { q: "Is Sandringham the same planning scheme as Brighton?", a: "Yes, the Bayside Planning Scheme. The overlays on the two suburbs are not identical. The property report is specific." },
      { q: "What projects do you take?", a: "House renovations, extensions and new homes." },
      { q: "Do you have a Sandringham project to show?", a: "Not a project located in Sandringham. The closest published renovation to talk through is our Bentleigh East project, which is a full home renovation of a similar kind." },
    ],
    projects: [bentleighEastProject],
  }),
  springvale: build({
    name: "Springvale",
    postcode: "3171",
    council: "City of Greater Dandenong",
    meta: "House renovations and extensions in Springvale, VIC 3171. City of Greater Dandenong, near Clayton. Apollo Builders. Call 0422 339 622.",
    intro: "Springvale is in the City of Greater Dandenong, south of Clayton along Springvale Road, with the station and the shopping centre at its middle. The residential streets are post-war houses and later brick homes.",
    more: [
      "It is one of the closest Greater Dandenong suburbs to our Clayton studio. The work is house renovation and extension, not shop fit-outs on Springvale Road.",
      "Houses are often modest in size. An extension has to earn its space. A renovation of the kitchen and bathroom is sometimes the whole brief, and that is a complete project.",
    ],
    housing: [
      "Weatherboard and brick houses from the post-war decades, some already altered, on lots that are smaller than Glen Waverley. Units have replaced houses on some streets.",
      "Where a weatherboard house is still sound, a renovation is realistic. Where it is not, we say so.",
    ],
    workIntro: ["Springvale projects are renovations and small-to-medium extensions of existing houses."],
    work: [
      "Kitchen and bathroom renovations",
      "Rear extensions",
      "Full renovations of post-war houses",
      "New homes on single lots",
    ],
    planning: [
      "The City of Greater Dandenong is the council. Residential zones cover the house streets. The activity centre has its own built-form rules and is not the rule for a house two streets back.",
      "Check overlays, including any inundation overlay, on the property report.",
    ],
    faqs: [
      { q: "Which council is Springvale?", a: "The City of Greater Dandenong." },
      { q: "How near is your studio?", a: "Clayton is the next major suburb to the north. Springvale Road is a direct route." },
      { q: "Do you fit out shops?", a: "No. We renovate and build houses." },
      { q: "What is a realistic project?", a: "A kitchen, bathroom and living renovation, or an extension if the block can take it." },
    ],
    projects: [endeavourProject],
  }),
  dandenong: build({
    name: "Dandenong",
    postcode: "3175",
    council: "City of Greater Dandenong",
    meta: "House renovations and new homes in Dandenong, VIC 3175. City of Greater Dandenong. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Dandenong is the main centre of the City of Greater Dandenong, with an activity centre, the station, and residential streets of older weatherboard and brick houses around it.",
    more: [
      "The house work is in those residential streets, not in the commercial centre. Many houses are post-war and have had little structural change.",
      "Endeavour Hills, where we have renovated a family home, is the next suburb east. That project is the nearest completed job we can walk you through.",
    ],
    housing: [
      "Weatherboard cottages and brick houses on suburban lots, plus newer infill. The older houses often need a kitchen, a bathroom and a living area that is not a corridor.",
      "Some sites are small. An extension has to be designed to the yard you actually have.",
    ],
    workIntro: ["Dandenong house projects are renovations, extensions and the occasional new home on a single lot."],
    work: [
      "Full renovations of older houses",
      "Kitchens and bathrooms",
      "Rear extensions",
      "New homes replacing a house that is not worth altering",
    ],
    planning: [
      "City of Greater Dandenong. The activity centre has detailed planning rules. A residential street is assessed under its own zone and overlays.",
      "Do not design from a neighbouring suburb's rules. Dandenong and Endeavour Hills are different councils: Greater Dandenong and Casey.",
    ],
    faqs: [
      { q: "Which council?", a: "The City of Greater Dandenong. Endeavour Hills, next door, is in the City of Casey." },
      { q: "Do you have a Dandenong project?", a: "Not one located in Dandenong. The Endeavour Hills renovation is the nearby project we can show." },
      { q: "What houses do you renovate?", a: "Older weatherboard and brick family houses." },
      { q: "Do you work in the central activities district?", a: "We build and renovate houses, not commercial buildings in the activity centre." },
    ],
    projects: [endeavourProject],
  }),
  keysborough: build({
    name: "Keysborough",
    postcode: "3173",
    council: "City of Greater Dandenong",
    meta: "Renovations, extensions and new homes in Keysborough, VIC 3173. City of Greater Dandenong. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Keysborough is a City of Greater Dandenong suburb south of Springvale, with older residential pockets and later housing estates, and industrial land along the southern edge.",
    more: [
      "The useful distinction is between the established houses, which are renovation and extension work, and the newer estates, which are more often a new home or a later alteration.",
      "Endeavour Hills is nearby to the east, in Casey. Our Endeavour Hills renovation is the project we can show from this part of the south-east.",
    ],
    housing: [
      "Established streets have brick family homes from the 1970s and 1980s. Estate areas are newer and more often two-storey. Lot sizes vary sharply between the two.",
      "A 1970s house with a closed plan is a renovation. A new estate house that is only a few years old is usually not.",
    ],
    workIntro: ["Keysborough briefs split between renovating established houses and building on individual lots."],
    work: [
      "Renovations of 1970s and 1980s houses",
      "Extensions and alfresco areas",
      "New homes on private lots",
      "Kitchen and bathroom replacements",
    ],
    planning: [
      "City of Greater Dandenong. Residential zones differ between the older grid and the later estates. Industrial zones along the south are not house sites.",
      "Estate design rules can apply on top of the planning scheme in the newer areas, as they do in parts of Casey.",
    ],
    faqs: [
      { q: "Which council is Keysborough?", a: "The City of Greater Dandenong." },
      { q: "Do you renovate new estate houses?", a: "Rarely. The established houses are the renovation work. A new home is a different brief." },
      { q: "What nearby project can you show?", a: "The Endeavour Hills renovation, in the next municipality." },
      { q: "Is Keysborough in your travel area?", a: "Yes. It is south of our Clayton studio, in the south-east." },
    ],
    projects: [endeavourProject],
  }),
  "narre-warren": build({
    name: "Narre Warren",
    postcode: "3805",
    council: "City of Casey",
    meta: "New homes, extensions and renovations in Narre Warren, VIC 3805. City of Casey, between Dandenong and Berwick. Call 0422 339 622.",
    intro: "Narre Warren is a City of Casey suburb on the way from Dandenong to Berwick, with Fountain Gate as the retail centre and a wide mix of family housing from the 1970s through to recent estates.",
    more: [
      "We have built a new home in neighbouring Berwick and renovated a house in Endeavour Hills. Narre Warren sits between those two kinds of south-east suburb.",
      "The brief is either a renovation of an older family house or a new home. We do not do volume estate packages.",
    ],
    housing: [
      "Brick family homes on suburban lots are the renovation stock. Newer areas are two-storey project homes. The older houses often have a formal lounge that nobody uses and a kitchen that is too small.",
      "Blocks are generally large enough for an alfresco extension. A second storey is possible on many of them and unnecessary on some.",
    ],
    workIntro: ["Narre Warren work is renovations of established houses, extensions, and new homes."],
    work: [
      "Kitchen and living renovations",
      "Alfresco and family-room extensions",
      "Full renovations",
      "New homes and knockdown rebuilds",
    ],
    planning: [
      "The City of Casey is the council, the same council as Berwick and Clyde. Residential zones cover the house areas.",
      "A renovation inside the house is usually a building permit. A second storey or a knockdown rebuild needs the zone standards and any overlay checked first.",
    ],
    faqs: [
      { q: "Which council?", a: "The City of Casey." },
      { q: "What Apollo project is closest?", a: "The Berwick new home, and the Endeavour Hills renovation. Neither is in Narre Warren. Both are in this part of the south-east." },
      { q: "Do you build estate packages?", a: "No. We design and build individual houses, and we renovate existing ones." },
      { q: "Can you extend a 1980s brick house?", a: "Often yes. We need to see the structure and the yard before we say how." },
    ],
    projects: [berwickProject, endeavourProject],
  }),
  mulgrave: build({
    name: "Mulgrave",
    postcode: "3170",
    council: "City of Monash",
    meta: "Renovations and extensions in Mulgrave, VIC 3170, in the City of Monash near Glen Waverley. Apollo Builders, Clayton. Call 0422 339 622.",
    intro: "Mulgrave is a City of Monash suburb east of Clayton and south of Glen Waverley, with Wellington Road and Springvale Road as the edges and Waverley Park as the landmark.",
    more: [
      "The houses are mostly 1970s to 1990s family homes, brick, with a plan that made sense when they were built and is now a series of separate rooms.",
      "Mulgrave is in the same council as our Clayton studio. It is local work.",
    ],
    housing: [
      "Two-storey and large single-storey brick houses on generous lots. Garages face the street. Living areas are often at the back and still cut off from the kitchen.",
      "These are renovation and extension houses more often than teardowns. The structure is usually capable. The plan is the problem.",
    ],
    workIntro: ["Mulgrave projects are renovations and extensions of late-twentieth-century family houses."],
    work: [
      "Opening the kitchen to the family room",
      "Bathroom and ensuite renovations",
      "Alfresco extensions",
      "Internal replanning without a full demolition",
    ],
    planning: [
      "City of Monash. The residential zones and Monash's design standards apply. Waverley Park has its own planning history and is not a template for a house in a residential street.",
      "Many internal renovations need a building permit and not a planning permit. An extension still has to meet siting rules.",
    ],
    faqs: [
      { q: "Which council is Mulgrave?", a: "The City of Monash." },
      { q: "What era are the houses?", a: "Mostly 1970s to 1990s brick family homes." },
      { q: "Is a knockdown the usual answer?", a: "No. Many of these houses are worth renovating. We will say if one is not." },
      { q: "How far from Clayton?", a: "Mulgrave is the next suburb east. It is local to the studio." },
    ],
    projects: [bentleighEastProject],
  }),
  carnegie: build({
    name: "Carnegie",
    postcode: "3163",
    council: "City of Glen Eira",
    meta: "Renovations and extensions in Carnegie, VIC 3163, in the City of Glen Eira near Bentleigh East. Apollo Builders. Call 0422 339 622.",
    intro: "Carnegie is a City of Glen Eira suburb on the Cranbourne and Pakenham lines, organised around Koornang Road. The streets are a mix of Edwardian and interwar houses, post-war homes, and newer apartments near the station.",
    more: [
      "The house work is in the residential streets: period cottages and later family homes, not the new apartments. Bentleigh East, where we have finished a full renovation, is the neighbouring suburb to the south-east.",
      "Glen Eira is the same council as Bentleigh and Bentleigh East, so the planning scheme is one we already use.",
    ],
    housing: [
      "Edwardian and interwar houses reward a renovation that keeps the front rooms. Post-war houses are more often opened up completely.",
      "Lots near the station can be small. An extension has to be drawn to the site, and a second storey is sometimes the only way to gain a bedroom.",
    ],
    workIntro: ["Carnegie projects are renovations and extensions of existing houses."],
    work: [
      "Renovations that keep a period front",
      "Kitchens and bathrooms",
      "Rear and first-floor extensions on small lots",
      "Full renovations of post-war houses",
    ],
    planning: [
      "City of Glen Eira. Residential zones, and on some streets neighbourhood character or heritage controls, are the planning issues.",
      "Apartment rules around the station do not apply to a house renovation in a residential street. Check the zone on the property report.",
    ],
    faqs: [
      { q: "Which council?", a: "The City of Glen Eira, the same council as Bentleigh East." },
      { q: "What nearby project can you show?", a: "Our Bentleigh East renovation, in the next suburb." },
      { q: "Do you renovate period houses?", a: "Yes, including projects that keep the street front and rebuild the back." },
      { q: "Do you build apartments?", a: "No. We renovate and build houses." },
    ],
    projects: [bentleighEastProject],
  }),
};

export const suburbSlugs = Object.keys(suburbAdditions);
