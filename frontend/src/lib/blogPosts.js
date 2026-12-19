// Homeowner guides. General Victorian building information.
// No Apollo prices. Statutory thresholds are described as something to confirm,
// because the figures already published elsewhere on the site can change.

const published = "2026-12-06";

function post(entry) {
  return {
    datePublished: published,
    dateModified: published,
    ...entry,
  };
}

export const blogPosts = {
  "kdr-or-renovate-melbourne": post({
    slug: "kdr-or-renovate-melbourne",
    title: "Knockdown rebuild or renovate in Melbourne",
    excerpt: "A practical way to decide whether to renovate the house you have or pull it down and build again. No prices, and no answer that fits every block.",
    image: "/images/apollo/drouin-new-build-9.jpg",
    alt: "Knockdown rebuild Melbourne — Apollo Builders new home build",
    links: [
      { to: "/knock-down-rebuild-melbourne/", label: "Knockdown rebuilds" },
      { to: "/home-renovations-melbourne/", label: "Home renovations" },
      { to: "/blog/knockdown-rebuild-melbourne/", label: "When a knockdown rebuild makes sense" },
      { to: "/our-projects/bentleigh-east-renovation/", label: "Bentleigh East renovation" },
    ],
    body: [
      { h: "Start with the house, not the preference", p: "Homeowners often arrive knowing which outcome they want: a renovation, because they like the street, or a new house, because the current one feels finished. The property decides which of those is a sensible build. Ceiling height, the condition of the frame or brick, how the rooms are arranged, and what the planning scheme allows on that lot all matter more than a general rule." },
      { h: "When a renovation is the straightforward path", p: "A house with sound structure and a plan that can be opened up is usually a renovation. That is the kind of project behind the Bentleigh East renovation in our work: the owners wanted to stay, and the house could take a new kitchen, a new bathroom and a more open living area. If most of the building can stay, rebuilding it is an expensive way to get a new kitchen." },
      { h: "When a new house is the honest path", p: "A knockdown rebuild comes into view when the existing house would need most of its structure replaced to deliver the brief. Low ceilings that cannot be lifted, a plan that fights the way you live, a frame that is no longer worth spending on, or a site where a new house is simply the cleaner build. Our existing guide on knockdown rebuilds sets out that process, including the point that planning overlays can require a permit before anything is demolished." },
      { h: "What we will not decide from a phone call", p: "Nobody can tell you which path is right from the suburb name. Brighton, Bentleigh East and Berwick do not share a housing type, and two houses in the same street can justify different answers. The first step we publish is a site visit and a brief, before a quote. If you already know you want a new house, the new-home and knockdown-rebuild pages describe that work. If you want to keep the house, start with home renovations." },
    ],
  }),
  "extension-or-move-melbourne": post({
    slug: "extension-or-move-melbourne",
    title: "Extend the house, or move?",
    excerpt: "The costs of moving are real, and so are the limits of an extension. How Melbourne households can think about staying put.",
    image: "/images/apollo/bentleigh-east-new-1-1-1024x627.jpg",
    alt: "Bentleigh East full home renovation — kitchen, bathroom and living transformation by Apollo Builders",
    links: [
      { to: "/house-extensions-melbourne/", label: "House extensions" },
      { to: "/second-storey-extensions-melbourne/", label: "Second-storey extensions" },
      { to: "/home-renovations-melbourne/", label: "Home renovations" },
      { to: "/suburbs/", label: "Suburbs we work in" },
    ],
    body: [
      { h: "Moving is not free just because the next house exists", p: "Selling and buying means agent fees, stamp duty and the cost of moving, and it means leaving a school, a street or a family routine that was the reason you bought. None of that is an argument for extending a house that cannot take the brief. It is a reason to price the alternative properly before you assume moving is simpler." },
      { h: "What an extension can actually add", p: "A rear extension can give you the kitchen, meals and living space the original house never had, and a connection to the garden. A second storey can add bedrooms when the backyard is the thing you do not want to give up. Both still have to fit the block, the structure of the existing house, and the planning scheme. The house extensions page sets out the kind of extra space people ask for. The second-storey page is specifically about going up." },
      { h: "When moving is the clearer answer", p: "If the block cannot take another room without losing the garden you care about, if the structure will not carry another floor, or if the brief is really a different house, an extension becomes a compromise you will feel every day. In the outer south-east, a new home on another lot is sometimes the simpler project. In established suburbs such as Bentleigh, Carnegie or Hampton, the lot you already own is often the asset, and the house is what needs to change." },
      { h: "A useful order of questions", p: "What has to be different about the way you live? Can this house and this block provide it? What does the council scheme say about height, setbacks and overlays? Only then is it worth comparing an extension quote with the cost of moving. We can look at the first three of those on a site visit. We do not publish a price for a typical extension, because the house in front of us changes the answer." },
    ],
  }),
  "planning-permits-south-east-melbourne": post({
    slug: "planning-permits-south-east-melbourne",
    title: "Planning permits for houses in Melbourne's south-east",
    excerpt: "Planning permission and a building permit are different things. What a homeowner in Bayside, Glen Eira, Kingston, Monash, Greater Dandenong or Casey should check.",
    image: "/images/apollo/Berwick-New-Build-5-e1762576152191.jpg",
    alt: "Berwick two-storey new home build combining modern family living with premium finishes by Apollo Builders",
    links: [
      { to: "/suburbs/", label: "Suburb guides" },
      { to: "/our-building-process/", label: "Our building process" },
      { to: "/house-extensions-melbourne/", label: "House extensions" },
      { to: "/builders-clayton/", label: "Builders in Clayton" },
    ],
    body: [
      { h: "Two permissions, often confused", p: "A planning permit is permission to use or develop land under the council planning scheme. A building permit is permission to carry out building work, and it is what checks structure, fire and the building code. Many house renovations need a building permit and do not need a planning permit. Some need both. Almost none of the structural work we do proceeds on neither." },
      { h: "The address matters more than the suburb", p: "Bayside covers Brighton, Hampton and Sandringham. Glen Eira covers Bentleigh, Bentleigh East and Carnegie. Kingston covers Mentone, Cheltenham (most of it), Moorabbin, Parkdale and Mordialloc. Monash covers Clayton, Glen Waverley, Mount Waverley, Oakleigh and Mulgrave. Greater Dandenong covers Springvale, Dandenong and Keysborough. Casey covers Berwick, Clyde and Narre Warren. Those councils do not apply one shared rule, and a street inside one suburb can carry a heritage, character, vegetation or flood overlay that the next street does not." },
      { h: "What usually triggers a planning look", p: "Demolition in a heritage overlay, a second storey, a large extension, and work that changes a protected street front are the situations where a planning permit is commonly required. A new kitchen inside the existing rooms usually is not. This is a pattern, not a decision on your lot. The planning property report on VicPlan is the public check, and it is the document we want to see before anyone promises an outcome." },
      { h: "What we do with that information", p: "The building process page describes permits as their own stage, after the design is clear enough to document and before a contract is treated as ready to build. If a planning permit is required, it sits on the critical path. Designing the finished kitchen while assuming the council will allow the demolition is how projects lose months. The suburb pages on this site name the council and the kind of overlay that comes up there. They are not a planning opinion." },
    ],
  }),
  "victorian-domestic-building-contract": post({
    slug: "victorian-domestic-building-contract",
    title: "What a Victorian domestic building contract covers",
    excerpt: "The contract is the scope, the price basis and the way variations are handled. What to read before you sign, in general terms.",
    image: "/images/apollo/drouin-new-build-3.jpg",
    alt: "Drouin new home build interior — Apollo Builders custom family home, Melbourne South-East",
    links: [
      { to: "/our-building-process/", label: "Our building process" },
      { to: "/blog/comparing-builder-quotes-melbourne/", label: "Comparing builder quotes" },
      { to: "/blog/checking-a-victorian-builder-registration/", label: "Checking a builder's registration" },
      { to: "/contact-us/", label: "Contact Apollo Builders" },
    ],
    body: [
      { h: "Why the contract exists", p: "For major domestic building work in Victoria, the agreement has to be in writing. The contract is where the work, the price basis and the payment stages are written down. A conversation about a ballpark figure is not that document. Our published process puts the fixed-price contract before construction starts, which is the point of having one." },
      { h: "What you should be able to find in it", p: "The names of the parties, the address, the registration of the builder, a description of the work, the plans and specifications it relies on, the contract price or the way the price is calculated, a progress-payment schedule, and what happens if the work changes. If appliances, tiles or joinery are allowances rather than specified items, the contract should say so. An allowance is a guess inside the price. It is not the same thing as an inclusion." },
      { h: "Cooling off, variations and insurance", p: "Our guide to choosing a builder already notes the five-business-day cooling-off period on major domestic building contracts, and that domestic building work over the published thresholds has to be done by a registered builder with the required insurance. Those thresholds are set by the regulator and can change. Confirm the current figures with the Building and Plumbing Commission rather than treating a webpage as the register. A variation is a written change to the scope or the price. Verbal extras are how fixed prices stop being fixed." },
      { h: "What this page is not", p: "This is a general description of what a domestic building contract is for. It is not legal advice, and it is not a copy of Apollo Builders' contract. The document you would sign is the one to read with the plans. If you want us to price a project, the contact page is the start, and the quote is prepared after the scope is understood." },
    ],
  }),
  "comparing-builder-quotes-melbourne": post({
    slug: "comparing-builder-quotes-melbourne",
    title: "How to compare builder quotes",
    excerpt: "Two quotes with different numbers are not comparable until the scope, the exclusions and the allowances match.",
    image: "/images/apollo/endevour-hills-after-4.jpg",
    alt: "Modern kitchen renovation Melbourne — Apollo Builders",
    links: [
      { to: "/blog/victorian-domestic-building-contract/", label: "Domestic building contracts" },
      { to: "/blog/choosing-a-builder-melbourne/", label: "Questions to ask a builder" },
      { to: "/blog/kitchen-renovation-cost-melbourne/", label: "Kitchen cost guide (market ranges)" },
      { to: "/contact-us/", label: "Request a quote" },
    ],
    body: [
      { h: "Compare the scope before the total", p: "A lower quote that excludes demolition, rubbish removal, electrical upgrades, waterproofing or making good is not a lower price for the same job. Put the quotes side by side and look for the same rooms, the same structural changes, and the same list of who supplies the appliances, the stone and the tiles. If one quote is a page and the other is a specification, you are not looking at two versions of one job." },
      { h: "Allowances and provisional sums", p: "An allowance for joinery or a provisional sum for ground conditions is money set aside, not money committed to a particular product. Ask what happens if the item costs more, and whether the figure is realistic for the thing you actually want. The kitchen cost guide on this site gives general Melbourne market ranges for straightforward and more structural kitchens. Those ranges are not an Apollo quote, and they are not a reason to accept a lump sum with no inclusions." },
      { h: "Price basis", p: "A fixed price is a price for a described scope. A cost-plus price is the cost of the work plus a fee, which can suit a job whose scope genuinely cannot be pinned down. Our choosing-a-builder guide says the same thing. Ask which one you are being offered, and ask to see how variations will be priced before you compare the two totals." },
      { h: "The questions that are not about the number", p: "Who is the registered builder on the contract? Who is your contact during the build? Which parts of the work are done by the builder's own trades, and which are subcontracted? Can you see a recent project of a similar type? The registration check is covered in its own guide. A quote from a builder you cannot identify on the Building and Plumbing Commission register is not a quote you can compare with one from a builder you can." },
    ],
  }),
  "double-storey-extension-guide": post({
    slug: "double-storey-extension-guide",
    title: "Double-storey and second-storey extensions",
    excerpt: "Adding a floor to an existing Melbourne house is a structural and planning project, not just a way to gain a bedroom.",
    image: "/images/apollo/Berwick-New-Build-5-e1762576152191.jpg",
    alt: "Berwick two-storey new home build combining modern family living with premium finishes by Apollo Builders",
    links: [
      { to: "/second-storey-extensions-melbourne/", label: "Second-storey extensions" },
      { to: "/house-extensions-melbourne/", label: "House extensions" },
      { to: "/our-projects/berwick-new-build/", label: "Berwick two-storey new home" },
      { to: "/blog/planning-permits-south-east-melbourne/", label: "Planning permits" },
    ],
    body: [
      { h: "A new two-storey house is not a second-storey extension", p: "The Berwick project in our work is a two-storey new home, built from the ground up so the upstairs and the structure were designed together. A second-storey extension puts a new floor on a house that is already standing. The photo on this page is that Berwick new home. It shows the kind of two-storey living people ask about. It is not a photograph of an extension." },
      { h: "What has to be checked first", p: "The existing footings, walls and roof framing have to be able to carry another floor, or they have to be upgraded so they can. Stairs have to land somewhere you can live with. Wet areas upstairs need a way for the plumbing to get down through the house. None of that is visible from the street. A house that looks solid can still be the wrong candidate, and a weatherboard house is not automatically ruled out." },
      { h: "Planning and the neighbours", p: "Height, setbacks, overlooking and overshadowing are the usual planning issues, and they are assessed under the zone and any overlay on the lot. In Bayside and parts of Glen Eira, neighbourhood character or heritage controls can decide what the street is allowed to see. The planning-permit guide explains how to check the address. A second storey that is acceptable in Mount Waverley is not therefore acceptable in Brighton." },
      { h: "How it sits with the rest of the house", p: "The useful second storey is the one that solves a shortage of bedrooms or a second bathroom without making the ground floor feel like a corridor under a stair. Often the ground floor still needs its own work: the kitchen, the living area, the link to the garden. That can be one project. It should be drawn as one project, because the stair and the structure affect both floors. If the house cannot take the floor, a knockdown rebuild is the other conversation, and it is a different contract." },
    ],
  }),
  "bathroom-renovation-checklist": post({
    slug: "bathroom-renovation-checklist",
    title: "Bathroom renovation checklist",
    excerpt: "Decisions to make before a Melbourne bathroom is stripped out: layout, waterproofing, ventilation and how you will live during the work.",
    image: "/images/apollo/drouin-new-build-7.jpg",
    alt: "Bathroom renovation Melbourne South-East — Apollo Builders",
    links: [
      { to: "/bathroom-renovations/", label: "Bathroom renovations" },
      { to: "/blog/bathroom-renovation-timeline/", label: "Bathroom renovation timeline" },
      { to: "/our-projects/endeavour-hills-renovation/", label: "Endeavour Hills renovation" },
      { to: "/our-projects/bentleigh-east-renovation/", label: "Bentleigh East renovation" },
    ],
    body: [
      { h: "Layout before tiles", p: "Decide whether the toilet, shower and vanity stay where they are. Moving them costs more because the plumbing moves, and it is much harder to change once the wall is closed. A like-for-like replacement is a real project. It is also a different project from a bathroom that is being rearranged. Write the layout down before you choose a tap." },
      { h: "Waterproofing and ventilation", p: "Our timeline guide already notes that wet-area waterproofing under AS 3740 has to be installed by a licensed applicator, with drying time between coats. Ventilation matters for the same reason: a bathroom that cannot exhaust moisture will have problems the waterproofing was meant to prevent. Ask who is doing the waterproofing and whether the fan is ducted outside, not into the roof space." },
      { h: "Fixtures, access and the rest of the house", p: "Confirm who supplies the toilet suite, the tapware, the shower screen, the vanity and the tiles, and whether any of those are allowances. If the house has one bathroom, you need a plan for the weeks it is out of use. The timeline guide gives the on-site range we already publish for a standard bathroom. A bathroom that is part of a larger renovation, as in the Bentleigh East and Endeavour Hills projects, is sequenced with the rest of that job rather than treated as a separate small quote." },
      { h: "Before anyone starts", p: "You should have a written scope, a building permit where the work requires one, and a clear note of what is excluded. A new vanity in an otherwise untouched room is not the same permit question as a structural change. The bathroom renovations page is where this work sits in our services. This checklist is the list to take to that conversation. It is not a quote." },
    ],
  }),
  "checking-a-victorian-builder-registration": post({
    slug: "checking-a-victorian-builder-registration",
    title: "Checking a Victorian builder's registration",
    excerpt: "The Building and Plumbing Commission has been the regulator since 1 July 2025. It was the Victorian Building Authority. Here is what the numbers on this site mean.",
    image: "/images/apollo/Berwick-New-Build-5-e1762576152191.jpg",
    alt: "Berwick two-storey new home build combining modern family living with premium finishes by Apollo Builders",
    links: [
      { to: "/about-us/", label: "About Apollo Builders" },
      { to: "/contact-us/", label: "Contact and registration details" },
      { to: "/blog/choosing-a-builder-melbourne/", label: "Questions to ask a builder" },
      { to: "/blog/victorian-domestic-building-contract/", label: "Domestic building contracts" },
    ],
    body: [
      { h: "The regulator changed its name", p: "On 1 July 2025 the Victorian Building Authority became the Building and Plumbing Commission. Registration numbers issued under the VBA were not wiped. When this site says BPC (formerly VBA), that is the same register, under the current name. Domestic building work over the threshold set by that regulator has to be carried out by a registered builder. Confirm the current threshold on the Commission's own site. The figure published in our choosing-a-builder guide should be read the same way." },
      { h: "A company number and a person are not the same thing", p: "Apollo Builders is the trading name of SK & TG Enterprises Pty Ltd, ABN 11 694 418 534. The company holds Domestic Builder — Unlimited registration CDB-U 101676 and Commercial Builder — Limited registration CCB-L 100443. Sumit Katyal holds Domestic Builder — Unlimited registration DB-U 101278. The company numbers are the ones on the footer. Sumit's registration is noted on the about and contact pages because he is the registered building practitioner, not because it replaces the company registration." },
      { h: "What to look up", p: "Search the Building and Plumbing Commission public register for the company name, the practitioner name, or the registration number. Check that the class of registration covers the work you are hiring them for. Unlimited domestic registration is the class for this kind of residential work. A limited class, or a registration that has lapsed, is a different fact. The register is the check. A logo on a website is not." },
      { h: "Insurance and the contract", p: "Registration is not the insurance. Apollo Builders holds current $20M Public Liability Insurance via ShieldCover / Trade Risk. Domestic Building Insurance (DBI) is eligible via the Victorian Building & Plumbing Commission (BPC) for eligible domestic building works over $16,000. The contract should name the builder who holds the registration. Our choosing-a-builder guide lists the other questions worth asking, including references and how the build will be communicated. Use them together with the register, not instead of it." },
    ],
  }),
};

export const blogSlugs = Object.keys(blogPosts);
