/* ══════════════════════════════════════════════════════════════════════
   ARIZONA RABBITS — YOUR RABBIT LIST

   This is the ONLY file you edit day to day. Never touch index.html.

   These are your real rabbits. Everything the site says about them comes from here.

   ── THE RECORD ON EVERY LISTING ──
      8 Sept 2026. Everything dated about a rabbit is now printed as ONE
      block in its listing, oldest first, each line against its own label:

        BORN       28 Jul 2026      <- the date opens that litter's page
        READY      22 Sept
        RESERVED   28 Aug 2026
        SOLD        7 Sep 2026
        WENT HOME  14 Sep 2026
        EAR NUMBER AR-24
        WEIGHT     3 lb 4 oz · 8 Sep 2026

      You do not build that block; it builds itself out of the fields
      below. A field you leave out prints NOTHING — no gap, no blank
      line, no "unknown" — and a rabbit with nothing on record shows no
      block at all. Nothing in it is ever guessed: every date there is a
      date you typed.

   ── THE READY DATE ──
      ready: "22 Oct"  is the day you have said that rabbit is ready to go
      home. It is printed as typed, on the Ready line, in an AVAILABLE
      rabbit's listing only, and the line over its buttons says "Ready to
      go home." once the day has come in Tucson. A rabbit for sale with NO
      ready day is ready now (your word of 27 Oct 2026, list rows 139 and
      147: "every rabbit posted and able to be reserved can be taken home
      now"; R157-2 and R157-5), past the build's four-week typo guard,
      which every rabbit for sale is; its card says "Ready to go home." and
      its listing "Ready now". A dated one counts from its day. The site
      names no age and no countdown (your "A" of 25 Oct 2026 stands for
      the dated ones); the hero's button says "ready now" only while every
      rabbit for sale is (Round 166). The card under each photo shows how
      old the rabbit is today, worked out from dob on every visit, so it
      is never stale.

   ── TO RUN A PRICE DROP THAT PEOPLE CAN SEE (19 Sept 2026) ──
      set      price:    300          (what they pay now)
      add      wasPrice: 375          (what it was: struck through beside
                                       the price on the card and the listing)
      add      dealNote: "Instagram hit 100 followers"   (why, in your words:
                                       the listing prints it with the saving,
                                       "Instagram hit 100 followers, so $75 off.")
      add      dealTag:  "Instagram hit 100"   (a few words for the card's
                                       one line; optional)
      add      dealOn:   "2026-09-19"  (the day it began, for the record)
      Only an AVAILABLE rabbit shows a drop. To end it: delete wasPrice
      (and the three lines with it) and set price back, or leave price
      where it is; the site never prints an end date you did not give.

      A DROP WITH A LAST DAY (24 Sept 2026, Butterscotch at 250 followers):
      add      dealEnds: "2026-09-28"  (the day it is over; you said "ending
                                       on Monday ... reserve before Monday")
      The card says "$250 until Monday", the listing "$50 off until Monday
      28 September" with three numbered steps under it (message me before
      Monday, and a tap on "Message me" opens three pills, Instagram
      first (your preference, said under them), Text and Email, the last
      two opening the reader's own app with the message written; $50
      holds her at $250; the rest at pickup), the hero chip says the
      reason and the price, the SALE mark
      wears a flame, and the time left is counted on the hero's mark
      ("SALE · 3 DAYS, 14 HOURS LEFT") and as the first line of the
      listing's steps box ("3 days, 14 hours, 27 minutes left"; never
      seconds). All of it is worked out from the date, so nothing typed
      can go stale. The
      morning of that day the page puts wasPrice back as the price, with
      no strike, by itself; the next build writes that into this file
      (price: wasPrice, the drop lines gone, a comment left) and the
      calendar asks you what she is now.
      A DROP THAT STAYS (the August six, the same day: "make that the
      official new price ... a new standard, especially for this line"):
      add      dealStays: true
      The listing says "$25 off. That's the new price for this line, not
      a sale", the card "Instagram hit 250 · the new price", and no SALE
      mark, because a price is not a sale. The old price stays struck
      beside the new one for as long as wasPrice is here; the calendar
      asks after two weeks whether to take the strike down (delete
      wasPrice and the deal lines: $350 then simply stands). Never both
      dealEnds and dealStays on one rabbit: the build refuses it.
      A DROP THAT IS ONE RABBIT'S OWN (5 Oct 2026, Biscuit's ear): a price
      lowered for a reason that belongs to that rabbit, not to its line:
      add      dealScope: "rabbit"
      with dealStays: true. The listing then says "That's the new price for
      this rabbit, not a sale." instead of "for this line"; everything else
      is the same (the struck old price, the reason with the saving worked
      out, no SALE mark). Leave it out for a line-wide price.

   ── EVERY MARKDOWN IS FROM THE FIRST PRICE, WITH ITS REASON (30 Oct 2026,
      your rule, on Pecan at $40): "whenever we mark down a rabbit, I always
      want you to mark it down from its original price that we ever had it
      listed at. Don't only show the previous markdown because that doesn't
      really say much. And whenever we mark down a rabbit, always have a
      clear reason as to why it got marked down ... an older rabbit with no
      health issues gets marked down because it's an older rabbit ... a
      rabbit with actual issues will always be displayed with the issues."
      So   wasPrice   is the price the rabbit was FIRST listed at, never the
      step before; the steps between go in repriced (below), each with its
      day, so the News log says each change on its own day; dealNote says
      the reason in a sentence and dealKind names it ("age" for an older
      rabbit with no health issue, "health" for one with an issue, whose box
      (mark) shows the issue with its photos). The build refuses a markdown
      with no reason. A rabbit priced at the $50 deposit or under is bought
      outright: Buy is its one button, no reservation and no plan.

   ── TO CHANGE A PRICE, WITH NO STRIKE (17 Oct 2026, Marshmallow) ──
      set      price:    350          (the new price: the card and the
                                       listing show it alone)
      add      repriced: [ { on: "2026-10-17", was: 375 } ]
                                      (the day it changed and what it
                                       was until then; a later change adds
                                       one more { on, was } to the list)
      The News page's change log keeps the day the rabbit was listed at
      the price of that day, and says each change on its own day:
      "Marshmallow $375 → $350." Without it the log would rewrite the
      listing day with today's price. For a drop people should see struck
      through, use the price drop above instead.

   ── A MARK ON THE RABBIT, SAID AND SHOWN (5 Oct 2026) ──
      A cosmetic mark a buyer should see before they ask (Biscuit's ear):

        mark: { src: "photos/biscuit-ear.jpg",
                lead: "The nick is cosmetic.",
                text: "A small piece is missing from the edge of one ear. ..." },

      The listing prints a small box right under the price's reason: the
      photograph at thumbnail size and your words, the lead in bold. Say
      what it is, what you think caused it, what it is not, and that the
      care is the same. The photograph belongs in the photos list too, with
      its date, so the strip carries the record. Dateless words only (no
      "now", "still", "today": the sweep refuses them, as in every note),
      because the box is read for as long as the rabbit is listed.
      A PAIR, ON EVERY LISTING (26 Sept 2026): nothing to add here. Every
      AVAILABLE rabbit's listing shows a pair box by itself: its available
      littermates (the same dob) as chips with their prices, or, when it
      has none, the other rabbits available; the saving, 20% of the
      cheaper of the two; your 48-hour rule (a second bought, or $50 put
      on it, within 48 hours of the first going home, keeps the 20%); and
      the RSPCA's words on company, linked. The 20% rules (a deposit is
      for buying, not holding; none on a payment plan; a pair from a litter
      coming soon by conversation, 22 Oct 2026) live in the FAQ's pair
      answer and on the terms sheet. A
      sold or reserved rabbit shows no box.
      A DROP THAT IS STILL COMING (a milestone not yet reached) is written
      the other way round, and the site prints it as a promise: keep price
      where it is and add dealTo (the price it will drop to), dealWhen
      (the condition, in words that finish "the day ..."), dealTag (the
      card's short form, a | where it may split) and, if you like,
      dealLink + dealLinkText (one tap to the place the reader can help).
      Never write a milestone as reached before it is: the site is checked.

   ── NEW, FOR THREE DAYS (19 Sept 2026) ──
      listedOn: "2026-09-19"   is the day the rabbit went up on the site.
      For three days from it an available rabbit's card and listing wear a
      NEW mark on the photograph ("whenever we have a new posting on our
      website, I want you to have a (new) marking on it for three days").
      The build writes it the first time it sees a record without one (the
      day it builds), so type it yourself when you add a rabbit by phone
      and want the three days to start that day. Never on a reserved or
      sold rabbit.

   ── TO MARK ONE RESERVED ──
      change   status: "available"
      to       status: "reserved"
      and set  reservedOn: "2026-08-28"  (today's date, YYYY-MM-DD)
      The date shows beside Reserved on the litter tiles and on the
      Reserved line of the record — a dated record reads as a live one.
      Leave it out and the site just says Reserved; it never guesses.

   ── TO MARK ONE SOLD (paid in full, still here) ──
      change   status: "reserved"  (or "available")
      to       status: "sold"
      and set  soldOn: "2026-08-29"      (the day it was paid for)
      SOLD STRAIGHT FROM AVAILABLE (7 Oct 2026, your rule): paid in full
      with no reservation first is paid outright, and that counts as a
      reservation the same day, so reservedOn is the sold date too.
      Type it, or leave it out and the build writes it in for you. A
      reservation date you did give stays exactly as you typed it.
      While it is still here (no wentHome) it stays on the rail under
      its dated Sold label with the hourglass (13 Dec 2026, your words:
      "bring back that rabbit that was sold, and we had the hourglass on
      it"). Once it goes home it stays THREE DAYS more (19 Sept 2026,
      your rule: "disappear into the archive after X amount of time after
      it's sold, like three days"), then leaves the front page on its own. Its litter tile, its archive
      entry and its link (index.html#r-<name>) keep the dated record.

   ── IF A SOLD RABBIT IS NO LONGER HERE ──
      add      departed: true
      It comes off the front page at once. A listing on the rail tells
      people the rabbit is in the nursery, and the site must not say
      what isn't so. Its litter tile and archive entry keep the dated
      record ("Sold 29 Aug 2026", photo dimmed) and its link keeps
      opening. Do NOT set wentHome unless it is the real day the
      rabbit left — this site never prints a date that didn't happen.

   ── TO MARK ONE PICKED UP (it actually went home) ──
      change   status: "sold"  (or whatever it was)
      to       status: "adopted"
      and set  wentHome: "2026-09-22"    (the day it actually left)
      Only ever the REAL day it left. The build refuses a went-home
      date before the rabbit was four weeks old, because nothing is
      reserved before four weeks, so an earlier date can only be a typo.
      It leaves the rail three days after this date (13 Dec 2026: the
      three days count from the day it went home).

   ── TO MARK ONE ON A PAYMENT PLAN (17 Oct 2026, your rule; called
      "payment plan" since 18 Oct, the name people know; the badge says
      PAYING since 19 Oct, an action like RESERVED and SOLD) ──
      set      partsFrom: "2026-10-10"   (the day the first payment came in)
      Its card wears a PAYING badge on the photograph (Sold's amber, a
      dashed border: not finished yet, with the house and its clock) and
      says "Paying since 10 Oct" under the price; its tile on the litters
      page says "Paying since 10 Oct 2026", and its record says
      "Payments started 10 Oct 2026" in place of Reserved. No amount and
      no name, ever: only the words and the days.
      HOW FAR ALONG, IN DOLLARS, WITH A BAR (30 Oct 2026, your words:
      "have a progress bar on honey, basically paid so far and full payment
      amount", and "the same payment progress bar for every rabbit"):
      set      planPaid: 150      the dollars received so far; the record
                                  says "Paid so far $150 of $350 · $200 to
                                  go" with a bar under it, the whole being
                                  the rabbit's price (or planTotal: 300
                                  when the plan is for another figure, a
                                  pair's price say). Change it each time a
                                  payment comes in.
      (Before 30 Oct, at your word of 19 Oct, a plan said only a share:
      planPct: 43 still prints "Paid so far 43%" on a record with no
      planPaid.)
      THE DAY IT SHOULD END ("tie in a projected completion payment date"):
      set      planDue: "2026-12-10"   the day you expect the last payment;
                                  the record says "Paid off by 10 Dec
                                  2026". Empty, nothing is said.
      Both are yours to type and yours to keep current; both leave the
      record the day the plan is paid off.
      When the last payment comes in, set  paidOff: "2026-12-01"
      and the record says "Paid off 1 Dec 2026"; the card goes back to
      its state's badge (SOLD or WENT HOME, with the house) and keeps the
      plan's line under the price, "Paid off 1 Dec". Its status follows
      the rabbit, as for any sale:
        still here, being paid for:  status "reserved" (the card says
          PAYING alone, never "Reserved": a payment plan is not a
          reservation; the News says "On a payment plan: Pecan." and
          the log "Pecan, payments started.")
        paid off, still here:  status "sold", soldOn: the payoff day
          (sold means paid for and still here: "Sold 1 Dec" with the
          house, over "Paid off 1 Dec")
        gone home:  status "adopted", wentHome: the day it left (while
          the plan runs the card still says PAYING; the record says
          "Went home 16 Oct 2026")
      A rabbit on a plan stays on the front page until it is paid off,
      then three days, like a sale.

   ── TWO RABBITS RESERVED TOGETHER, NOT ON A PLAN ──
      Set pairWith on each to the other rabbit’s name. Where applicable,
      pairOff is on the discounted record. A transferred deposit uses
      depositFrom and depositMovedOn. Keep private payment amounts,
      customer details and source evidence outside public data.

   ── TWO RABBITS, ONE PLAN, AS A PAIR (31 Oct 2026, your words: "Marshmallow
      was taken by the same person who is currently paying for honey ... add
      both of them with separate meters in just one single listing ... Honey,
      will be the first meter, and then all the other money left over will
      just fill up marshmallows $200 meter ... a little diagonal line between
      the two of them, showcasing that it's a pair paying overtime"; then
      "preserve their original posts for archive purposes ... when you click
      on that, it serves as a folder and you see 2x listings in one") ──
      on the FIRST of the two (the one paid off first), next to planPaid:
      set      planNext: "Marshmallow"   the second rabbit's name
      planPaid on the first is then the dollars the pair has received so far:
      it fills the first one's meter up to its price, and whatever is over
      fills the second one's, up to the second one's price. Type planPaid
      only on the first; the second takes the plan as any rabbit does
      (partsFrom, status, wentHome). On the front page the two are one card
      at the end of the rail: both photographs with a slanted line between
      them, the two meters side by side with the same slanted line between
      them, and "See both listings": a tap opens it like a folder onto the two
      rabbits' own cards, each opening its own listing as before. Nothing of
      either listing goes: its photos, price, record and address stay (the
      archive). Each listing's record says who it is paid with, a link. When
      one of the two leaves the rail (paid off and three days on), the other
      goes back to a card of its own.
      WHEN THE PAIR PAYS LESS THAN THE TWO PRICES ADDED (26 Nov 2026, Coconut
      and Pepper: $588 for the two, your word): on the rabbit whose share is
      not its price, set  planTotal: 188  (its share), so the two meters add
      up to what the pair pays; and on the FIRST of the two, a few words on
      where the saving comes from:
      set      planNote: "Reserved in the launch hour: the second rabbit 20% off"
               planNoteEs: the same in Spanish
      Both records and the list of plans then say the pair's own total under
      the two meters ("Both together $100 of $588 · $488 to go") with the
      note under it. Every pair on one plan says its total; the note is
      there only when you type one. (Coconut and Pepper's own note came off
      the same day, at your tap of 1:55pm: "Take the line off". Their total
      stays.)
      THE DAY THEY GO HOME, WHEN YOU KNOW IT (26 Nov 2026, your words: "put
      on the payment plan that the projected pick up for those two bunnies
      ... is Monday in the afternoon"): on a rabbit on a plan (for a pair,
      on the FIRST of the two):
      set      planPickup: "2026-11-30"       the day
               planPickupPart: "afternoon"    morning, afternoon or evening;
                                              leave it out for the day alone
      The record (both records, for a pair) and the list of plans then say
      "Projected pickup Mon 30 Nov, afternoon". Only the day and the part
      of the day: never an hour, never a name. It leaves the record the day
      the rabbit goes home (wentHome), when the record says that instead.
      WHEN YOU BRING IT (26 Dec 2026, your words on Fig: "reserved for a
      delivery this upcoming Friday"): on that rabbit
      add      planPickupHow: "delivery"
      The record then says "Delivery", "Projected delivery" and "at
      delivery" where it says pickup. It leaves with the day.
      A FEW DAYS, AND ANY RESERVED RABBIT (5 Dec 2026, your words: "add this
      data for Poppy seed that it's getting picked up between that date
      range they said and on the Monday that they will be visiting it";
      "for any bunny that's reserved, put a progress bar as well that
      updates every day on their estimated pick up date"; "if it's a
      range, you can include the earliest day of the range and the last
      day of the range in the bar"): planPickup works on any reserved
      rabbit, on a plan or not; for a few days
      add      planPickupTo: "2026-12-16"     the last of them
      The record then shows the days left and a bar from the reservation
      day to the last pickup day, the pickup days marked at its end; it
      grows a day at a time. For a visit before it goes home
      set      visitOn: "2026-12-07"  visitPart: "afternoon"
      shown as "Visit planned Mon 7 Dec, afternoon" until the day passes.
      WHEN THE BUYER HAS SEEN IT IN PERSON (6 Dec 2026, your words on
      Marigold: "they were able to see it today" and "Make sure you mark
      that they saw it today in person"): on a reserved rabbit
      set      seenOn: "2026-12-06"           the day they saw it
      The record then says "Seen in person Sun 6 Dec", above the pickup
      days. The day only: never an hour, never a name. Type it on your
      word alone: a planned visit (visitOn) never turns into this by
      itself, because a visit that was planned may not have happened.
      WHEN THE BUYER SAW IT ON A VIDEO YOU SENT THEM (27 Dec 2026, your
      words on Malbec: "the bunny was seen on a video that I sent them,
      so that was the first time they saw it" and "have it linked as a
      proof. so people want to see the video they can click it"):
      set      seenClip: { video: "videos/malbec-seen.mp4", seconds: 57, sound: false }
      The record then says "Seen on video" with a link, "Watch the
      video", in place of "Seen in person: Not seen". Send the video
      to Claude: it is made ready for the site with no sound, because it
      was filmed for one buyer. No day is written unless you give one.

   ── WHERE A PHOTO WAS TAKEN (26 Nov 2026, your words: "photo taken how many
      days ago with the exact date of when it was taken and the location of
      the photo", and, with the map of La Encantada, "They were all taken
      here on the first floor in front of the Apple Store ... concise and not
      too much information ... people can understand that they are not AI
      but real") ──
      on a photo or a clip, next to its date:
      add      place: "La Encantada, Tucson"
      The line under the picture then reads "Photo taken 2 days ago · 24 Nov
      2026" and the place after a small pin. The place only, as short as a
      street sign: no floor, no shop, no address. A photo with no place says
      the day alone; never type a place you are not sure of. William confirmed
      all four dated sets on 28 Nov 2026 (owner task 300): 24 Nov, 13 Nov,
      12 Nov and 22 Oct. Their 87 recorded photos and clips carry this place;
      the original 25 tags are preserved and the other 62 added from that
      explicit set. Do not apply it to other media without his confirmation.

   ── TO KEEP ONE AS A PRODUCER (30 Oct 2026, your word on Butterscotch:
      "remove butterscotch from our available rabbits for sale. I'm using
      butterscotch as a producer") ──
      change   status: "available"
      to       status: "kept"
      and set  keptOn: "2026-10-30"     (the day you decided)
      add      producer: "butterscotch" (its handle in PARENTS below, where
                                         you add it like any parent)
      and delete its price lines (a producer has no price). Its card stays
      on the front page for three days from keptOn, with its STAYS HERE
      badge, then leaves it (13 Dec 2026, your words on Meringue: "leave it
      on the website for 3 days before it disappears"); it counts in nothing for sale; its listing
      stays, as every rabbit's does, with a STAYS HERE badge and a "Stays
      here 30 Oct 2026" line in its record, and its one button opens its
      producer view. Its tile on the litters page says "Stays here".

   ── THE PEDIGREE FIELDS: EAR NUMBER AND WEIGHT ──
      8 Sept 2026, William: "I want this website to paint the full timeline,
      it's more help for when we need to start making pedigrees." A pedigree
      is three generations, and ARBA wants a NAME, an EAR NUMBER, a VARIETY
      and a WEIGHT for every animal on it. The site already holds the name,
      the variety (colour) and the birth date. These two are the rest:

        ear: "AR-24",
        weights: [ { on: "2026-09-08", lb: 3, oz: 4 } ],

      ear      the tattoo in the left ear, exactly as it is written there.
      weights  every time you weigh the rabbit, add a line: the date, and
               the pounds and ounces off the scale. Oldest first. The
               listing shows the latest one with the day you took it, and
               the whole list is the record a pedigree draws on later.

      Both are optional. Leave them out and nothing prints, no gap, no
      placeholder. Start filling them in as you tattoo and weigh, and by
      the time the purebred lines are here the habit is already in place.
      One thing to know now: an ARBA pedigree needs every animal on it to
      be the SAME BREED as the rabbit being registered, so the Holland Lop
      crosses can never carry one. Their record here is still worth keeping,
      and it is what a buyer is actually asking for.

   ── A WOOLLY COAT (4 Oct 2026) ──
      A rabbit whose coat is long and wavy gets one line:

        coat:   "woolly",

      and its listing prints "A woolly coat needs daily grooming.", with the
      grooming answer one tap away, so a buyer who is weighing the work sees
      it on the rabbit and not only in the FAQ. Leave it out on a short coat.

   ── ONE RABBIT PER CUSTOMER (12 Nov 2026) ──
      A rabbit that a customer may take only one of gets one line:

        onePer: true,

      and its listing prints "One rabbit per customer from this litter."
      The site then never offers it as one of two: no pair line, no
      second-rabbit button, no listing for two, and the 20% for a second
      does not apply with it. Put the line on every rabbit of the litter.
      A special price for two (BUNDLES, above) that names such a rabbit is
      ignored by the site: one per customer comes first.
      Leave it out and the usual rule for two applies.

   ── A NEW RABBIT'S FIRST WEEK: THE 20% WAITS (your standard, 14 Dec 2026:
      "make this a standard as well to have the week hold on the 20%") ──
      Every rabbit with opensAt holds the 20% for two new rabbits for one
      week from that moment, by itself. To set another day, write
        pairOffFrom: "2026-12-21T18:00:00-07:00",
      Two new rabbits together are full price until then; the list for a
      second rabbit shows them with a countdown to the day. A new rabbit
      with an older one has the 20% from the start, always on the older one
      ("so that the other rabbits have a fighting chance").
      A launch can also be one new rabbit per person at first:
        onePerUntil: "2026-12-14T19:00:00-07:00",
      Until then two new rabbits cannot be taken together; a new rabbit
      with an older one can. Its listing says all of it, with the days.

   ── TO ADD A NEW RABBIT ──
      Copy any block between { and }, including the comma at the end,
      paste it in, and change the details.

   ── TO REMOVE ONE NOW ──
      Delete its whole block, from { to },

   ── RULES THE SITE HANDLES FOR YOU ──
      • Cards sort themselves: available rabbits first, then reserved,
        then sold, most expensive first within each group. Don't
        reorder them yourself; the order in this file doesn't matter.
      • The "6 available" counter updates itself.
      • Sold rabbits with departed: true never show on the front page.
      • Adopted rabbits vanish 7 days after the day they went home.

   ── THE FRONT-PAGE HERO ──
      The big photo at the top of the site is the FEATURED rabbit, and
      clicking it opens that rabbit's listing.
      • Put   feature: true   on the rabbit you want up there. Only
        AVAILABLE rabbits are ever featured — reserve or sell the
        featured one and the hero switches to the next available rabbit
        by itself. Nobody available = the classic brick photo, linking
        to the waitlist with a "Next litter" chip.
      • Optional  hero: "img/....jpg"  uses a nicer photo than the
        card photo for the hero only (that is how Butterscotch uses the
        brick shot). Optional  heroPos: "50% 40%"  nudges the crop if a
        face gets cut on tall screens.
      • Hero photos carry the welfare bar: settled, ground level,
        unrestrained, nothing to explain away.
      • Leave photo: "" and the site draws its own rabbit illustration.
        When you have a real photo, put the file next to index.html and
        write  photo:  "photos/clover.jpg"

   ── THE "COMING SOON" LINES ARE YOUR SHOT LIST, NOT PICTURES ──
      Each rabbit's photos list ends with five coming-soon lines, one per
      photo still to take, with the shot described in its note. NOBODY SEES
      THEM: the page filters every coming-soon frame out of the card, the
      badge, the photo view and the share page, so a rabbit with one real
      photo shows one photo and no badge. (Early on the badge counted them,
      said 6, and a tap found five apologies; that was fixed, and this note
      went on saying the opposite, which is how an outside review on 11 Sept
      2026 came to report placeholders that no visitor can reach.)
      The weekly calendar reads these lines to ask you for the photos.

      When you take one, do two things:

        1. Put the file next to index.html in the photos folder, named
           after the rabbit and the shot:  photos/teddy-hands.jpg
           (Your phone's date is stripped out when photos travel through
           chat, so I cannot read it off the file. Type it in yourself.)
        2. In that rabbit's photos list, swap the placeholder line's src
           for yours and add the date you took it:

             { src: "photos/teddy-hands.jpg", date: "2026-09-02",
               note: "In my hands, so you can see how big she really is." }

      Dated photos sort oldest first. When the last placeholder line is
      gone, delete nothing else. It just works.

   ── ADDING MORE THAN ONE PHOTO ──
      Add a photos: [ ] list and the card becomes tappable: it opens a
      bigger view with all of them, dates included. Two or more photos
      turns it on by itself. One photo or none and nothing changes.

        photos: [
          { src: "photos/clover-1.jpg", date: "2026-08-05" },
          { src: "photos/clover-2.jpg", date: "2026-08-19", note: "First time out on the rug" }
        ],

      THE DATE IS WORTH FILLING IN. Whatever date you put on a photo gets
      stamped in the corner of that photo along with how old the rabbit was
      that day, worked out from its dob. So "date: 2026-08-24" on a rabbit
      born 28 July shows as

          24 Aug 2026 · 3 weeks, 6 days old

      A photo with no date falls back to "Born 28 Jul 2026", which is still
      true but says less. Nobody has to count weeks on their fingers, and
      the growing-up sequence explains itself.

      date is optional, note is optional. Dates show as "5 Aug" under
      the photo, and the list is sorted oldest first so it reads as the
      rabbit growing up.

      HOW MANY: five or six. Not because more angles are more charming,
      but because each photo should retire one question a person would
      otherwise have to ask you, or decide on without an answer. Once the
      questions are answered, another photo is just another slow thing on
      the page.

      Baymard Institute's usability testing is the source worth trusting
      here: 56% of people start exploring the images the moment a product
      page loads, before they read anything, and only about 25% of shops
      give them enough to decide on. Underphotographing is the common
      failure, not overphotographing.

      WHAT TO SHOOT — each of these does a job:
        1. Face on, eyes visible. This is the one that stops the scroll.
        2. Full body from the side, standing. Shape, proportion, coat.
        3. In someone's hands. Scale. "How big is this actually" is the
           question people are worst at answering from a photo alone.
        4. Ears and head close up. For a lop this is the breed
           trait people are buying, and yours are still setting.
        5. Doing something ordinary -- eating, mid-hop, sitting in the
           run. Temperament reads from behaviour, never from a portrait.
        6. Optional: alongside a littermate, for colour comparison.

      Even light, plain background, and shoot at the rabbit's eye level
      rather than from standing height. Down-angled phone photos make any
      animal look smaller and further away.

      Photograph what is actually there. Your own FAQ offers a refund if a
      rabbit is not as described, so a flattering photo is a refund you
      pay for later, plus a person who tells people about it.

   ── THE PARENTS ──
      Every rabbit names its mother and its father, and every listing shows
      them: two small photos under the birth date, one tap opens the parent's
      own view with its photos and every kit of theirs on the site, and
      Back returns to the rabbit. The parents live in PARENTS below, keyed
      by a short handle. To add a parent (a purebred line's doe or buck):

        newdoe: { role: "mother", breed: "Netherland Dwarf",
                  photos: [ { src: "photos/newdoe.jpg" } ] },

      and on each of its kits:   mother: "newdoe",   father: "somebuck",
      Its own address is #p-newdoe (5 Oct 2026: a second pair arrived, so
      every parent is addressed by its handle; #p-mother and #p-father still
      open the first of each, Cinnamony and Frederick). The litters page's
      tiles link the same address with data-parent="newdoe".
      The build refuses a rabbit whose parents are not both here, and a
      parent with no photo. Names are optional (name: "..."); without one
      the site says "The mother" and "The father", which is what William
      chose on 6 Sept 2026. Nothing about a parent is printed that is not
      typed here: no colour, no age, no line about temperament. A PARENT'S
      PAPERS (4 Oct 2026, Tango's pedigree card): variety, ear, dob and
      pedigreed (true when its card is in hand) are optional too, and print
      as the parent's record under the breed line, the way a kit's ear number
      and weight print in its own, so a pedigreed parent reads as one; the
      litters page prints the same facts under the parent's tile (sweep.py
      parent-facts). Leave out what the card leaves blank.
      A PRODUCER NO LONGER BREEDING HERE (30 Oct 2026, Praline): add
        until: "2026-10-30"   (the day you decided)
      and it leaves the Producers section; its own view stays, since its
      litters name it, with "Producer until 30 Oct 2026" in its record.
      A PRODUCER THAT WAS LISTED FOR SALE (Butterscotch): its entry here
      names its listing,  listing: "butterscotch",  so the view links the
      record, and the listing (status "kept", above) links back.

   ── A REEL IS A FRAME THAT OPENS INSTAGRAM (23 Sept 2026) ──
      Every reel you post of a rabbit belongs in that rabbit's photos list
      as a frame: a still from the reel in the strip with the play badge, the
      "Filmed <date> · <age that day>" pill in the corner, and over the
      picture the one button, "Watch on Instagram", which opens the reel
      itself (your words: "I much rather it just be a direct link to
      Instagram, because I'm never going to delete any of my videos"). The
      site hosts no copy of the reel and embeds nothing from Instagram. Five
      reels are five thumbnails in date order with the photographs, which is
      the timeline. Two facts from you per reel: a still and the link.

        { src: "photos/butterscotch-bumble.jpg",
          insta: "https://www.instagram.com/reel/Ddm45DLPAhr/",
          note: "Meet the bumblebunny" },

      src     a still from the reel: a screenshot of it playing (the build
              cuts it to the listing's shape), or a photo from the same day.
              Named after the rabbit and the reel, in photos/.
      insta   the reel's link: open the reel, tap the three dots, Copy link.
      note    a few words on what it shows (optional).
      date    OPTIONAL. The day the reel went up is inside every Instagram
              link (the letters after /reel/ spell the post's ID, and the ID
              carries the moment it was created), so the build reads it and
              writes  date: "2026-09-22"  in here with a note. Type your own
              date: only to say a different day, such as the day you filmed.

      A line with the link and no still yet prints nothing (a frame with no
      picture is dropped), and the weekly calendar asks you for the still.
      A clip of your own that is ALSO a reel keeps the VIDEO form below
      (video: + poster:) and adds insta: — it plays here and the caption
      gains "On Instagram". No like or view count is printed: a count typed
      here is stale within the hour, and the reel itself has the live one.

   ── VIDEO ──
      A frame in any photos list can be a video instead of a photo:

        { video: "videos/teddy-hop.mp4", poster: "photos/teddy-hop-video.jpg",
          date: "2026-09-12", note: "First time out on the patio." },

      Drop the clip from your phone into the videos/ folder under a short
      name and push it. The build (video.py) does the rest. It steadies the
      camera, measures where the rabbit is in every frame and cuts a window
      of the viewer's own shape around it, so the clip fills the same frame
      the photographs fill instead of sitting in a black box. It grades the
      clip to the same numbers polish.py gives every photograph. It puts it
      into the one form every browser plays (H.264, under 12 MB and under
      2.5 Mbit a second, whatever the length; a clip over 25 MB cannot be
      uploaded to Cloudflare at all). It keeps your original untouched in the
      work folder, and cuts the poster from the best framed moment: the
      poster name above is always the clip's name plus "-video.jpg" in
      photos/, and you type it here so the page knows it before any script
      runs.

      FILMING. A clip is cut to the same shape as that rabbit's PHOTOGRAPHS,
      automatically, so the listing does not change size when somebody steps
      from a photo to the video. Film it the way you photograph that rabbit —
      upright if the photos are upright — and the crop will be small. Get
      close and keep the rabbit in the middle of the screen either way: the
      window is chosen once for the whole clip and it never zooms in.

   ── PHOTOGRAPHING ──
      Shoot it however it looks best. Sideways, upright, square — the big
      picture in a listing takes the shape of YOUR photograph, so it always
      fills the frame edge to edge with nothing cropped, nothing blurred and
      no bars. There is nothing to match and nothing to set.

      ONE THING ONLY: keep a rabbit's photos the same way up as each other.
      All of Teddy's sideways, or all of them upright. The listing is the shape
      of the first one, so a mix would make the box resize as somebody steps
      through them. Different rabbits can be different — that is fine.

      A video frame shows its poster in the listing with a play badge, and
      plays when the visitor presses play, sound on, never on its own. The
      date is the day it was filmed (the build reads it off the clip when the
      phone kept it; otherwise the day it arrived). To replace a clip, give
      the new file a NEW name: the old one is cached for a day.

   ── THE ONLY WAY TO BREAK THIS ──
      Every line inside a { } block ends with a comma, except the last.
      Every block ends with },
      Keep the "quotes" around text. Numbers like price have no quotes.
      If the rabbits disappear from your site, you deleted a bracket.
      Undo the change in GitHub and it comes straight back.
   ══════════════════════════════════════════════════════════════════════ */

/* THE PARENTS of every litter so far: the same pair. The mother is the Holland
   Lop, the father the Satin Angora (William, 6 Sept 2026). Their photos went
   through polish.py first, like every other picture, and studio.py then cut
   each rabbit out and set it on the site's plain backdrop: the rabbit is the
   photograph's own; the room behind it is not (PHOTO-SYSTEM.md, "The studio"). */
/* THE PROFILE PICTURE (26 Dec 2026). A parent's FIRST photo is its profile picture: every small picture of that parent on
   the site is drawn from it, and it opens the parent's photos. His words that day: "Make sure that her profile picture has
   a more close-up of her face and make sure the same standard applies for every rabbit that we have", and "Basically, her
   face and a little bit of body". So the first photo shows the face and a little bit of body; a wider photo goes after it. */
const PARENTS = {
  lop: {
    role:   "mother",
    /* WHERE SHE CAME FROM (his words, 26 Nov 2026, 2:52pm: "the mother came from Alpine rabbitry from Instagram ... They're based in
       California ... create a little page for the mom"). She came without a pedigree (his word the same minute), so noPedigree: the
       family tree says so on her side and prints no ancestors for her. Until then she stood under "Where it started" with Frederick. */
    from:   "alpine",
    noPedigree: true,
    name:   "Cinnamony",
    breed:  "Holland Lop",
    /* 22 Oct 2026, his words on the list: a sable point (row 106); weighed 4 lb (row 74, "4 lb 7 lb",
       read in the order asked, his to correct), dated the day he said it */
    variety: "Sable point",
    weights: [ { on: "2026-10-22", lb: 4 } ],
    photos: [
      /* DATED THE DAY THEY ARRIVED (9 Sept 2026). William, on Frederick's
         listing: "so you have a date on the video, but not on this picture??"
         The video carried its own time stamp and these two carried none -- a
         phone photo sent through a chat has its metadata stripped, so there
         was no capture time to read, and an undated frame prints no stamp.
         Asked what date they should carry, he chose the day he sent them,
         which is the rule the litter photos already follow. */
      { src: "photos/mother-cinnamony-face.jpg", date: "2026-09-06" },   /* her profile picture (26 Dec 2026): her face and a little bit of body, cut from the photo below */
      { src: "photos/mother.jpg", date: "2026-09-06" },
      { src: "photos/mother-2.jpg", date: "2026-09-06" }
    ]
  },
  angora: {
    role:   "father",
    from:   "start",
    name:   "Frederick",
    breed:  "Satin Angora",
    /* 22 Oct 2026: a fawn (row 106); weighed 7 lb (row 74) */
    variety: "Fawn",
    weights: [ { on: "2026-10-22", lb: 7 } ],
    /* (8 Nov 2026, Round 184; list row 182) his word of 2 Nov: Frederick was born 30 October 2025, the seller's reply
       "10/30/25", which he identified as Frederick's. His record prints Born and his age, like the other producers';
       no pedigree is claimed by it. */
    dob:     "2025-10-30",
    photos: [
      /* 7 Sept 2026: his portrait on the brick ledge, the same ledge the kits
         are photographed on, sent with the words "This is the dad!"; the
         studio frame from the day before stays as a second view */
      { src: "photos/father-frederick-face.jpg", date: "2026-09-07" },   /* his profile picture (26 Dec 2026): his face and a little bit of body, cut from the photo below */
      { src: "photos/father-2.jpg", date: "2026-09-07" },
      /* 8 Sept 2026: the studio cut-out of him came off ("remove that middle
         picture where the background is cropped out"). The mother keeps hers
         for now, as a placeholder until there is a real photograph of her. */
      /* the first video on the site (7 Sept 2026, William: "let's have video
         support for our website now for more views on how our rabbits look").
         The clip carried its own time stamp, 7 Sept 2026, 10:11 Tucson. */
      { video: "videos/father.mp4", poster: "photos/father-video.jpg", date: "2026-09-07",
        note: "Twenty seconds in a planter, nibbling." }
    ]
  },
  /* TANGO, the second purebred pair's doe (4 Oct 2026, evening). William, with
     two photos of her beside the nest box and of the box: "Liter of six,
     however, two of them haven't made it so far ... a new mom bred with the
     same buck as the previous litter ... the second [litter] for Holland lop
     purebred ... broken orange, if that's what it's called, and that's the
     doe". An hour later, her pedigree card (a screenshot): the registered
     name carries her breeder's prefix, and his word is "use this name for
     her, but remove the LMB part", so the site says Tango; "include her ear
     tattoo, since it's official, and make it look like an official pedigreed
     rabbit": the card's own facts print as her record, variety, ear number,
     birth date, exactly as the card has them, and nothing it leaves blank
     (registration, grand champion, legs, weight) is printed or implied. The
     breeder's name on the card is theirs and stays off the site. Her photo is
     dated the day it arrived, the rule since 9 Sept. 8 OCT 2026: none of her
     first litter lived (litters.html, its article), so the note says only what
     stays true, "Pedigreed.", like the other parents'; "This is her first
     litter" read as a litter still in the nest. */
  tango: {
    role:    "mother",
    from:    "luvmybunns",
    name:    "Tango",
    breed:   "Holland Lop",
    variety: "Broken orange",
    ear:     "RJ1T",
    dob:     "2025-08-20",
    pedigreed: true,
    sire:    "rubberbandman",        /* the father, in ANCESTORS below */
    dam:     "jenny",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/mother-tango-face.jpg" },   /* her face on the site, the first frame (27 Oct 2026): his photo sent 22 Oct, named Tango at his word of 27 Oct, 9:21am; the day it was taken was not given, so it carries no date. Until then her face was a square cut of the 4 Oct photo below. */
      { src: "photos/mother-orange.jpg", date: "2026-10-04" }
    ]
  },
  /* ROOT BEER, the purebred Holland Lop buck, father of both purebred litters.
     Called Copper on the site from 21 Sept (a name Claude picked at William's
     request) until 4 Oct 2026, 9:27pm, when his pedigree card arrived ("This
     is the pedigree name for the buck. Do the exact same thing for him"): the
     registered name carries his breeder's prefix, dropped at William's word
     as for Tango, so the site says Root Beer. The card's own facts print as
     his record (Tortoise, Ear # TA4T, DOB July 26, 2025, Sex Buck); what it
     leaves blank (registration, grand champion, legs, weight) is not printed
     or implied, and the breeder's name on it stays off the site. Two photos
     sent the same evening ("This is the father for that litter"): the side
     view at the bars, then his face; dated the day they arrived. */
  rootbeer: {
    role:    "father",
    from:    "luvmybunns",
    name:    "Root Beer",
    breed:   "Holland Lop",
    variety: "Tortoise",
    ear:     "TA4T",
    dob:     "2025-07-26",
    pedigreed: true,
    sire:    "tinytim",        /* the father, in ANCESTORS below */
    dam:     "goldie",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/father-rootbeer-face.jpg", date: "2026-10-21" },   /* his profile picture (26 Dec 2026): his face and a little bit of body, cut from the photo below */
      { src: "photos/father-rootbeer-portrait.jpg", date: "2026-10-21" },   /* his portrait of him, 21 Oct 2026: his face on the site, the first frame */
      { src: "photos/father-copper.jpg", date: "2026-10-04" },
      { src: "photos/father-copper-2.jpg", date: "2026-10-04" }
    ]
  },
  /* HOT PANTS, the purebred Holland Lop buck from Canada (4 Dec 2026). William, 11:34am, with his pedigree card and three photos:
     "make sure you give him his own information page ... adaptable through crawlers and it's one of our highlights of
     our website, so it really puts a strong emphasis on our quality ... This rabbit was $3500 and even at that point, the seller
     was still reluctant to sell it"; 11:36am, a Facebook video: "make sure you also have
     this video tied to the rabbit as well, so people can click on it for more information, as this is our most special rabbit in
     our entire herd". On the price he gave Claude the call ("word it in a way that's humble and focused to our mission of
     reinvesting everything"). Two further claims of his stay off the site until a public source can be linked (his word the
     same minute).
     THE CARD'S FACTS AND NOTHING ELSE, as for the others: the registered name without the breeder's prefix ("Cody's Hot Pants"),
     Tort. - Black written plainly, Ear # HP, DOB March 19, 2024, Sex Buck; what it leaves blank (registration, grand champion,
     legs, weight) is not printed or implied. He bred Tango on 6 Nov 2026 (his word that day), so he is a father before a litter
     of his is on the site.
     page   (Round HP) he has a page of his own, rabbits/hot-pants and conejos/hot-pants, written by rabbitpages.py from here:
            `story` (its paragraphs, Spanish in es.json), `quote` (said of him in public, with who and when), `watch` (his video,
            on Facebook, an outside link); `featured` puts him on the front page's Producers section with a link to it.
     Photos: sent 4 Dec 2026, dated that day; the first is his face, cut from the second. */
  hotpants: {
    role:    "father",
    from:    "codys",
    name:    "Hot Pants",
    breed:   "Holland Lop",
    variety: "Black tortoise",
    ear:     "HP",
    dob:     "2024-03-19",
    pedigreed: true,
    sire:    "topher",         /* the father, in ANCESTORS below */
    dam:     "sissythatwalk",
    note:    "Pedigreed.",
    page:    true,
    featured: true,
    story: [
      "Hot Pants is a pedigreed Holland Lop buck from Cody's Holland Lops in New Brunswick, Canada. He came to Tucson in November 2026 to lead our purebred Holland Lop line.",
      "We paid $3,500 for him, and even at that price his breeder was reluctant to part with him. Every sale here goes back into the rabbits. Hot Pants is what that looks like, and his kits are how a line like his reaches more families in Arizona."
    ],
    quote:   { says: "Handling this really stunning one has been fun.", who: "Modern Farms US, on Facebook", on: "2026-11-01" },
    watch:   "https://www.facebook.com/share/v/1CSUe5fVnL/",
    photos: [
      { src: "photos/father-hotpants-portrait.jpg", date: "2026-12-04" },
      { src: "photos/father-hotpants.jpg", date: "2026-12-04" },
      { src: "photos/father-hotpants-2.jpg", date: "2026-12-04" },
      { src: "photos/father-hotpants-3.jpg", date: "2026-12-04" }
    ]
  },
  /* S'MORRI, the purebred Holland Lop doe, mother of the first purebred
     litter, three born 18 Sept 2026, with Root Beer ("she also mated to the
     same buck", 4 Oct). Called Catalina on the site from 21 Sept (a name
     picked here at William's request) until 4 Oct 2026, 9:27pm, when her
     pedigree card arrived ("this is the sable point that had the babies in
     September. Same thing for her as well"): the registered name without
     the breeder's prefix, as for the other two. The card's own facts print
     as her record (Sable Point, Ear # SB1T, DOB August 2, 2025, Sex Doe);
     what it leaves blank is not printed or implied; the breeder's name and
     number on it stay off the site. Her photo: a screenshot of his phone's
     photo library sent 4 Oct, whose own caption reads "September 18 11:41",
     so the frame is dated the day his phone says it was taken; the photo
     itself never arrived (the 21 Sept copies reached a phone chat, not the
     archive). */
  smorri: {
    role:    "mother",
    from:    "luvmybunns",
    name:    "S'Morri",
    breed:   "Holland Lop",
    variety: "Sable point",
    ear:     "SB1T",
    dob:     "2025-08-02",
    pedigreed: true,
    sire:    "mrstealyogirl",        /* the father, in ANCESTORS below */
    dam:     "blackbird",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/mother-smorri-portrait.jpg", date: "2026-10-21" },   /* his portrait of her, 21 Oct 2026: her face on the site, the first frame */
      { src: "photos/mother-catalina.jpg", date: "2026-09-18" }
    ]
  },
  /* FOX, a purebred Holland Lop doe (25 Oct 2026). William, about 7:10pm: "Fox made a litter yesterday and it
     had three babies"; "This is also her first litter, and she is a pure bred lop"; with her pedigree card, "Her
     pairing should be root beer" and "she is a pure Holland lop"; then her photo. The card's own facts print as
     her record (Orange, Ear # CJ1S, DOB March 4, 2024, Sex Doe), her registered name without the breeder's
     prefix, as for Tango, Root Beer and S'Morri; what it leaves blank is not printed or implied; the breeder's
     name, town and number on it stay off the site. Her card's parents are Goldie's (Root Beer's mother): the
     same sire and dam and the same birth date, so the two are littermates, and the generation above them comes
     from her card. Her photos are dated the day they arrived; the portrait is a square cut of her photo, her
     face. The clip of her three, picked up and held, is hers to show: her first litter. */
  fox: {
    role:    "mother",
    from:    "luvmybunns",
    name:    "Fox",
    breed:   "Holland Lop",
    variety: "Orange",
    ear:     "CJ1S",
    dob:     "2024-03-04",
    pedigreed: true,
    sire:    "chimnickchonga",        /* the father, in ANCESTORS below */
    dam:     "cylindrical",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/mother-fox-portrait.jpg", date: "2026-10-25" },   /* her face on the site, the first frame: a square cut of his photo below */
      { src: "photos/mother-fox.jpg", date: "2026-10-25" }
    ]
  },
  /* BAKALAKI, the purebred Netherland Dwarf doe, mother of the first
     Netherland Dwarf litter (born 6 Oct 2026). From her pedigree card: Opal,
     born 21 June 2025, ear number BAKALAKI; her name without her breeder's
     prefix, as for Tango and Root Beer. What her card leaves blank is not
     printed. Two photos, dated the day they arrived: in the nest box, and
     close up on the cage floor beside the fur she pulled. */
  bakalaki: {
    role:    "mother",
    from:    "modernfarms",
    name:    "Bakalaki",
    breed:   "Netherland Dwarf",
    variety: "Opal",
    ear:     "BAKALAKI",
    dob:     "2025-06-21",
    pedigreed: true,
    sire:    "ynolacagueis",         /* the father, in ANCESTORS below (her card, 21 Oct 2026) */
    dam:     "denada",
    note:    "Pedigreed. Hand-picked for me by her breeder, who has been breeding for more than 30 years. Both her parents are Grand Champions.",
    gcParents: true,   /* the label "Grand Champion parents" (21 Oct 2026), from the note's own words; her card gives both their Grand Champion numbers */
    photos: [
      { src: "photos/mother-bakalaki-face.jpg", date: "2026-10-21" },   /* his portrait of her, 21 Oct 2026: her face on the site, the first frame */
      { src: "photos/mother-bakalaki-2.jpg", date: "2026-10-06" },
      { src: "photos/mother-bakalaki.jpg", date: "2026-10-06" }
    ]
  },
  /* THE FIVE OTHER NETHERLAND DWARFS (21 Oct 2026). William, with their six
     pedigree cards: "this is the pedigree list for every single Netherland
     dwarf in our rabbitry", and a photo of each; then "let's have a little
     producers section where people can see all of the does and bucks for our
     rabbitry". Each from its own card: color, ear number, born, sex, and its
     line in ANCESTORS below. gcParents only where the card gives both parents
     a Grand Champion number. */
  regret: {
    role:    "mother",
    from:    "sweetps",
    name:    "Regret",
    breed:   "Netherland Dwarf",
    variety: "Black otter",
    ear:     "REGRET",
    dob:     "2024-03-06",
    pedigreed: true,
    sire:    "frijoles",
    dam:     "fritopie-sp",
    note:    "Pedigreed.",
    gcParents: true,
    photos: [
      { src: "photos/mother-regret-portrait.jpg", date: "2026-10-21" }   /* his photo of her, 21 Oct 2026, cut to her face */
    ]
  },
  tajima: {
    role:    "mother",
    from:    "modernfarms",
    name:    "Tajima",
    breed:   "Netherland Dwarf",
    variety: "Broken blue",
    ear:     "TAJIMA",
    dob:     "2025-12-09",
    pedigreed: true,
    sire:    "doughbird",
    dam:     "masomenos",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/mother-tajima-portrait.jpg", date: "2026-10-21" }   /* his photo of her, 21 Oct 2026, cut to her face */
    ]
  },
  tesla: {
    role:    "mother",
    from:    "modernfarms",
    name:    "Tesla",
    breed:   "Netherland Dwarf",
    variety: "Broken black otter",
    ear:     "TESLA",
    dob:     "2026-06-30",
    pedigreed: true,
    sire:    "minidito",
    dam:     "cowboykiller",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/mother-tesla-face.jpg", date: "2026-10-21" }   /* his photo of her, 21 Oct 2026, cut to her face */
    ]
  },
  maximo: {
    role:    "father",
    from:    "modernfarms",
    name:    "Maximo",
    breed:   "Netherland Dwarf",
    variety: "Black otter",
    ear:     "MAXIMO",
    dob:     "2025-12-05",
    pedigreed: true,
    sire:    "scoop",
    dam:     "whirlaway",
    note:    "Pedigreed.",
    photos: [
      { src: "photos/father-maximo-portrait.jpg", date: "2026-10-21" }   /* his photo of him, 21 Oct 2026, cut to his face */
    ]
  },
  odyssey: {
    role:    "father",
    from:    "modernfarms",
    name:    "Odyssey",
    breed:   "Netherland Dwarf",
    variety: "Black",
    ear:     "ODYSSEY",
    dob:     "2026-03-14",
    pedigreed: true,
    sire:    "besitos",
    dam:     "masomenos",
    note:    "Pedigreed.",
    gcParents: true,
    photos: [
      { src: "photos/father-odyssey-portrait.jpg", date: "2026-10-21" },   /* his photo of him, 21 Oct 2026, cut to his face */
      { src: "photos/father-odyssey-2.jpg", date: "2026-10-21" }
    ]
  },
  /* PRALINE, NAMED SAFFRON UNTIL 27 OCT 2026 (21 Oct 2026). William: "this rabbit was from our first litter,
     and it just had its first litter of eight babies ... It's obviously a
     female ... I need you to come up with a unique name for it ... its father
     is Frederick and its mother is Cinamini"; then "this rabbit was bred with
     root beer". The name is Claude's, at his request: her mother Cinnamony is
     named for a spice, and saffron is the golden-orange one. Born with the
     first litter (28 June 2026, the litters page), one of its four raised. A
     cross with no papers: no pedigree, her parents named in the note, each
     name a doorway to its own view. Her colour came on 22 Oct (fawn, below);
     until then none was printed. The portrait is cut from his photo of the day her litter was
     born. */
  saffron: {
    role:    "mother",
    from:    "here",
    name:    "Saffron",                       /* Saffron again from 3 Nov 2026, his word: "I'm already used to saffron" (the name Praline dropped). Named Praline on 27 Oct 2026 at his word (26 Oct 8:33pm, list row 106: "Just come up with something better"); Saffron until then, the name he had asked me for on 21 Oct. Her key, address and photos keep "saffron". */
    breed:   "Holland Lop cross",
    /* 22 Oct 2026: fawn (row 106) */
    variety: "Fawn",
    dob:     "2026-06-28",
    /* (Round 205, 18 Nov 2026) her father and mother, as her note says ("Cinnamony and Frederick's daughter"), so her
       kits' pedigrees reach their grandparents on her side */
    sire:    "angora",
    dam:     "lop",
    /* NO LONGER A PRODUCER (30 Oct 2026, William, 7:51am: "Saffron is gonna no longer be a producer, but
       Scotch is going to be a replacement because it has better lop ears"; 7:52am, with her view on his
       screen: "this is the one that's being replaced. I forgot we changed the name"). She leaves the
       Producers section; her view stays, since her litter names her, and says so in her record. The
       father of that litter is Odyssey, his word the same minute: "the father is not root beer but it's
       Odyssey, the Netherlands dwarf" (the litters page said Root Beer from 21 to 30 Oct).
       A PRODUCER AGAIN (ROUND 178, 6 Nov 2026): bred to Hot Pants on 6 Nov (his word, 2:13pm: "saffron and hot
       pants are making a baby today"), and at 7:21pm, with the Producers section on his phone: "make sure that
       saffron is on here, since she's a producer". The until day of 30 Oct comes off; she is back on the roster
       beside Butterscotch. */
    note:    "From my first litter: Cinnamony and Frederick's daughter.",
    photos: [
      { src: "photos/mother-saffron-face.jpg", date: "2026-10-21" }   /* his photo, 21 Oct 2026, cut to her face */
    ]
  },
  /* BUTTERSCOTCH, KEPT (30 Oct 2026). The fawn doe of the second litter (28 July 2026), listed for sale
     from 24 Aug and again from 28 Sept, kept on 30 Oct in Praline's place, his word: "because it has
     better lop ears". Her listing above (status "kept") is her record as a kit for sale; this is her
     producer view, and the two link each other. Her portrait is a square cut of her 23 August photo
     (the brick ledge, one ear up), until he sends one of her today. */
  butterscotch: {
    role:    "mother",
    from:    "here",
    name:    "Butterscotch",
    breed:   "Holland Lop cross",
    variety: "Fawn",
    dob:     "2026-07-28",
    /* (Round 205, 18 Nov 2026) her father and mother, as her note says ("Cinnamony and Frederick's daughter") */
    sire:    "angora",
    dam:     "lop",
    listing: "butterscotch",
    note:    "From my second litter: Cinnamony and Frederick's daughter, and Teddy's sister. Kept for her ears.",
    photos: [
      { src: "photos/mother-butterscotch-portrait.jpg", date: "2026-08-23" },   /* her 23 August photo, cut to her face */
      { src: "photos/butterscotch.jpg", date: "2026-08-23" }
    ]
  },
  /* CLEMENTINE, the Lionhead doe (Stage SM, 13 Dec 2026). William, 3:47pm: "this lionhead rabbit has just made its first litter today
     with Frederick. I want you to find a name for it, and put it on our producer's". The name is Claude's (an orange-and-white doe in his
     photo; a fruit beside Saffron, Marmalade and Ginger). Bred 25 Oct by Frederick (the Due Dates row of that day). What he has not said
     (colour, birth date, seller, pedigree) is left out. Her photo: in her nest box the day her first litter was born. */
  tiramisu: {
    role:   "mother",
    /* A NEW PRODUCER, 26 Dec 2026. His words in the website chat, about 1:20pm Arizona, with two photographs of her at her nest
       box: "this rabbit has made her first litter today: three babies total, and she was bred with root beer"; "She doesn't have a
       pedigree. [...] she has very good genetics and resembles a Holland lop very closely. So I'm
       personally drawing the conclusion that she is pure"; "This will be a new producer, so also give her a name"; "Kind of looks
       like a Siamese cat". The name is the keeper's (cream with dark points, like cocoa on the dessert); his to change. She is one
       of the two does he bred to Root Beer on 22 Nov 2026 (his words of 23 Nov, 11:11pm). No pedigree, so noPedigree, as with
       Cinnamony: the family tree says so on her side and prints no ancestors for her. Her colour is not stated: no variety.
       The note is his judgment said as his judgment; her litters are labelled "pedigree on the father's side", never purebred.
       HOW SHE CAME, corrected by him the same afternoon, about 2:05pm: she is a rehome. His words: "Somebody couldn't take care of
       her, and I really liked the color, so I took it in for my breeding program". The note says that. The colour he liked is not
       named, so none is printed. (His first message used another word for how she came; this file is public, so that word is not
       kept here. The whole record is in the workshop: workflow/polish-20261222/builds/k26L/.) */
    noPedigree: true,
    breedJudged: true,   /* (26 Dec 2026) her breed is his judgment, with no papers (his words above): the site says Holland Lop and carries
                            his note, and draws no percentage for her or for a litter of hers */
    name:   "Tiramisu",
    breed:  "Holland Lop",
    note:   "She was rehomed to me by someone who couldn't take care of her. I really liked her color, so I took her in for my breeding program. She came with no pedigree. She resembles a Holland Lop very closely, and I believe she is one.",
    photos: [
      /* both sent 26 Dec 2026 and dated the day they arrived, the rule the parents' photographs follow (9 Sept 2026) */
      { src: "photos/mother-tiramisu-face.jpg", date: "2026-12-26" },   /* her profile picture (26 Dec 2026): her face and a little bit of body, cut from his side photo of her, the litter's cover below */
      { src: "photos/mother-tiramisu-portrait.jpg", date: "2026-12-26" },
      { src: "photos/litter-2026-12-26.jpg", date: "2026-12-26" }
    ]
  },
  clementine: {
    role:    "mother",
    name:    "Clementine",
    breed:   "Lionhead",
    photos: [
      { src: "photos/mother-clementine-face.jpg", date: "2026-12-13" },   /* her profile picture (26 Dec 2026): her face and a little bit of body, cut from the photo below */
      { src: "photos/mother-clementine.jpg", date: "2026-12-13" }
    ]
  }
};

/* THE PEDIGREES (21 Oct 2026). William, with the three pedigree cards (Tango,
   Root Beer, S'Morri): "I want people to be able to click on a rabbit and
   automatically see its pedigree ... interactive to where they can click on a
   rabbit that is in our website ... a direct redirect to that rabbit so they
   can read all about it ... an effort for increased transparency on our lines
   ... it also needs to be printable as well, since I will give people a paper
   copy for every rabbit." And: "this is your foundation".

   Every rabbit on the three cards is here once, by a short key, with the
   facts its card prints for it, and its own father and mother by key: sire is
   the father, dam the mother (the pedigree's own words, kept to this file;
   the page says Father and Mother). A parent in PARENTS names its two the
   same way (sire, dam), and a baby names its parents as it always has
   (mother, father), so every pedigree on the site is worked out from here:
   three generations back from the rabbit, the depth ARBA asks for. A baby's
   three generations reach Root Beer's and S'Morri's grandparents; the cards'
   oldest row shows on the parents' own pedigrees.

   THE CARDS' FACTS AND NOTHING ELSE. Names as he asked for Tango on 4 Oct
   ("remove the LMB part"): no rabbitry's name in front of any rabbit's, no
   breeder's name, town or number. What a card leaves blank is left out here,
   and the page never prints or implies it. The one registration number on the
   cards, Cream Puff's, is carried (reg): ARBA asks for a registered ancestor's
   number on a pedigree. Every rabbit on the cards is a Holland Lop.
     variety  the colour as the card has it, written plainly
              ("Tort. - Blue" is "Blue tortoise")
     ear      the ear number (tattoo)
     lb, oz   the weight
     legs     show wins toward a Grand Champion title, as the card counts them
     wins     the card's show awards, in words, with the day
     reg      the ARBA registration number, where the card has one
     dob      the birth date (the cards print one for the first two rows only)
   Two left off on purpose: Cylindrical's name on the card goes on with a slur,
   and her ear number spells it, so both stop here; Jazz's weight reads
   "35 lb" on both cards that carry it, a typing slip, so it is not printed.
   Jenny and Goldie carry the same ear number on their cards, CJ2S, printed as
   the cards have it.

   TO ADD A CARD: one line per rabbit, its key in lowercase letters, and its
   father and mother by their keys (add them too, or leave sire/dam out where
   the card ends). Then give the parent in PARENTS its sire and dam. */
const ANCESTORS = {
  /* Tango's father's side */
  rubberbandman:     { name: "Rubber Band Man", variety: "Orange", ear: "QA3S", legs: 1, dob: "2024-04-24", sire: "quety", dam: "eeyore" },
  quety:             { name: "Quety", variety: "Orange", ear: "CP22CT", lb: 3, oz: 2, legs: 3, dob: "2022-04-11", sire: "creampuff", dam: "frostedflakes" },
  creampuff:         { name: "Cream Puff", variety: "Frosty", ear: "TVC1", lb: 3, oz: 8, legs: 2, reg: "N712R" },
  frostedflakes:     { name: "Frosted Flakes", variety: "Frosty", ear: "FF1", lb: 2 },
  eeyore:            { name: "Eeyore", variety: "Blue tortoise", ear: "BFEE", lb: 4, oz: 8, dob: "2023-07-17", sire: "indiana", dam: "fedora" },
  indiana:           { name: "Indiana", variety: "Tortoise", ear: "INA", legs: 3 },
  fedora:            { name: "Fedora", variety: "Black tortoise", ear: "FD" },
  /* Tango's mother's side (her card leaves Jenny's colour blank) */
  jenny:             { name: "Jenny", ear: "CJ2S", dob: "2024-06-07", sire: "chimnickchonga", dam: "gem" },
  chimnickchonga:    { name: "Chimnickchonga", variety: "Tortoise", ear: "CHIM", lb: 3, legs: 14, dob: "2018-11-18",
                       wins: [ { award: "Best in Show", on: "2020-01-18" }, { award: "Best Reserve in Show", on: "2020-01-18" },
                               { award: "Best Opposite Sex", on: "2020-01-18" }, { award: "Best of Breed", on: "2019-07-26" } ],
                       sire: "martin", dam: "lyzza" },
  martin:            { name: "Martin", variety: "Black tortoise", ear: "X23", lb: 3, legs: 6, dob: "2017-11-08",
                       wins: [ { award: "Best of Breed", on: "2019-02-17" }, { award: "First place in a class of 11", on: "2018-05-06" },
                               { award: "Best Opposite Sex of Breed", on: "2018-03-17" }, { award: "Best Opposite Sex of Variety", on: "2018-03-17" },
                               { award: "First place in a class of 12", on: "2018-02-24" } ],
                       sire: "titan", dam: "melania" },
  lyzza:             { name: "Lyzza", variety: "Black tortoise", ear: "RZLZ", lb: 3, oz: 4, legs: 1, dob: "2016-02-28",
                       wins: [ { award: "Best Opposite Sex", on: "2017-04-30" } ],
                       sire: "landon", dam: "khalista" },
  /* (25 Oct 2026) Fox's card goes a generation further than Root Beer's on her mother's line and his: the
     parents of Martin, Lyzza, Jefferson and Apple Juice. Titan and Landon each carry a Grand Champion number on
     it (gc) and a registration number (reg). Douglas is on it twice, the father of Jefferson and of Apple Juice. */
  titan:             { name: "Titan", variety: "Tortoise", ear: "FTTN", lb: 3, oz: 8, legs: 8, reg: "W317P", gc: true },
  melania:           { name: "Melania", variety: "Black tortoise", ear: "MEL", lb: 3, oz: 9, legs: 9 },
  landon:            { name: "Landon", variety: "Broken tortoise", ear: "LD", lb: 3, oz: 4, legs: 3, reg: "B61M", gc: true },
  khalista:          { name: "Khalista", variety: "Broken tortoise", ear: "RR745", lb: 3, oz: 1, legs: 1 },
  douglas:           { name: "Douglas", variety: "Broken black tortoise", ear: "DDV", lb: 3 },
  bebe:              { name: "Bebe", variety: "Black", ear: "BE", lb: 3, legs: 5 },
  orangejuice:       { name: "Orange Juice", variety: "Broken orange", ear: "RR158", lb: 4 },
  gem:               { name: "Gem", variety: "Broken", ear: "LFT1", dob: "2020-11-12", sire: "bruce", dam: "corona" },
  bruce:             { name: "Bruce", variety: "Broken", ear: "FTBF", lb: 3, oz: 12, legs: 8 },
  corona:            { name: "Corona", variety: "Black tortoise", ear: "CORONA" },
  /* Root Beer's father's side */
  tinytim:           { name: "Tiny Tim", variety: "Black tortoise", ear: "KM4S", dob: "2024-05-04", sire: "kilo", dam: "may" },
  kilo:              { name: "Kilo", variety: "Black", ear: "KILO", lb: 3, dob: "2023-02-14", sire: "chimnickchonga", dam: "jazz" },
  jazz:              { name: "Jazz", variety: "Broken black", ear: "JAZ", legs: 7 },
  may:               { name: "May", variety: "Orange", ear: "MAY", lb: 3, dob: "2020-06-01", sire: "creampuff", dam: "june" },
  june:              { name: "June", variety: "Blue tortoise", ear: "JUNE", lb: 4 },
  /* Root Beer's mother's side */
  goldie:            { name: "Goldie", variety: "Orange", ear: "CJ2S", dob: "2024-03-04", sire: "chimnickchonga", dam: "cylindrical" },
  cylindrical:       { name: "Cylindrical", variety: "Broken chinchilla", lb: 2, dob: "2020-09-09", sire: "jefferson", dam: "applejuice" },
  jefferson:         { name: "Jefferson", variety: "Broken black", ear: "JEFF", lb: 3, legs: 6, dob: "2019-12-17", sire: "douglas", dam: "bebe" },
  applejuice:        { name: "Apple Juice", variety: "Broken black tortoise", ear: "APL", dob: "2019-09-30", sire: "douglas", dam: "orangejuice" },
  /* S'Morri's father's side */
  mrstealyogirl:     { name: "Mr Steal Yo Girl", variety: "Tortoise", ear: "CR4S", dob: "2024-03-11", sire: "thad", dam: "rose" },
  thad:              { name: "Thad", variety: "Orange", ear: "TH", dob: "2022-06-27", sire: "heavenlystarlight", dam: "tequilasunrise" },
  heavenlystarlight: { name: "Heavenly Starlight", variety: "Chestnut agouti", ear: "HN2", lb: 3, oz: 13 },
  tequilasunrise:    { name: "Tequila Sunrise", variety: "Orange", ear: "TS" },
  rose:              { name: "Rose", variety: "Tortoise", ear: "ROSE", lb: 4, dob: "2022-11-23", sire: "jacques", dam: "cw" },
  jacques:           { name: "Jacques", variety: "Black tortoise", ear: "JC" },
  cw:                { name: "CW", variety: "Black tortoise" },
  /* S'Morri's mother's side (Kilo above is her grandfather too) */
  blackbird:         { name: "Black Bird", variety: "Broken", ear: "KC4S", dob: "2024-06-04", sire: "kilo", dam: "applejack" },
  applejack:         { name: "Apple Jack", variety: "Broken", ear: "CA2", dob: "2023-02-01", sire: "chimnickchonga", dam: "appletini" },
  appletini:         { name: "Appletini", variety: "Broken black", ear: "APLN", lb: 3 },
  /* BAKALAKI'S LINE (21 Oct 2026). William, with the cards of every Netherland
     Dwarf here: "this is the pedigree list for every single Netherland dwarf in
     our rabbitry ... our super strong line ... handpicked for us". From her
     card, field by field; every name without its breeder's prefix (his 4 Oct
     rule), and no breeder, town, phone or email. reg: the card's registration
     number. gc: the card gives a Grand Champion number (said "Grand Champion";
     show legs alone are never read as one). award: a win the card names, in
     plain words. A field the card leaves blank is left out. */
  ynolacagueis:      { name: "Y No La Cagueis", variety: "Black tortoise", ear: "YNOLACAGUEIS", reg: "H827U", gc: true, sire: "bzinga", dam: "seattle" },
  bzinga:            { name: "Bzinga", variety: "Black otter", ear: "BZINGA", lb: 2, oz: 8, reg: "D848S", gc: true, sire: "spook", dam: "swig" },
  spook:             { name: "Spook", variety: "Black otter", ear: "SPK", lb: 2, oz: 7, reg: "R751P", gc: true, legs: 18, award: "Best Opposite Sex of Breed, 2018 nationals" },
  swig:              { name: "Swig", variety: "Chestnut", ear: "SWIG", lb: 2, oz: 8, reg: "Z623P", gc: true },
  seattle:           { name: "Seattle", variety: "Orange", ear: "SEATTLE", lb: 2, oz: 10, sire: "dubs", dam: "mango" },
  dubs:              { name: "Dubs", variety: "Orange", ear: "DB", lb: 2, oz: 2 },
  mango:             { name: "Mango", variety: "Orange", ear: "MANGO", lb: 2, oz: 8 },
  denada:            { name: "De Nada", variety: "Opal", ear: "DE NADA", lb: 2, oz: 8, reg: "H832U", gc: true, sire: "doohicky", dam: "muenster" },
  doohicky:          { name: "Doohicky", variety: "Chestnut", ear: "DOOHICKY", lb: 2, oz: 2, reg: "P881S", gc: true, sire: "strut", dam: "blessyourheart" },
  strut:             { name: "Strut", variety: "Steel", ear: "STRUT", lb: 2, oz: 6, reg: "H690R", gc: true, legs: 42, award: "Dwarf of the Year 2019" },
  /* Bless Your Heart's card puts her whole name in the ear-number box; no ear
     carries a tattoo that long, so it is left blank (the build's rule: an ear
     number is a few characters, exactly as written in the ear) */
  blessyourheart:    { name: "Bless Your Heart", variety: "Ruby-eyed white", lb: 2, oz: 4, reg: "D842S", gc: true },
  muenster:          { name: "Muenster", variety: "Black otter", ear: "MUENSTER", lb: 2, oz: 8, reg: "H680R", gc: true, sire: "sweettooth", dam: "gorgonzola" },
  sweettooth:        { name: "Sweet Tooth", variety: "Chocolate otter", ear: "SWEET TOOTH", lb: 2, oz: 6 },
  gorgonzola:        { name: "Gorgonzola", variety: "Blue silver marten", ear: "ZOLA", lb: 2, oz: 7 },
  /* The five other Netherland Dwarfs' lines (21 Oct 2026), from their cards.
     Rabbits already above (Bzinga, Spook, Swig, Doohicky, Strut, Bless Your
     Heart, Sweet Tooth) appear on these cards with the same record. Four cards
     put a whole name in the ear-number box (Certified Freak, Dirty Britches,
     Eleven Percent, Menace to Society); no ear carries a tattoo that long, so
     those are left blank, as for Bless Your Heart. */
  besitos:           { name: "Besitos", variety: "Steel", ear: "BESITOS", reg: "H834U", gc: true, sire: "doohicky", dam: "promise" },
  promise:           { name: "Promise", variety: "Broken black", ear: "PR", lb: 2, oz: 6, reg: "Z628P", gc: true, award: "Best of Variety, 2017 ARBA convention", sire: "whiteboi", dam: "skat" },
  whiteboi:          { name: "White Boi", variety: "Ruby-eyed white", ear: "5RW1", lb: 2, oz: 8, legs: 3 },
  skat:              { name: "Skat", variety: "Black", ear: "SK1", lb: 2, oz: 8, legs: 5 },
  masomenos:         { name: "Mas O Menos", variety: "Blue", ear: "MAS O MENOS", lb: 2, oz: 8, reg: "H829U", gc: true, sire: "yonkers", dam: "chibia" },
  yonkers:           { name: "Yonkers", variety: "Broken blue", ear: "YONKERS", lb: 2, oz: 5, reg: "V223S", gc: true, sire: "dagger", dam: "blessyourheart" },
  dagger:            { name: "Dagger", variety: "Broken black otter", ear: "33", lb: 2, oz: 8, reg: "M867S", gc: true, award: "Best of Variety, 2022 ARBA convention" },
  chibia:            { name: "Chibia", variety: "Blue", ear: "CHIBIA", lb: 2, oz: 6, reg: "B729U", gc: true, sire: "doohicky", dam: "peaches" },
  peaches:           { name: "Peaches", variety: "Ruby-eyed white", ear: "PEACHES", lb: 2, oz: 6, reg: "T520S", gc: true },
  doughbird:         { name: "Dough Bird", variety: "Broken blue", ear: "DOUGH BIRD", lb: 2, oz: 6, sire: "yonkers", dam: "ajax" },
  ajax:              { name: "Ajax", variety: "Black otter", ear: "AJAX", lb: 2, oz: 4, reg: "V222S", gc: true, award: "Best in Show, SARBA, December 2023", sire: "scoop", dam: "nameless" },
  scoop:             { name: "Scoop", variety: "Blue otter", ear: "SCOOP", lb: 2, oz: 6, reg: "V201S", gc: true, sire: "bzinga", dam: "swish" },
  nameless:          { name: "Nameless", variety: "Black otter", ear: "NAMELESS", lb: 2 },
  swish:             { name: "Swish", variety: "Chestnut", ear: "SWI", lb: 2, oz: 6, reg: "Z624P", gc: true, legs: 28, award: "Best in Show six times", sire: "johnniewalker", dam: "chug" },
  johnniewalker:     { name: "Johnnie Walker", variety: "Ruby-eyed white", ear: "JW", lb: 2, oz: 8, reg: "N20P", gc: true, legs: 16 },
  chug:              { name: "Chug", variety: "Chestnut", ear: "CHUG", lb: 2, oz: 6, reg: "R752P" },
  whirlaway:         { name: "Whirlaway", variety: "Black otter", ear: "WHIRLAWAY", lb: 2, oz: 6, reg: "K341U", sire: "lunchable", dam: "fritopie" },
  lunchable:         { name: "Lunchable", variety: "Black otter", ear: "LUNCHABLE", lb: 2, oz: 6, reg: "B624U", sire: "potatochip", dam: "sv" },
  potatochip:        { name: "Potato Chip", variety: "Black otter", ear: "POTATO CHIP", lb: 2, oz: 5, reg: "T531S", gc: true },
  sv:                { name: "SV", variety: "Chestnut", ear: "SV", lb: 2, oz: 7 },
  fritopie:          { name: "Frito Pie", variety: "Black otter", ear: "FRITO PIE", lb: 2, oz: 5, reg: "B621U", gc: true, legs: 14, award: "Best of Breed, youth show, 2023 ARBA convention", sire: "potatochip", dam: "churro" },
  churro:            { name: "Churro", variety: "Chestnut", ear: "CHURRO", lb: 2, oz: 8 },
  minidito:          { name: "Mi Nidito", variety: "Broken black", ear: "MI NIDITO", reg: "H847U", gc: true, award: "Best Junior of Breed, 2025 ARBA convention", sire: "eljefe", dam: "dirtybritches" },
  eljefe:            { name: "El Jefe", variety: "Black", ear: "EL JEFE", lb: 2, oz: 6, reg: "H835U", gc: true, sire: "yonkers", dam: "certifiedfreak" },
  certifiedfreak:    { name: "Certified Freak", variety: "Black", lb: 2, oz: 7 },
  dirtybritches:     { name: "Dirty Britches", variety: "Broken black", lb: 2, reg: "V224S", gc: true, award: "Best of Group, 2023 ARBA convention", sire: "riot", dam: "elevenpercent" },
  riot:              { name: "Riot", variety: "Black", ear: "RIOT", lb: 2, oz: 4, reg: "P895S", gc: true },
  elevenpercent:     { name: "Eleven Percent", variety: "Broken black", lb: 2, oz: 6, reg: "H693R", gc: true },
  cowboykiller:      { name: "Cowboy Killer", variety: "Black otter", ear: "COWBOYKILLER", lb: 2, oz: 8, sire: "scoop", dam: "fritopie" },
  /* Regret's card, printed by another rabbitry: its own weights, registration
     numbers written with a leading zero, birth dates and dated wins */
  frijoles:          { name: "Frijoles", variety: "Black otter", ear: "FRIJOLES", lb: 2, oz: 5, reg: "B0623U", gc: true, legs: 6, dob: "2022-12-25",
                       wins: [ { award: "Best Reserve in Show", on: "2024-01-13" }, { award: "Best in Show", on: "2024-01-13" },
                               { award: "Best in Show", on: "2023-12-09" }, { award: "Best in Show", on: "2023-12-08" } ],
                       sire: "makeitrain", dam: "muenster-sp" },
  makeitrain:        { name: "Make It Rain", variety: "Black otter", ear: "MAKE IT RAIN", lb: 2, oz: 4, reg: "D849S", sire: "dean", dam: "ramen" },
  dean:              { name: "Dean", variety: "Black silver marten", ear: "DEAN", lb: 2, oz: 4, reg: "P904S", gc: true },
  ramen:             { name: "Ramen", variety: "Black otter", ear: "RAM", lb: 2, oz: 3, reg: "Z636P", gc: true },
  "muenster-sp":     { name: "Muenster", variety: "Black otter", ear: "MUENSTER", lb: 2, oz: 3, reg: "H680R", gc: true, sire: "sweettooth", dam: "gorgonzola-sp" },
  "gorgonzola-sp":   { name: "Gorgonzola", variety: "Blue silver marten", ear: "ZOLA", lb: 2, oz: 5 },
  "fritopie-sp":     { name: "Frito Pie", variety: "Black otter", ear: "FRITO PIE", lb: 2, oz: 5, reg: "B0621U", gc: true, legs: 14, dob: "2023-04-10",
                       wins: [ { award: "Best of Breed", on: "2023-10-08" }, { award: "Best in Show", on: "2023-10-28" },
                               { award: "Best in Show", on: "2023-10-21" }, { award: "Best in Show", on: "2023-10-20" } ],
                       sire: "potatochip-sp", dam: "churro-sp" },
  "potatochip-sp":   { name: "Potato Chip", variety: "Black otter", ear: "POTATO CHIP", lb: 2, reg: "T0531S", gc: true, legs: 11, dob: "2022-05-22",
                       wins: [ { award: "Best in Show", on: "2024-02-09" }, { award: "Best in Show", on: "2023-11-10" },
                               { award: "Best in Show", on: "2023-09-09" }, { award: "Best in Show", on: "2023-05-13" },
                               { award: "Best in Show", on: "2023-02-10" } ],
                       sire: "makeitrain", dam: "snak" },
  snak:              { name: "Snak", variety: "Black otter", ear: "SNAK", lb: 2, oz: 5 },
  "churro-sp":       { name: "Churro", variety: "Chestnut", ear: "CHURRO", lb: 2, oz: 8, reg: "S368U", dob: "2022-07-03", sire: "doohicky", dam: "menacetosociety" },
  menacetosociety:   { name: "Menace to Society", variety: "Black otter", lb: 2, oz: 6, reg: "P892S", gc: true },
  /* Hot Pants' card (4 Dec 2026): every name without its rabbitry's prefix ("Cody's", "L&R", "Blue Storm's"); the card prints a
     birth date for every row but Sissy That Walk's; Topher is both his father and his mother's father, as the card has it */
  topher:            { name: "Topher", variety: "Broken black tortoise", ear: "TO", lb: 3, oz: 8, dob: "2019-12-27", sire: "pachuco", dam: "kyle" },
  sissythatwalk:     { name: "Sissy That Walk", variety: "Black", ear: "SISSY", lb: 3, oz: 14, sire: "topher", dam: "jaded" },
  pachuco:           { name: "Pachuco", variety: "Broken black tortoise", ear: "P", lb: 3, oz: 15, dob: "2018-03-25", sire: "tenino", dam: "manhattan" },
  kyle:              { name: "Kyle", variety: "Black tortoise", ear: "KYL", lb: 3, oz: 14, dob: "2019-05-01", sire: "tenino", dam: "olympia" },
  jaded:             { name: "Jaded", variety: "Broken black", ear: "JAD", lb: 3, oz: 13, dob: "2019-05-01", sire: "pachuco", dam: "julianna" },
  tenino:            { name: "Tenino", variety: "Broken black tortoise", ear: "27", lb: 3, oz: 4, dob: "2015-07-20" },
  manhattan:         { name: "Manhattan", variety: "Broken black tortoise", ear: "MAN", lb: 4, dob: "2016-05-25" },
  olympia:           { name: "Olympia", variety: "Black tortoise", ear: "OY", lb: 3, oz: 8, dob: "2017-02-11" },
  julianna:          { name: "Julianna", variety: "Black", ear: "JL", lb: 3, oz: 6, dob: "2017-01-01" }
};

/* WHERE THE DOES AND BUCKS COME FROM (21 Oct 2026, Round 118). William: "I want
   to have a lot of pride from where I source my rabbits from, so I have a
   filter that makes it so that it showcases where their roots are from ... if
   they click on the rabbit that is from another breeder, it will take them to
   an information tab with a bunch of details and information of that breeder,
   how long they've been breeding for, and why their lines are beneficial for
   us ... their success ultimately rubs onto us"; "Just have it neatly
   organized". On his list: show the rabbitry names "and link their pages", no
   message to them first, and "do deep research on each breeder ... see what
   other people in the community say about them from the professional side".
   EVERY FACT IS SOURCED: `says` is from the rabbitry's own site as read on 21
   Oct 2026 (`url`), or from our rabbits' own pedigree cards; the judges' word
   on their lines is read from ANCESTORS at the page, never typed here. No
   owner's or family member's name, town, phone or email is printed (two of the
   sites name a family; the children may be minors). A rabbitry with no site of
   its own has no link. `from` on each parent in PARENTS names its record.
     what, when  the line under the name: what they breed, and since when
                 (Modern Farms: 1995 to 2005, then back since 2016, so "since
                 2016, first rabbit 1995", never a "since 1995" that hides the
                 gap); `says` (a paragraph a thought) is their own site's facts in plain words, checked
                 sentence by sentence on 21 Oct 2026 (their own phrases:
                 "family-operated", "objective evaluation of structure, type,
                 and breed quality", "cull diligently" (said plainly: "keep
                 only their best for breeding"), "150-250 Dwarfs", "6x
                 BIS ... 20+ BOBs", "2018 ANDRC BOSB"). No town: Modern Farms'
                 page names one, an owner's, and owners' towns stay off the site.
     others      what others in the rabbit world say of them, each [{says, where,
                 url}]: none yet. No review, article or club post about any of
                 the three could be read on the open web on 21 Oct 2026 (their
                 community talks on Facebook and Instagram, which cannot be
                 read from here); the judges' word is the cards' and their
                 pages', shown in the wins. */
const SOURCES = {
  luvmybunns: {
    name:  "Luv My Bunns",
    what:  "Holland Lops",
    when:  "since 2016",
    says:  ["A family-operated rabbitry raising Holland Lops since 2016, and members of the ARBA, the Holland Lop Specialty Club and the Arizona State Rabbit Breeders Association.",
            "They show because a judge's eye is an objective check of structure, type and breed quality, and they use what the show table tells them to improve each generation, breeding for sound structure, good health and the sweet, affectionate temperament Holland Lops are known for."],
    url:   "https://luvmybunnsrabbitry.com/",
    read:  "2026-10-21"
  },
  modernfarms: {
    name:  "Modern Farms US",
    what:  "Netherland Dwarfs",
    when:  "since 2016, first rabbit 1995",
    says:  ["Their first rabbit was a 4-H project in 1995, and a black otter Netherland Dwarf of their own breeding won Youth Best in Show at the 2002 ARBA Convention.",
            "Back in rabbits since 2016, they keep 150 to 250 dwarfs, study the ARBA Standard of Perfection, keep only their best for breeding, and show locally, regionally and nationally.",
            "Their site lists Strut, in Bakalaki's and Odyssey's lines, with six Best in Show wins and more than 20 Best of Breed, and Spook, in Bakalaki's and Maximo's, as Best Opposite Sex of Breed at the 2018 national show of the American Netherland Dwarf Rabbit Club."],
    url:   "http://www.modernfarms.us/rabbitry.html",
    read:  "2026-10-21"
  },
  sweetps: {
    name:  "Sweet P's Rabbitry",
    what:  "Netherland Dwarfs",
    says:  "Regret's breeder: her pedigree card is theirs. Her father, Frijoles, is from Modern Farms US."
  },
  /* ALPINE RABBITRY (26 Nov 2026). What William said that day is printed: the name as he gave it, California, found on Instagram,
     and that Cinnamony came without a pedigree. THE LINK (the same evening): on 2 Nov he had named Cinnamony's breeder and asked
     for a link to the breeder's public page, for openness (his list, row 183; Codex checked the page then). Read again on 26 Nov
     2026, the rabbitry's own page is signed with the name he gave, so it is the same one, and it is linked like the other
     rabbitries' pages. Nothing else from their site is used, and no owner, town, phone or handle is printed (the rule above).
     `what` gives it a sheet of its own (the "little page"); readSays is the sheet's last line, in place of the pedigree-card line. */
  alpine: {
    name:  "Alpine Rabbitry",
    what:  "A breeder in California",
    says:  ["Cinnamony came from Alpine Rabbitry, a breeder in California that I found on Instagram.",
            "She came without a pedigree, so her own parents and grandparents are not on record. Where she is a mother, her side of the family tree stops at her.",
            "She was my second rabbit, from before the standard I hold my sources to now.",
            "I pair her with Root Beer, a pedigreed buck, to improve on her type."],
    url:   "https://www.alpinerabbitryandmore.com/",
    read:  "2026-11-26",
    readSays: "From William, 26 and 28 November 2026. No pedigree card came with Cinnamony."
  },
  /* CODY'S HOLLAND LOPS (4 Dec 2026), Hot Pants' breeder: the rabbitry's name as his card has it, and where it is as William said
     it (Canada; the card's province). No owner's name, town, phone or email is printed (the rule above), and there is no site of
     theirs to link. Modern Farms US's words are from its public Facebook post of 1 Nov 2026, which his breeder shared. "Bred there": on his card
     his parents and all three grandparents carry the rabbitry's own prefix; the great-grandparents carry other rabbitries'. */
  codys: {
    name:  "Cody's Holland Lops",
    what:  "A Holland Lop breeder in Canada",
    says:  ["Hot Pants came from Cody's Holland Lops, a Holland Lop breeder in New Brunswick, Canada.",
            "His parents and grandparents were all bred there, and his pedigree card goes back four generations."],
    others: [{ says: "\u201cHandling this really stunning one has been fun.\u201d Modern Farms US, on Facebook, 1 November 2026, about Hot Pants." }],
    readSays: "From William, 4 December 2026, and Hot Pants' pedigree card."
  },
  start: {
    name:  "Where it started",
    says:  "Frederick, the Satin Angora behind my first litter and every Holland Lop cross since. Cinnamony, the mother of those litters, is under Alpine Rabbitry."   /* until 26 Nov 2026: "Cinnamony and Frederick, the pair behind my first litter and every Holland Lop cross since." */
  },
  here: {
    name:  "Bred here",
    says:  "Butterscotch, from my own second litter, Cinnamony and Frederick's daughter."   /* Praline, from the first, until 30 Oct 2026 */
  }
};

/* THE LITTERS YOU ARE PLANNING (7 Sept 2026). William: "an option to be alerted
   for an individual litter that's coming up", and, asked whether the two
   purebred lines he is planning should be choices before they are born, "add
   the two purebred lines now". Each entry becomes a pill on the front page's
   waitlist ("The first purebred Holland Lop litter") and a list of its own
   in the waitlist counter, so somebody can ask to hear about that one litter
   and nothing else. No date is printed anywhere: the plan's window is his
   own sentence on the About, and a pill promises only an email when the
   litter is born.
   TO REMOVE ONE: when that litter is born and its article is on the litters
   page, delete its entry here. The people who asked for it stay on William's
   waitlist page under the plan's name, ready to copy for the email.
   key: letters, digits and hyphens only; it is the list's name in the counter
   (P<key>) and must not change once people are on it.
   name: the pill's words, lowercase first letter, as it reads in a sentence
   ("... waiting on the first Netherland Dwarf litter").
   born: (optional) the day its litter was born, once it has been but its
   article is not on the litters page yet (2 Oct 2026: the first purebred
   Holland Lops, born 18 Sept, photos to come). The pill stays, and its
   promise becomes "before they go on sale" instead of "when it's born". */
const PLANNED = [
  /* "holland-lop" (the first purebred Holland Lops, born 18 Sept) came off
     4 Oct 2026, the day its article went on the litters page; the people who
     asked for it stay on the waitlist page under that name.
     "netherland-dwarf" (the first Netherland Dwarf litter, born 6 Oct) came
     off 6 Oct 2026 the same way; its people stay on the waitlist page under
     "the first Netherland Dwarf litter". */
];

/* WHERE THEY ENDED UP -- the homes the rabbits went to, in the owners' own
   words (11 Sept 2026). This is the one thing the site could not say for
   itself: somebody other than William confirming that a rabbit from here was
   what he said it was. An outside critique put it plainly: "The copy asserts
   it. Nobody else on the page confirms it." Nothing here is written by
   William, and nothing is shown without the owner's permission.

   THE RULES, and the page enforces the first two:
     1. permission is REQUIRED. The day the owner said the site could use their
        words (and photo, if any). A text saying "happy for you to put this on
        the site" is enough; keep it. No permission date, nothing is shown.
     2. said is THEIR words, unedited. Trimming for length is fine; rewriting
        is not. Specific beats praise: "she flopped over on my lap the first
        evening" is worth ten of "great breeder, highly recommend".
     3. No stars, no ratings, no "5/5" anywhere. Not on this site.
     4. A photo is optional and worth more than a paragraph: drop it in photos/
        under a short name; it gets the same finish as every other picture.
     5. who is a first name, or a first name and initial, as THEY want it.

   The front page shows the newest three under the rabbits for sale, hidden
   entirely while this list is empty -- an empty proof section is worse than
   none. Fields:
     who: "Maya"  where: "Tucson"  rabbit: "Teddy"  when: "2026-09"
     said: "..."  photo: "photos/home-teddy.jpg" (or "")  permission: "2026-09-12"
     gift: ""  -- if you gave them ANYTHING for the note (hay, a discount, a
               treat), name it here and the page says so beside their words.
               The FTC's reviews rule requires it, and it must never depend on
               what they wrote. Blank when nothing was given, which is the norm.
   when is the month they took the rabbit home (YYYY-MM). The rabbit's name
   becomes a link to its listing when it matches a rabbit on this list. */
const HOMES = [
];

/* CHECKED -- the last day William confirmed the listing without changing it
   (11 Sept 2026). The "current as of" stamp under the rabbits is written by
   sweep.py from the latest date anywhere in a rabbit's record: a status
   change, a weighing, a dated photograph. When nothing has changed for a
   fortnight the weekly calendar asks "is it still Teddy reserved, Butterscotch
   available?", and a "yes" is itself a fact about the listing with no record
   to carry it, so it goes here, as the day it was said (YYYY-MM-DD). The stamp
   is then the later of this and the record. Never in the future, never typed
   without William's yes, and blank means the record alone speaks.
   FROM YOUR PHONE: this is the one line to edit after you have looked at the
   pens and nothing has changed. Set it to today's date, commit, and the
   stamp on the live site moves within a minute -- the page reads it, no
   build needed. (Since 11 Sept 2026; the weekly calendar asks after 7 days.) */
const CHECKED = "2026-10-27";   /* his tap on his list, 27 Oct 2026, 11:52am Tucson: "Looked: nothing changed" */

/* A LITTER'S READY DAY, FROM YOU (Round 192, 9 Nov 2026). Every growing litter's ready day is worked out from your
   own litters (the average age they were first ready to go home, by line once a line has two finished litters). A line
   here is your word on one litter, and your word always wins over the average. The key is the day the litter was born.
      "<born>": { day: "<the day>", checked: "<the day you confirmed it>" }
           your check: the card says "Ready <day>" after your check mark, and the litter opened says
           "I checked this date myself on <the day you confirmed it>"
      "<born>": { day: "<the day>" }
           your estimate: "Projected ready <day>", and "My estimate, and it can still move a little"
      or: "<a second day>"   beside day, when you name two days ("Wednesday or Thursday"): the card says
           "Ready Wed 11 or Thu 12 Nov", and both days hold until the second has come
   Every date YYYY-MM-DD. Never typed without your word. Delete a line and that litter goes back to the average.
   The build reads this (sweep.py writes readyModel into the front page and the litters page), so a change here shows
   after the next build. */
const LITTER_READY = {
  /* (8 Nov 2026, 10:24pm, his words: "the Holland lop litter that we just got will be ready this Wednesday"; his tap on
     his list, 9 Nov 2026, 2:17pm Tucson, row 208: "S'Morri x Root Beer, born 19 Oct (23 days old on Wednesday)"; his
     words, 9 Nov 2026, 4:07pm Tucson: "Also have it so that the Holland lop litter that is upcoming says Wednesday or
     Thursday of this week") */
  /* (10 Nov 2026, 6:14pm Tucson, his words: "that Hollandlop litter will be coming out on Thursday near guaranteed") */
  "2026-10-19": { day: "2026-11-12", checked: "2026-11-10" },
  /* (29 Dec 2026, about 6:35pm Tucson, his words: "Also for our upcoming Holland lops litter, they are going to go live Thursday at 6 PM") Tango and Hot Pants' two. at: the hour, Arizona time, when he gives one */
  /* (30 Dec 2026, 2:54pm Tucson, his words: "also want the launch to happen right at New Year’s!") the hour moved from Thursday 6 PM to midnight */
  "2026-12-07": { day: "2027-01-01", checked: "2026-12-30", at: "00:00" }
};

/* TWO NAMED RABBITS AT ONE PRICE, BOUGHT AT THE SAME TIME (5 Nov 2026, your words 9:50pm: "if they're bought
   together as a pair at the same time, it will be $500 for the bundle!"). A bundle names two rabbits and the price
   of the two together; while both are available, each one's listing says so in its pair box ("Both together:
   $500. Bought at the same time, you save $100."), the pair row and "Ask about both" carry that figure, and the mail
   William gets says it. Any other two keep the usual rule (the second 20% off). To end a bundle, delete its line.
      names:  the two, exactly as their name: lines read
      price:  what the two cost together
      why:    the reason, in your words (the listing says "A special, not the 20% pair rule: <why>.")
      on:     the day it began, for the record
   It is advertised as a special of its own, with its own mark (the two rings), never as the pair rule: your words,
   10:19pm, "make sure it's obvious that the $500 pair price is different from the 20%, and it's a separate special
   offer because of stock being tight on my end, and make sure it's advertised as well with its own unique icon". */
const BUNDLES = [
  /* (7 Nov 2026, 3:20pm, his words: "make this special $440 now. I feel like that's a more compelling special and looks better on paper") $500 from 5 Nov to 7 Nov */
  /* ended 10 Nov 2026, when Snowcone was sold (his word, 8:39pm Tucson): { names: ["Coconut", "Snowcone"], price: 440, why: "making room for the babies on the way", on: "2026-11-07" } */
];

const RABBITS = [

/* Tango and Hot Pants's two, born 7 December 2026 */
  {
    name:   "Toast",
    photos: [
      { src: "photos/toast.jpg", date: "2026-12-30" },
      { src: "photos/toast-2.jpg", date: "2026-12-30" },
      { src: "photos/toast-3.jpg", date: "2026-12-30" },
      { src: "photos/toast-4.jpg", date: "2026-12-30" },
      { src: "photos/toast-5.jpg" },
      { video: "videos/toast.mp4", poster: "photos/toast-video.jpg", date: "2026-12-30" }
    ],
    price:  485,                            /* his words, 30 Dec 2026, about 4:39pm Tucson: "having it be 485" */
    breed:  "Holland Lop",
    mother: "tango",
    father: "hotpants",
    sex:    "",
    colour: "Tortoise",                     /* his words, 1 Jan 2027, 6:50pm Tucson: "toast is a tort rabbit and it’s litter mate. is a broken orange" */
    dob:    "2026-12-07",
    listedOn: "2026-12-30",
    ready:  "1 Jan",
    status: "available",
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/toast.jpg",
    opensAt: "2027-01-01T00:00:00-07:00",           /* his words, 30 Dec 2026, 2:54pm Tucson: "I’m planning to do a special launch for these two, as these will be our New Year’s bunnies ... also want the launch to happen right at New Year’s!" */
    noSpecialsUntil: "2027-01-08T00:00:00-07:00",   /* his words: "the 20% discount doesn’t apply for the first week ... Same thing for the military discount ... Same thing goes for the payment plan" */
    note:   "The best rabbit I’ve bred so far. There’s lots of substance in the crown, and the coat is very dense. The ears are a perfect length. If it doesn’t sell, I’d honestly consider keeping it for my own breeding program."
  },

  {
    name:   "Mimosa",
    photos: [
      { src: "photos/mimosa.jpg", date: "2026-12-30" },
      { src: "photos/mimosa-2.jpg", date: "2026-12-30" },
      { src: "photos/mimosa-3.jpg", date: "2026-12-30" },
      { src: "photos/mimosa-4.jpg", date: "2026-12-30" },
      { src: "photos/mimosa-5.jpg", date: "2026-12-30" },
      { video: "videos/mimosa.mp4", poster: "photos/mimosa-video.jpg", date: "2026-12-30" }
    ],
    price:  475,                            /* his words, 30 Dec 2026, about 4:39pm Tucson: "and then Mimosa 475" */
    breed:  "Holland Lop",
    mother: "tango",
    father: "hotpants",
    sex:    "",
    colour: "Broken orange",                /* his words, 1 Jan 2027, 6:50pm Tucson: "toast is a tort rabbit and it’s litter mate. is a broken orange" */
    dob:    "2026-12-07",
    listedOn: "2026-12-30",
    ready:  "1 Jan",
    status: "reserved",                        /* his words, 1:52pm Arizona on 1 January 2027, in the website chat: "Mimosa has just been reserved. I received the money." */
    reservedOn: "2027-01-01",                  /* the day he said it */
    deposit: 50,                               /* the same message */
    seenClip: { video: "videos/mimosa-seen.mp4", seconds: 66, sound: false, on: "2027-01-01" },   /* his words, 12:58pm Arizona on 1 Jan 2027, in the website chat, with the video: "they saw Mimosa through this video today I sent it to them directly". The clip has no sound: it was sent to one buyer and nobody here listened to it */
    planPickup: "2027-01-03",                  /* the same message (the day only) */
    planPickupHow: "delivery",                 /* the same message: a delivery, he brings it */
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/mimosa.jpg",
    opensAt: "2027-01-01T00:00:00-07:00",           /* his words, 30 Dec 2026, 2:54pm Tucson: "I’m planning to do a special launch for these two, as these will be our New Year’s bunnies ... also want the launch to happen right at New Year’s!" */
    noSpecialsUntil: "2027-01-08T00:00:00-07:00",   /* his words: "the 20% discount doesn’t apply for the first week ... Same thing for the military discount ... Same thing goes for the payment plan" */
    note:   "Very special genetics. I’m excited to see how both of these grow out."
  },

/* the five from Butterscotch and Root Beer's litter, with their clips (23 Dec 2026) */
  {
    name:   "Taro",
    photos: [
      { src: "photos/taro.jpg", date: "2026-12-22" },
      { src: "photos/taro-2.jpg", date: "2026-12-22" },
      { src: "photos/taro-3.jpg", date: "2026-12-22" },
      { src: "photos/taro-4.jpg", date: "2026-12-22" },
      { video: "videos/taro.mp4", poster: "photos/taro-video.jpg", date: "2026-12-22" }
    ],
    price:  400,                                /* his words in his phone chat with Claude, 22 Dec 2026, about 9:10pm to 9:30pm Arizona: "Make it $400" */
    breed:  "Holland Lop cross",
    mother: "butterscotch",                    /* his words, the same evening: "this entire litter of five came from butterscotch"; the litter on the site is Butterscotch and Root Beer, born 26 Nov 2026 */
    father: "rootbeer",
    sex:    "",
    colour: "Sable point",                    /* read from the photos and held to the pedigree by the website chat, his standard of 1 Jan 2027; his word replaces it. 1 Jan 2027, 8:30pm Tucson, after William said to find out their colours and made a coat allowed by the pedigree the standard: Hazelnut and Caramel tortoise (orange-brown body, dark face, ears and flanks), Taro and Almond sable point (grey-beige body, darker ears and face, no orange), Fig blue tortoise (blue-grey with a pale fawn wash). Butterscotch is fawn and Root Beer tortoise, so these are among the colours the litter can be. */
    dob:    "2026-11-26",
    listedOn: "2026-12-23",
    ready:  "23 Dec",
    status: "available",
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/taro.jpg",
    pairOffFrom: "2026-12-23T10:00:00-07:00",   /* his words: "the 20% discount can also work for this litter": the 20% for a second rabbit works on two of these five from the opening (this sets aside, for this litter, the week hold he made standard on 14 Dec 2026) */
    opensAt: "2026-12-23T10:00:00-07:00",           /* his words: "All the bunnies will go live 10AM tomorrow!" and "post them tonight and make sure you have a countdown tied to them"; no onePerUntil: "And people can buy more than one" */
    note:   "As far as a plush coat goes, this one is my personal favorite. It has very good density overall."   /* his two sentences, the exclamation mark and the opening And taken off; the name is the keeper's, his to change */
  },

  {
    name:   "Fig",
    photos: [
      { src: "photos/fig.jpg", date: "2026-12-22" },
      { src: "photos/fig-2.jpg", date: "2026-12-22" },
      { src: "photos/fig-3.jpg", date: "2026-12-22" },
      { src: "photos/fig-4.jpg", date: "2026-12-22" },
      { video: "videos/fig.mp4", poster: "photos/fig-video.jpg", date: "2026-12-22" }
    ],
    price:  375,                                /* his words in his phone chat with Claude, 22 Dec 2026, about 9:10pm to 9:30pm Arizona: "it will be $375" */
    breed:  "Holland Lop cross",
    mother: "butterscotch",                    /* his words, the same evening: "this entire litter of five came from butterscotch"; the litter on the site is Butterscotch and Root Beer, born 26 Nov 2026 */
    father: "rootbeer",
    sex:    "",
    colour: "Blue tortoise",                  /* read from the photos and held to the pedigree by the website chat, his standard of 1 Jan 2027; his word replaces it. 1 Jan 2027, 8:30pm Tucson, after William said to find out their colours and made a coat allowed by the pedigree the standard: Hazelnut and Caramel tortoise (orange-brown body, dark face, ears and flanks), Taro and Almond sable point (grey-beige body, darker ears and face, no orange), Fig blue tortoise (blue-grey with a pale fawn wash). Butterscotch is fawn and Root Beer tortoise, so these are among the colours the litter can be. */
    dob:    "2026-11-26",
    listedOn: "2026-12-23",
    ready:  "23 Dec",
    status: "reserved",                        /* his words, 6:48pm Arizona on 26 Dec 2026, in the website chat: "$100 was received for fig. Fig is reserved for a delivery this upcoming Friday on New Year’s!" */
    reservedOn: "2026-12-26",                  /* the day he said it */
    deposit: 100,                              /* the same message */
    planPickup: "2027-01-03",                  /* his words, 10:45am Arizona on 31 Dec 2026, in the website chat: "I will not be in Phoenix tomorrow but instead it will be Sunday due to a change of plans. However, Sunday is set in stone" */
    planPickupHow: "delivery",                 /* the same message: a delivery, he brings it */
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/fig.jpg",
    pairOffFrom: "2026-12-23T10:00:00-07:00",   /* his words: "the 20% discount can also work for this litter": the 20% for a second rabbit works on two of these five from the opening (this sets aside, for this litter, the week hold he made standard on 14 Dec 2026) */
    opensAt: "2026-12-23T10:00:00-07:00",           /* his words: "All the bunnies will go live 10AM tomorrow!" and "post them tonight and make sure you have a countdown tied to them"; no onePerUntil: "And people can buy more than one" */
    note:   "Stretched out long on the ledge in its photos, one ear up in three of the four."   /* the keeper's, from the four photos only (he said nothing about this one beyond the price): what a reader can see, so the three grey ones can be told apart; the name is the keeper's, his to change */
  },

  {
    name:   "Hazelnut",
    photos: [
      { src: "photos/hazelnut.jpg", date: "2026-12-22" },
      { src: "photos/hazelnut-2.jpg", date: "2026-12-22" },
      { src: "photos/hazelnut-3.jpg", date: "2026-12-22" },
      { src: "photos/hazelnut-4.jpg", date: "2026-12-22" },
      { video: "videos/hazelnut.mp4", poster: "photos/hazelnut-video.jpg", date: "2026-12-22" }
    ],
    price:  400,                                /* his words in his phone chat with Claude, 22 Dec 2026, about 9:10pm to 9:30pm Arizona: "It will be $400" */
    breed:  "Holland Lop cross",
    mother: "butterscotch",                    /* his words, the same evening: "this entire litter of five came from butterscotch"; the litter on the site is Butterscotch and Root Beer, born 26 Nov 2026 */
    father: "rootbeer",
    sex:    "",
    colour: "Tortoise",                       /* read from the photos and held to the pedigree by the website chat, his standard of 1 Jan 2027; his word replaces it. 1 Jan 2027, 8:30pm Tucson, after William said to find out their colours and made a coat allowed by the pedigree the standard: Hazelnut and Caramel tortoise (orange-brown body, dark face, ears and flanks), Taro and Almond sable point (grey-beige body, darker ears and face, no orange), Fig blue tortoise (blue-grey with a pale fawn wash). Butterscotch is fawn and Root Beer tortoise, so these are among the colours the litter can be. */
    dob:    "2026-11-26",
    listedOn: "2026-12-23",
    ready:  "23 Dec",
    status: "available",
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/hazelnut.jpg",
    pairOffFrom: "2026-12-23T10:00:00-07:00",   /* his words: "the 20% discount can also work for this litter": the 20% for a second rabbit works on two of these five from the opening (this sets aside, for this litter, the week hold he made standard on 14 Dec 2026) */
    opensAt: "2026-12-23T10:00:00-07:00",           /* his words: "All the bunnies will go live 10AM tomorrow!" and "post them tonight and make sure you have a countdown tied to them"; no onePerUntil: "And people can buy more than one" */
    note:   "Very beautiful coat, and a dense build overall."   /* his sentence; the name is the keeper's, his to change */
  },

  {
    name:   "Almond",                         /* posted as Oolong for its first hours on 23 Dec 2026; his words, about 3:55am: "Do you think oolong sounds a little weird", "Just make sure all the names complement how each rabbit looks" */
    photos: [
      { src: "photos/oolong.jpg", date: "2026-12-22" },
      { src: "photos/oolong-2.jpg", date: "2026-12-22" },
      { src: "photos/oolong-3.jpg", date: "2026-12-22" },
      { video: "videos/oolong.mp4", poster: "photos/oolong-video.jpg", date: "2026-12-22" }
    ],
    price:  375,                                /* his words in his phone chat with Claude, 22 Dec 2026, about 9:10pm to 9:30pm Arizona: "It will be for 375" */
    breed:  "Holland Lop cross",
    mother: "butterscotch",                    /* his words, the same evening: "this entire litter of five came from butterscotch"; the litter on the site is Butterscotch and Root Beer, born 26 Nov 2026 */
    father: "rootbeer",
    sex:    "",
    colour: "Sable point",                    /* read from the photos and held to the pedigree by the website chat, his standard of 1 Jan 2027; his word replaces it. 1 Jan 2027, 8:30pm Tucson, after William said to find out their colours and made a coat allowed by the pedigree the standard: Hazelnut and Caramel tortoise (orange-brown body, dark face, ears and flanks), Taro and Almond sable point (grey-beige body, darker ears and face, no orange), Fig blue tortoise (blue-grey with a pale fawn wash). Butterscotch is fawn and Root Beer tortoise, so these are among the colours the litter can be. */
    dob:    "2026-11-26",
    listedOn: "2026-12-23",
    ready:  "23 Dec",
    status: "adopted",                         /* his words, 30 Dec 2026, in the website chat: "Almond has also been sold" */
    reservedOn: "2026-12-30",                  /* sold outright counts as reserved the same day (the rule of 7 Oct) */
    soldOn: "2026-12-30",                      /* the day he said it */
    wentHome: "2026-12-30",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/oolong.jpg",
    pairOffFrom: "2026-12-23T10:00:00-07:00",   /* his words: "the 20% discount can also work for this litter": the 20% for a second rabbit works on two of these five from the opening (this sets aside, for this litter, the week hold he made standard on 14 Dec 2026) */
    opensAt: "2026-12-23T10:00:00-07:00",           /* his words: "All the bunnies will go live 10AM tomorrow!" and "post them tonight and make sure you have a countdown tied to them"; no onePerUntil: "And people can buy more than one" */
    note:   "Its ears stand out to the sides in every photo."   /* the keeper's, from the three photos only (he said nothing about this one beyond the price); the name is the keeper's, his to change */
  },

  {
    name:   "Caramel",
    photos: [
      { src: "photos/caramel.jpg", date: "2026-12-22" },
      { src: "photos/caramel-2.jpg", date: "2026-12-22" },
      { src: "photos/caramel-3.jpg", date: "2026-12-22" },
      { src: "photos/caramel-4.jpg", date: "2026-12-22" },
      { src: "photos/caramel-5.jpg", date: "2026-12-22" },
      { src: "photos/caramel-6.jpg", date: "2026-12-22" },
      { src: "photos/caramel-7.jpg", date: "2026-12-22" },
      { video: "videos/caramel.mp4", poster: "photos/caramel-video.jpg", date: "2026-12-22" }
    ],
    price:  400,                                /* his words in his phone chat with Claude, 22 Dec 2026, about 9:10pm to 9:30pm Arizona: "This is going to be the last bunny. and it will be for $400." */
    breed:  "Holland Lop cross",
    mother: "butterscotch",                    /* his words, the same evening: "this entire litter of five came from butterscotch"; the litter on the site is Butterscotch and Root Beer, born 26 Nov 2026 */
    father: "rootbeer",
    sex:    "",
    colour: "Tortoise",                       /* read from the photos and held to the pedigree by the website chat, his standard of 1 Jan 2027; his word replaces it. 1 Jan 2027, 8:30pm Tucson, after William said to find out their colours and made a coat allowed by the pedigree the standard: Hazelnut and Caramel tortoise (orange-brown body, dark face, ears and flanks), Taro and Almond sable point (grey-beige body, darker ears and face, no orange), Fig blue tortoise (blue-grey with a pale fawn wash). Butterscotch is fawn and Root Beer tortoise, so these are among the colours the litter can be. */
    dob:    "2026-11-26",
    listedOn: "2026-12-23",
    ready:  "23 Dec",
    status: "adopted",                         /* his words, 3:07pm Arizona on 23 Dec 2026, in the website chat: "Caramel was paid in full today. And taken home" */
    reservedOn: "2026-12-23",                  /* sold outright counts as reserved the same day (the rule of 7 Oct) */
    soldOn: "2026-12-23",                      /* the day he said it */
    wentHome: "2026-12-23",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/caramel.jpg",
    pairOffFrom: "2026-12-23T10:00:00-07:00",   /* his words: "the 20% discount can also work for this litter": the 20% for a second rabbit works on two of these five from the opening (this sets aside, for this litter, the week hold he made standard on 14 Dec 2026) */
    opensAt: "2026-12-23T10:00:00-07:00",           /* his words: "All the bunnies will go live 10AM tomorrow!" and "post them tonight and make sure you have a countdown tied to them"; no onePerUntil: "And people can buy more than one" */
    note:   "Smaller than its twin sibling, with a much more contrasting coat, which makes it appear very special."   /* his sentences; he did not say which rabbit the twin is, so none is named; the name is the keeper's, his to change */
  },


  /* (Stage NB, 13 Dec 2026) the litters of 19 and 20 Nov, listed tonight, opening 14 Dec at 6 PM */
  {
    name:   "Boba",
    photos: [
      { src: "photos/boba.jpg", date: "2026-12-13" },
      { src: "photos/boba-2.jpg", date: "2026-12-13" },
      { src: "photos/boba-3.jpg", date: "2026-12-13" },
      { video: "videos/boba.mp4", poster: "photos/boba-video.jpg", date: "2026-12-13" }
    ],
    price:  475,                                /* his words, 13 Dec 2026 */
    breed:  "Netherland Dwarf",
    mother: "tajima",
    father: "maximo",
    sex:    "",
    colour: "Black otter",
    dob:    "2026-11-19",
    listedOn: "2026-12-13",
    ready:  "",
    status: "adopted",                         /* his words, 29 Dec 2026, in the website chat: "Boba just went home" */
    reservedOn: "2026-12-23",                  /* the day he said it */
    deposit: 100,                              /* the same message */
    soldOn: "2026-12-29",                      /* the day he said it: paid in full, still here */
    wentHome: "2026-12-29",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/boba.jpg",
    onePerUntil: "2026-12-14T19:00:00-07:00",   /* the launch (his words, 8:44pm 13 Dec 2026): "For the first hour of posting, it will be limited to one rabbit per person" */
    pairOffFrom: "2026-12-21T18:00:00-07:00",   /* "a 20% discount for a second rabbit will not apply for the first week" */
    opensAt: "2026-12-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Black otter: black on top, with the lighter otter markings around the eyes, chin and belly. The first of the four to be listed."   /* his words 8:33pm: "our first Netherland dwarf that will be posted", "an otter color", "$475"; first picture the cover */
  },

  {
    name:   "Sesame",
    photos: [
      { src: "photos/sesame.jpg", date: "2026-12-13" },
      { src: "photos/sesame-2.jpg", date: "2026-12-13" },
      { video: "videos/sesame.mp4", poster: "photos/sesame-video.jpg", date: "2026-12-13" }
    ],
    price:  485,                                /* his words, 13 Dec 2026 */
    breed:  "Netherland Dwarf",
    mother: "tajima",
    father: "maximo",
    sex:    "",
    colour: "Broken blue",
    dob:    "2026-11-19",
    listedOn: "2026-12-13",
    ready:  "",
    status: "adopted",                         /* his words, 4:45pm Arizona on 23 Dec 2026, in the website chat: "Sesame just got dropped off today" */
    reservedOn: "2026-12-22",                  /* the day he said it; the same message: "They already paid 100" and "Today" */
    partsFrom: "2026-12-22",                   /* on a payment plan from its first payment, which came in today (the same message) */
    planPaid: 150,                             /* his words, 4:51pm Arizona on 23 Dec 2026, in the website chat: "sesame is still on the payment plan and I also received 50 more dollars. Projected payoff date: January 20 for sesame" (it was 100) */
    planDue: "2027-01-20",                     /* the same message */
    soldOn: "",
    wentHome: "2026-12-23",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/sesame.jpg",
    onePerUntil: "2026-12-14T19:00:00-07:00",   /* the launch (his words, 8:44pm 13 Dec 2026): "For the first hour of posting, it will be limited to one rabbit per person" */
    pairOffFrom: "2026-12-21T18:00:00-07:00",   /* "a 20% discount for a second rabbit will not apply for the first week" */
    opensAt: "2026-12-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Broken blue: white with dark markings around the eyes and nose."   /* his words 8:41pm: "our third Netherland dwarf", "$485", "looks like an Oreo"; colour: Broken blue (his answer 8:50pm, and 8:53pm "both of them are broken blues") */
  },

  {
    name:   "Plum",
    feature: true,                             /* 14 Dec 2026: the dearest rabbit available leads (rule of 27 Sept); William 8:05am: "why is our hero not updated with the new rabbits?" */
    photos: [
      { src: "photos/plum.jpg", date: "2026-12-13" },
      { src: "photos/plum-2.jpg", date: "2026-12-13" },
      { src: "photos/plum-3.jpg", date: "2026-12-13" },
      { video: "videos/plum.mp4", poster: "photos/plum-video.jpg", date: "2026-12-13" }
    ],
    price:  500,                                /* his words, 13 Dec 2026 */
    breed:  "Netherland Dwarf",
    mother: "tajima",
    father: "maximo",
    sex:    "",
    colour: "Blue otter",
    dob:    "2026-11-19",
    listedOn: "2026-12-13",
    ready:  "",
    status: "adopted",                         /* his words, 12:33pm Arizona on 23 Dec 2026, in the website chat: "Plum got sold it was seen today in person, basically bought on the spot for its full price" */
    reservedOn: "2026-12-23",                  /* sold outright counts as reserved the same day (the rule of 7 Oct) */
    soldOn: "2026-12-23",                      /* the day he said it */
    wentHome: "2026-12-23",                    /* the same message */
    seenOn:  "2026-12-23",                     /* the same message (the day only) */
    ear:    "",
    weights: [],
    photo:  "photos/plum.jpg",
    onePerUntil: "2026-12-14T19:00:00-07:00",   /* the launch (his words, 8:44pm 13 Dec 2026): "For the first hour of posting, it will be limited to one rabbit per person" */
    pairOffFrom: "2026-12-21T18:00:00-07:00",   /* "a 20% discount for a second rabbit will not apply for the first week" */
    opensAt: "2026-12-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Blue otter. The highlight of the litter, and the most popular of the four."   /* his words 8:44pm: "our fourth and final Netherland dwarf", "the highlight of the entire litter", "$500", "the most popular of the litter"; colour his answer 8:50pm */
  },

  {
    name:   "Meringue",
    photos: [
      { src: "photos/meringue.jpg", date: "2026-12-13" },
      { src: "photos/meringue-2.jpg", date: "2026-12-13" },
      { src: "photos/meringue-3.jpg", date: "2026-12-13" },
      { src: "photos/meringue-4.jpg", date: "2026-12-13" },
      { video: "videos/meringue.mp4", poster: "photos/meringue-video.jpg", date: "2026-12-13" }
    ],
    breed:  "Netherland Dwarf",
    mother: "tajima",
    father: "maximo",
    sex:    "",
    colour: "Broken blue",
    dob:    "2026-11-19",
    listedOn: "2026-12-13",
    ready:  "",
    status: "kept",                            /* his words, 8:38pm 13 Dec 2026: "This one is not for sale" */
    keptOn: "2026-12-13",                      /* on the front page for three days from today (his words: "leave it on the website for 3 days before it disappears") */
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/meringue.jpg",
    note:   "Broken blue. Staying here as a future producer, for its symmetrical markings. Not for sale."   /* his words 8:38pm: "our second Netherland dwarf", "not for sale", "our future producer because of its symmetrical markings"; colour his answer 8:50pm */
  },

  {
    name:   "Cinnabun",
    photos: [
      { src: "photos/cinnabun.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/cinnabun-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { video: "videos/cinnabun.mp4", poster: "photos/cinnabun-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    breed:  "Holland Lop",
    mother: "lop",
    father: "rootbeer",
    sex:    "",
    colour: "Smoke pearl",
    dob:    "2026-10-28",
    listedOn: "2026-12-13",
    ready:  "",
    status: "kept",                            /* his words, 9:07pm 13 Dec 2026: "the rabbits that I will be keeping", shown with Meringue and leaving the front page at the same time */
    keptOn: "2026-12-13",                      /* on the front page for three days from today (his words: "leave it on the website for 3 days before it disappears") */
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/cinnabun.jpg",
    note:   "Smoke pearl, from Snickerdoodle's litter. Staying here with me. Not for sale."   /* his words 9:12pm: "Here is Cinnabon, use that first one as the cover" (spelled Cinnabun, the name on record for this kit since his 24 Nov handoff), "It was from the litter with snickerdoodle" (Lop x Rootbeer, 28 Oct 2026); photos and clip shot 24 Nov 2026 by the clip's own creation date, the same shoot as Snickerdoodle's (IMG_2289 to 2291); colour worked out against the litter: sable point siblings carry the point gene and Snickerdoodle (blue tortoise) shows dilute, so the blue sable point, smoke pearl, fits on paper */
  },

  {
    name:   "Macaron",
    photos: [
      { src: "photos/macaron.jpg", date: "2026-12-13" },
      { src: "photos/macaron-2.jpg", date: "2026-12-13" },
      { src: "photos/macaron-3.jpg", date: "2026-12-13" },
      { src: "photos/macaron-4.jpg", date: "2026-12-13" },
      { video: "videos/macaron.mp4", poster: "photos/macaron-video.jpg", date: "2026-12-13" }
    ],
    price:  450,                                /* his words, 13 Dec 2026 */
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Tortoise",
    dob:    "2026-11-20",
    listedOn: "2026-12-13",
    ready:  "",
    status: "adopted",                         /* his words, 11:27pm Arizona on 23 Dec 2026, in the website chat: "Macaron was picked up and paid in full today" */
    reservedOn: "2026-12-22",                 /* the day he said it: "just reserved" */
    deposit: 50,                               /* the same message: "reserved for $50" */
    soldOn: "2026-12-23",                      /* the day he said it */
    wentHome: "2026-12-23",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/macaron.jpg",
    onePerUntil: "2026-12-14T19:00:00-07:00",   /* the launch (his words, 8:44pm 13 Dec 2026): "For the first hour of posting, it will be limited to one rabbit per person" */
    pairOffFrom: "2026-12-21T18:00:00-07:00",   /* "a 20% discount for a second rabbit will not apply for the first week" */
    opensAt: "2026-12-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Tortoise. A natural in front of the camera: a new pose in every photo."   /* his words 8:47pm: "our fancy Holland lop", "fancy poses ... clearly a natural", "$450", "From Smory's litter"; colour worked out against the pedigree (his 8:50pm answer: research it by the standards) */
  },

  {
    name:   "Dumpling",
    photos: [
      { src: "photos/dumpling.jpg", date: "2026-12-13" },
      { src: "photos/dumpling-2.jpg", date: "2026-12-13" },
      { src: "photos/dumpling-3.jpg", date: "2026-12-13" },
      { src: "photos/dumpling-4.jpg", date: "2026-12-13" },
      { src: "photos/dumpling-5.jpg", date: "2026-12-13" },
      { video: "videos/dumpling.mp4", poster: "photos/dumpling-video.jpg", date: "2026-12-13" }
    ],
    price:  475,                                /* his words, 13 Dec 2026 */
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Sable point",
    dob:    "2026-11-20",
    listedOn: "2026-12-13",
    ready:  "",
    status: "reserved",                       /* Owner, seen at 13:29 Arizona 18 Dec 2026, message time not shown: "I want you to mark dumpling as seen and reserved today" */
    reservedOn: "2026-12-18",
    deposit: 50,                               /* his answer, 7:25pm 19 Dec 2026, to "How much deposit did you receive for Dumpling": "$50" */
    planPickup: "2027-01-09",                  /* his words, 12:17pm Arizona on 29 Dec 2026, in the website chat: "Dumpling projected pick up on the ninth" */
    seenOn: "2026-12-18",
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/dumpling.jpg",
    onePerUntil: "2026-12-14T19:00:00-07:00",   /* the launch (his words, 8:44pm 13 Dec 2026): "For the first hour of posting, it will be limited to one rabbit per person" */
    pairOffFrom: "2026-12-21T18:00:00-07:00",   /* "a 20% discount for a second rabbit will not apply for the first week" */
    opensAt: "2026-12-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Sable point. The chunkiest rabbit I have ever raised, and the highlight of its litter."   /* his words 8:47pm: "my favorite holland lop", "$475", "the chunkiest that I ever produced", "the highlight of its litter"; colour his read 8:50pm ("looks like a sable point"), consistent with the pedigree */
  },

  {
    name:   "Teddy",
    photos: [
      { src: "photos/teddy.jpg", date: "2026-08-23" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big she really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  375,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "Doe",
    colour: "Fawn",
    dob:    "2026-07-28",
    listedOn: "2026-08-24",
    ready:  "22 Sept",
    status: "adopted",
    reservedOn: "2026-08-28",
    soldOn: "2026-09-07",
    wentHome: "2026-09-07",                    /* his word, 22 Oct 2026, 11:59am and 9:26pm (rows 37, 50): "Sold and delivered on the same day" */
    ear:    "",
    weights: [],
    photo:  "photos/teddy.jpg",
    /* EARS: DESCRIBE, DO NOT PROMISE. This said "They lop on their own over the
       next few weeks", which is a guarantee about how an individual animal's body
       will develop. Ear carriage in a young lop is not certain, and a buyer who is
       told it will happen and then finds it did not has been misled about the one
       feature the breed is named for. Say what is true today and what is usual. */
    note:   "Solid fawn, like a little bear. Both ears stand up in the 23 August photo; most lop over the following weeks."
  },

  {
    name:   "Butterscotch",
    photos: [
      { src: "photos/butterscotch.jpg", date: "2026-08-23" },
      /* HER REEL (23 Sept 2026, William: "the bumble bunny is butterscotch";
         then "I much rather it just be a direct link to Instagram"). A still
         from the reel (his screenshot, cut to 4:3 around her and the reel's
         own caption), the day it went up read from the link, and the link:
         the frame's tap opens the reel on Instagram. */
      { src: "photos/butterscotch-bumble.jpg",
        insta: "https://www.instagram.com/reel/Ddm45DLPAhr/",
        date: "2026-09-22",   /* the day it went up, read from the reel's own link by the build; type your own to say a different day */
        note: "Meet the bumblebunny" }
    ],
    /* KEPT AS A PRODUCER (30 Oct 2026, William, 7:50am: "remove butterscotch from our
       available rabbits for sale. I'm using butterscotch as a producer"; 7:52am: she
       takes Praline's place "because it has better lop ears"). Her price lines came
       off with the sale she is no longer for; the listing stays as her record, her
       producer view is PARENTS.butterscotch below. Listed 24 Aug 2026, again 28 Sept;
       her price history is in RABBITS-HISTORY.md, never here (THIS FILE IS PUBLIC). */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "Doe",
    colour: "Fawn",
    dob:    "2026-07-28",
    listedOn: "2026-09-28",                    /* relisted the day she came back (first listed 24 Aug 2026) */
    status: "kept",
    keptOn: "2026-10-30",
    producer: "butterscotch",
    ear:    "",
    weights: [],
    photo:  "photos/butterscotch.jpg",
    hero:   "img/hero-brick.jpg",              /* the brick shot that led the site from June to 27 Sept 2026; feature: true moved to Marshmallow with the sale */
    note:   "Teddy's sister, a shade deeper fawn. One ear up and one down on 23 August. She stays here as a producer."
  },

  {
    name:   "Sundae",
    photos: [
      { src: "photos/sundae.jpg", date: "2026-08-23" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big he really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "Buck",
    colour: "Sable point",
    dob:    "2026-07-28",
    listedOn: "2026-08-24",
    ready:  "22 Sept",
    status: "adopted",
    reservedOn: "2026-08-25",
    soldOn: "2026-08-29",
    wentHome: "2026-08-29",                    /* his tap, 22 Oct 2026, 9:16pm (row 37): home the day it sold, "Yes, the day they sold" */
    ear:    "",
    weights: [],
    photo:  "photos/sundae.jpg",
    note:   "Sable point: cream with darker ears and nose, deepening as he grows. First of the four with both ears lopped."
  },

  {
    name:   "Cloud",
    photos: [
      { src: "photos/cloud.jpg", date: "2026-08-23" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big he really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "Buck",
    colour: "Sable point",
    dob:    "2026-07-28",
    listedOn: "2026-08-24",
    ready:  "22 Sept",
    status: "adopted",
    reservedOn: "2026-08-25",
    soldOn: "2026-08-29",
    wentHome: "2026-08-29",                    /* his tap, 22 Oct 2026, 9:16pm (row 37): home the day it sold, "Yes, the day they sold" */
    ear:    "",
    weights: [],
    photo:  "photos/cloud.jpg",
    note:   "The palest of the litter, the other sable point: the same darker ears and nose as his brother on a lighter body."
  },

  /* THE AUGUST FIVE: born 27 August 2026, the third litter; five of the six,
     all fawn; the names are Claude's at his request. The sexes are not stated
     yet (sex: "" prints nothing and the pronoun is "its"), and the FAQ's
     four-week rule stands. Photographed on a brick wall on 18 September (his
     word); no capture date travels through a chat, so a photo's date is the
     day he says, else the day it arrived; the site's day is Tucson's, never
     the builder's UTC clock. Their price history is in RABBITS-HISTORY.md. */
  {
    name:   "Honey",
    photos: [
      { src: "photos/honey.jpg", date: "2026-09-18" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "",
    status: "adopted",
    reservedOn: "2026-10-10",                  /* his word, 10 Oct 2026, 2:25pm Tucson: "Mark honey as reserved" */
    soldOn: "",
    wentHome: "2026-10-16",                    /* his word, 16 Oct 2026, 8:10pm Tucson: picked up "around the middle of the day" that day */
    partsFrom: "2026-10-10",                   /* paying in parts since the first payment (his word, 17 Oct 2026: "just ... say paying in parts", "a payment start date"); no name, ever */
    paidOff: "",                               /* the day the last payment comes in: then "Paid off <date>" in its record */
    /* His word, 25 Nov 2026: "update the website for Honey that we received $50". Add that payment to the $150 already received; the pair allocation below is unchanged. */
    planPaid: 250,                             /* his words, 4:28pm Arizona on 28 Dec 2026, in the website chat; his own tally the same minute: 250 received in total, 300 left: "Also, this is a status update on those rabbits being paid as a pair. I received 50 today" (it was 200) */
    planDue: "",                               /* the day he expects the last payment; he gives it, the record prints it */
    planNext: "Marshmallow",                   /* A PAIR ON ONE PLAN (his words, 31 Oct 2026, afternoon: "Marshmallow was taken by the same person who is currently paying for honey ... Honey, will be the first meter, and then all the other money left over will just fill up marshmallows $200 meter"): planPaid above is the pair's dollars; Honey's $350 fills first, whatever is over fills Marshmallow's $200. One card for the two on the front page, opening like a folder onto both listings ("you see 2x listings in one"); both listings stay as they are ("preserve their original posts for archive purposes") */
    ear:    "",
    weights: [],
    photo:  "photos/honey.jpg",
    note:   "Fawn, short coat, one ear up on 18 September: the one under my hand in that photo, flat to the brick and happy to stay."
  },
  {
    name:   "Biscuit",
    photos: [
      { src: "photos/biscuit.jpg", date: "2026-09-18" },
      { src: "photos/biscuit-car.jpg", date: "2026-10-05" },
      { src: "photos/biscuit-ear.jpg", date: "2026-10-05", note: "The nick in one ear, from behind." },
      { src: "photos/biscuit-ear-2.jpg", date: "2026-10-05", note: "The same ear from the inside." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    /* The nick in one ear (5 Oct 2026): cosmetic, shown and explained in the mark block below in his words.
       The price is its own (dealScope), said under the price with the saving worked out. His words behind the
       price are in RABBITS-HISTORY.md. */
    price:  250,
    wasPrice: 350,
    dealNote: "One ear has a small nick",
    dealTag:  "A nick in one ear",
    dealOn:   "2026-10-05",
    dealStays: true,
    dealScope: "rabbit",
    mark: {
      src:  "photos/biscuit-ear.jpg",
      lead: "The nick is cosmetic.",
      text: "A small piece is missing from the edge of one ear. I don't know how it happened; my guess is that a littermate or its mother nicked it while grooming. It is not a health problem. As it grows, so does the ear, and the nick shows less and less. It had the same care as every rabbit here and gets the same care at this price as at any price. Every discount on the site applies to it."
    },
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",
    coat:   "woolly",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "",
    status: "adopted",                         /* William, 6 Oct 2026: "Mark biscuit as sold", paid for that day (his answer); home the same day (his tap, 26 Oct 2026, 8:37pm: "Yes, both, the day they sold") */
    reservedOn: "2026-10-06",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026); written by the build */
    soldOn: "2026-10-06",
    wentHome: "2026-10-06",
    ear:    "",
    weights: [],
    photo:  "photos/biscuit-car.jpg",
    note:   "The fluffiest fawn coat, wavy at three weeks. Both ears up on the brick on 18 September; out in the car on 5 October."
  },
  {
    name:   "Toffee",
    photos: [
      { src: "photos/toffee.jpg", date: "2026-09-18" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "",
    status: "adopted",                         /* William, 4 Oct 2026: "Mark toffee as both sold and reserved today"; home the same day (his tap, 26 Oct 2026, 8:37pm: "Yes, both, the day they sold") */
    reservedOn: "2026-10-04",
    soldOn: "2026-10-04",
    wentHome: "2026-10-04",
    ear:    "",
    weights: [],
    photo:  "photos/toffee.jpg",
    note:   "The sleekest coat in the litter, short and close. Tucked up like a loaf on 18 September, ears up and back."
  },
  {
    name:   "Maple",
    photos: [
      { src: "photos/maple.jpg", date: "2026-09-18" },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "",
    status: "adopted",                            /* William, 27 Sept 2026: "sold today, and it was reserved 1 day ago" */
    reservedOn: "2026-09-26",
    soldOn: "2026-09-27",
    wentHome: "2026-09-27",                    /* his word, 22 Oct 2026, 11:59am and 9:16pm (row 37): home the day she sold, "our standard procedure" */
    ear:    "",
    weights: [],
    photo:  "photos/maple.jpg",
    note:   "A fluffy coat, a shade darker across the back than the others. Ears laid back along the body on 18 September."
  },
  {
    name:   "Pecan",
    photos: [
      { src: "photos/pecan.jpg", date: "2026-09-18" },
      { src: "photos/pecan-patch-2.jpg", date: "2026-10-26", note: "Her face close up: the thin patches by her eye and on her nose." },
      { src: "photos/pecan-patch-1.jpg", date: "2026-10-26", note: "Under her chin: thin, pink patches of skin." },
      { src: "photos/coming-soon-2.png", note: "Full body from the side, standing." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    /* $40 SINCE 30 OCT 2026 (his word, 30 Oct about 9:05am), THE $375 SHE WAS FIRST LISTED AT STRUCK BESIDE IT:
       his rule of the same minute, "whenever we mark down a rabbit, I always want you to mark it down from its
       original price that we ever had it listed at. Don't only show the previous markdown because that doesn't
       really say much", and "always have a clear reason as to why it got marked down ... a rabbit with actual
       issues will always be displayed with the issues". A health markdown (fur mites or ringworm, not tested;
       the box below shows it), and the price is low on purpose: the difference is for the vet. Her steps are in
       repriced: $375 on 19 Sept, $350 from 24 Sept, $100 from 26 Oct (listed again). THIS FILE IS PUBLIC (anyone
       can open arizonarabbits.com/rabbits.js), so nothing about any buyer is ever written in it. At $40 she is
       bought outright: no $50 deposit on a rabbit under the deposit (gsOne in index.html). */
    price:  40,
    wasPrice: 375,
    dealOn:  "2026-10-30",
    dealKind: "health",
    dealNote: "Her fur is patchy in places, so the price is low: the difference is for the vet",
    dealTag:  "Patchy fur, priced for the vet",
    repriced: [ { on: "2026-09-24", was: 375 }, { on: "2026-10-26", was: 350 }, { on: "2026-10-30", was: 100 } ],
    mark: {
      src:  "photos/pecan-patch-2.jpg",         /* his photos of 26 Oct: here and in her strip, never the cover */
      alt:  "The thin patches by her eye and on her nose, 26 October",
      lead: "Her fur is patchy in places.",
      text: "I think it’s fur mites or ringworm, which can look alike; I haven’t had it tested. Her price is $40, down from the $375 she was first listed at, so that a vet visit is paid for out of the difference.",
      more: [
        { lead: "Fur mites or ringworm?", text: "Fur mites live on the skin and can look like moving flakes of dandruff; ringworm is a fungus that leaves patchy hair loss, often starting on the head. A vet can tell which it is with a test, and the treatments differ." },
        { lead: "Both can pass to people and other pets.", text: "Ringworm can spread to people and other animals, and fur mites can mildly irritate people’s skin, so wash your hands after handling her and keep her bedding and brushes to herself until it’s gone." },
        { lead: "The patches on 26 October.", text: "Two close photos are in her photos above, the closer one here." }
      ],
      sources: [
        { name: "Merck Veterinary Manual, Skin Disorders of Rabbits (Laurie Hess, DVM, reviewed July 2026)", url: "https://www.merckvetmanual.com/all-other-pets/rabbits/skin-disorders-of-rabbits" },
        { name: "FirstVet, Ringworm in Rabbits", url: "https://firstvet.com/us/articles/ringworm-in-rabbits" },
        { name: "MediRabbit, Fungal Dermatitis (Esther van Praag, PhD)", url: "https://www.medirabbit.com/EN/Skin_diseases/Fungal/Fungal_en.htm" }
      ]
    },
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",
    coat:   "woolly",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "",
    status: "adopted",                         /* his word, 4 Nov 2026, about 9:24pm Tucson: "Pecan was purchased today"; home the same day (his rule, 27 Oct 2026, about 12:20pm Tucson: "the moment I tell you a rabbit was sold is also meaning it went home") */
    reservedOn: "2026-11-04",                  /* bought outright, which counts as reserved the same day (his rule, 7 Oct 2026) */
    soldOn: "2026-11-04",
    wentHome: "2026-11-04",
    ear:    "",
    weights: [],
    photo:  "photos/pecan.jpg",
    note:   "Long wavy coat, the woolliest of the fawn ones. Ears up and forward on 18 September, chin down on the brick."
  },

  /* MARSHMALLOW, the sixth, listed 19 Sept 2026. Two photographs from the same
     wall, same day; the sitting one is the card. "White" is his word; the eyes
     and nose are described as the photographs show them. */
  {
    name:   "Marshmallow",
    photos: [
      { src: "photos/marshmallow.jpg", date: "2026-09-18" },
      { src: "photos/marshmallow-2026-10-30.jpg", date: "2026-10-30", note: "Cured, sitting on my desk." },
      { src: "photos/marshmallow-2.jpg", date: "2026-09-18", note: "Flat out on the brick, eyes shut." },
      { src: "photos/marshmallow-patch-3.jpg", date: "2026-10-26", note: "Close up: the patch beside her nose." },
      { src: "photos/marshmallow-patch-1.jpg", date: "2026-10-26", note: "The patch across her nose, from the side." },
      { src: "photos/marshmallow-patch-2.jpg", date: "2026-10-26", note: "Her face from above, held still: the patch on her nose." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    /* CURED, AND $200 (31 Oct 2026; William, 30 Oct about 9:36pm, with a photo of her on his desk: "Also make sure that
       marshmallow goes to $200 and it's marked as cured"). His rule of 23 Oct: a medical markdown stays until the rabbit is
       healed; she is healed, so the health markdown ends. His rule of 30 Oct: a markdown is from the first price, with its
       reason, and "an older rabbit with no health issues gets marked down because it's an older rabbit": so $400 stays
       struck, the reason her age (born 27 Aug, a month before the September litter for sale beside her), a price that
       stays (dealStays, this rabbit's own: no Sale mark). The box keeps the record: cured, his 30 Oct photo in it; the
       26 Oct close-ups stay in her photos. Her steps: $400 on 19 Sept, $375 from 24 Sept, $350 from 17 Oct, $300 from
       21 Oct, $180 from 23 Oct, $150 from 26 Oct (the fur, in treatment), $200 from 31 Oct (cured). */
    price:  200,
    wasPrice: 400,
    dealOn:  "2026-10-31",
    dealKind: "age",
    dealStays: true,
    dealScope: "rabbit",
    dealNote: "She’s a month older than the September litter",
    dealTag:  "A month older, fur cured",
    repriced: [ { on: "2026-09-24", was: 400 }, { on: "2026-10-17", was: 375 }, { on: "2026-10-21", was: 350 }, { on: "2026-10-23", was: 300 }, { on: "2026-10-26", was: 180 }, { on: "2026-10-31", was: 150 } ],
    mark: {
      src:  "photos/marshmallow-2026-10-30.jpg",   /* his photo of 30 Oct, cured: here and in her strip, never the cover */
      alt:  "Marshmallow on 30 October, cured, sitting on a desk",
      lead: "Her fur patch is cured.",
      text: "In late October a patch of fur beside her nose was treated, for ringworm first; it could also have been fur mites, and it wasn’t tested. It has cleared: the photo here is from 30 October. The close photos of the patch from 26 October stay in her photos, as the record."
    },  /* listed at $375 on 19 Sep: the News log keeps that day, and says "Marshmallow $375 → $350" on 17 Oct and "$350 → $300" on 21 Oct */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "Doe",                             /* his word, 22 Oct 2026, 11:22am (row 23): "Doe, ready 22 Oct" */
    colour: "White",
    dob:    "2026-08-27",
    listedOn: "2026-09-19",
    ready:  "22 Oct",                          /* his word, the same tap: eight weeks old on 22 Oct 2026 (Round 125 prints it) */
    status: "adopted",                         /* his word, 31 Oct 2026, afternoon: "Marshmallow was taken by the same person who is currently paying for honey" (his rule of 25 and 27 Oct: sold means it went home, the same day; no day given, the day he said it) */
    reservedOn: "2026-10-31",
    soldOn: "",
    wentHome: "2026-10-31",
    partsFrom: "2026-10-31",                   /* on Honey's plan from the day she went home; her meter fills after Honey's (Honey's planNext); no amount typed here: the pair's dollars are on Honey */
    paidOff: "",
    ear:    "",
    weights: [],
    photo:  "photos/marshmallow.jpg",
    /* feature: true came off on 31 Oct 2026 when she went home; she led the front page from 27 Sept (Butterscotch sold). The lead passed to Coconut by the same rule: the dearest rabbit available, first on the rail, settled on the brick with nothing holding it. */
    note:   "The white one of the six: pink nose, ruby eyes. Both ears down on 18 September; eyes shut in one of the photos."
  },

  /* THE FIRST PUREBREDS, listed 15 Oct 2026: S'Morri and Root Beer's three,
     born 18 Sept. William, with ten photographs from the brick by the fountain:
     "Post these two bunnies on the website. This is from the pure line. Sable
     point and tort", then the third ("I had to separate it because he looks
     like his twin brother"), then "correction, there's no gender": so no sex
     is printed. The names and the lines are Claude's, from the photographs,
     as for the August six. Each photograph is cut the way the August ones
     were (listingphoto.py, the 4:3 window slid down the frame so the whole
     rabbit and the ledge are in; Marshmallow's framing the reference, his
     ask). Dated the day they arrived. The varieties are the parents' card
     words: Sable point (S'Morri's), Tortoise (Root Beer's). */
  {
    name:   "Latte",
    photos: [
      { src: "photos/latte.jpg", date: "2026-10-15" },
      { src: "photos/latte-2.jpg", date: "2026-10-15", note: "From the side, one eye open, flat on the brick." },
      { src: "photos/latte-3.jpg", date: "2026-10-15", note: "Flat out, eyes shut." },
      { src: "photos/latte-4.jpg", date: "2026-10-15", note: "Face down on the brick, eyes shut, both ears down." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  450,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Sable point",
    dob:    "2026-09-18",
    listedOn: "2026-10-15",
    ready:  "",
    status: "adopted",                         /* sold 17 Oct; home the same day (his rule, 27 Oct 2026, about 12:20pm Tucson: "the moment I tell you a rabbit was sold is also meaning it went home") */
    reservedOn: "2026-10-15",                  /* his word, 15 Oct 2026, evening: "latte was reserved on the 15th. so make sure you mark that" */
    soldOn: "2026-10-17",                      /* his word, 17 Oct 2026, early afternoon: "Mark latte as sold" (no day given: the day he said it) */
    wentHome: "2026-10-17",
    ear:    "",
    weights: [],
    photo:  "photos/latte.jpg",
    note:   "The pale one of the three: cream with grey-brown ears, nose and feet, a sable point. Both ears down on 15 October."
  },

  {
    name:   "Mocha",
    photos: [
      { src: "photos/mocha.jpg", date: "2026-10-15" },
      { src: "photos/mocha-2.jpg", date: "2026-10-15", note: "Face on, eyes shut, both ears down." },
      { src: "photos/mocha-3.jpg", date: "2026-10-15", note: "Flat out on the brick, eyes shut, the fountain behind." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  400,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Tortoise",
    dob:    "2026-09-18",
    listedOn: "2026-10-15",
    ready:  "",
    status: "adopted",                         /* sold 16 Oct; home the same day (his rule, 27 Oct 2026, about 12:20pm Tucson: "the moment I tell you a rabbit was sold is also meaning it went home"); until then "departed", with no day printed */
    reservedOn: "2026-10-16",                  /* sold outright, so reserved the same day (his rule, 7 Oct 2026) */
    soldOn: "2026-10-16",                      /* his word, 16 Oct 2026, afternoon: "Mocha has just been sold!! I'm delivering it right now" */
    wentHome: "2026-10-16",
    ear:    "",
    weights: [],
    photo:  "photos/mocha.jpg",
    note:   "Tortoise, the darker tort: warm brown with smoky grey-brown face, ears and haunches. Both ears down on 15 October."
  },

  {
    name:   "Nutmeg",
    photos: [
      { src: "photos/nutmeg.jpg", date: "2026-10-15" },
      { src: "photos/nutmeg-2.jpg", date: "2026-10-15", note: "Face on, eyes shut, both ears out to the sides." },
      { src: "photos/nutmeg-3.jpg", date: "2026-10-15", note: "From the side, one eye open, the fountain behind." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  400,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Tortoise",
    dob:    "2026-09-18",
    listedOn: "2026-10-15",
    ready:  "",
    status: "adopted",                         /* his word, 25 Oct 2026, about 12:11am Tucson: "nutmeg was dropped off home and sold on the same day as pancake" (Pancake: the 24th) */
    reservedOn: "2026-10-16",                  /* his word, 16 Oct 2026, 10:07am Tucson: "On the website, I want you to mark nutmeg as reserved" (no date given: the day he said it, as for Honey) */
    soldOn: "2026-10-24",                      /* the same day as Pancake, his word */
    wentHome: "2026-10-24",                    /* "dropped off home ... on the same day as pancake" */
    ear:    "",
    weights: [],
    photo:  "photos/nutmeg-3.jpg",                /* the cover by eye (24 Oct 2026, Round 131, his "Fix old listings too"): its first photo had the top of its head on the frame's edge; this one shows all of it, facing right, with room */
    note:   "Tortoise like Mocha and hard to tell apart: a shade warmer and fluffier on 15 October, one ear down and one out to the side."
  },

  /* TANGO AND ROOT BEER'S LITTER, born 5 Nov 2026 (four born, three raised), listed together and OPENING 5 DEC 2026 AT 6 PM ARIZONA.
     William, 4 Dec 2026, 8:46pm: "All three of these rabbits will be posted at 6 PM tomorrow. I want you to have a countdown on our
     website leading up to it as well, like how we usually do" and "No rabbits will be posted until 6 PM tomorrow": opensAt for all
     three (shown before it with the count; Reserve and Buy open at it), listedOn the opening day as for the 25 Nov launch.
     SUNFLOWER: William, 4:10pm, with six photos and a clip: the cover is the photo with two flowers on the head; the name Sunflower;
     $475; his top pick of the litter and his favorite of all the babies raised here so far; the fluffiest of the litter; gentle and
     calm. COLOUR CORRECTED 4 Dec, 8:46pm: Broken orange (white with orange patches, as Tango; the litter's own 9 Nov captions read two
     broken orange and one tort). Broken tortoise had been Claude's recommendation that evening; William asked Claude to work out the
     colours of all three. The dearest rabbit available, so Sunflower leads the front page (rule of 27 Sept).
     THE CLIPS: each clip's own sound removed before the pipeline (people talking nearby in a public place) and cut to a stretch of
     stroking on the ledge, before any lift with passers-by behind (who stay only as an out-of-focus blur); the whole clips as filmed
     are kept off the site. Photos with a passer-by behind are cut so no one is in the frame. Photos dated the day they arrived; no
     place given, so none printed. Sex stays blank until William gives it as a field (the rule). */
  {
    name:   "Sunflower",
    photos: [
      { src: "photos/sunflower.jpg", date: "2026-12-04", note: "Two pink flowers on the head." },
      { src: "photos/sunflower-2.jpg", date: "2026-12-04", note: "Face on." },
      { src: "photos/sunflower-3.jpg", date: "2026-12-04" },
      { src: "photos/sunflower-4.jpg", date: "2026-12-04", note: "A leaf on the head." },
      { src: "photos/sunflower-5.jpg", date: "2026-12-04" },
      { src: "photos/sunflower-6.jpg", date: "2026-12-04" },
      { video: "videos/sunflower.mp4", poster: "photos/sunflower-video.jpg", date: "2026-12-04", note: "Calm while being stroked." }
    ],
    price:   475,
    breed:   "Holland Lop",
    mother:  "tango",
    father:  "rootbeer",
    sex:     "",
    colour:  "Broken orange",                  /* corrected 4 Dec 2026, 8:46pm (above) */
    dob:     "2026-11-05",
    listedOn: "2026-12-05",
    ready:   "",
    status:  "adopted",
    reservedOn: "2026-12-07",
    pairWith: "Ginger",
    seenOn:  "2026-12-07",
    soldOn:  "2026-12-16",
    wentHome: "2026-12-16",
    ear:     "",
    weights: [],
    photo:   "photos/sunflower.jpg",
    opensAt: "2026-12-05T18:00:00-07:00",
    /* feature: true came off on 7 Dec 2026 when Sunflower was reserved with Ginger: by the rule of 27 Sept the lead passes to the dearest rabbit available (Snickerdoodle, $450). */
    note:    "My top pick of this litter, and my favorite of all the babies I have raised. The fluffiest of the three, white with soft orange patches, and gentle and calm when handled."
  },

  /* GINGER: William, 4 Dec 2026, 8:44pm, with three photos and a clip: "This is the second rabbit from Tango's litter / This one will go
     for $450 / Figure out a name for it / And figure out its color ... It's the only one of that color from the litter and looks like
     it's dad. It's also very calm and fluffy". Name Claude's (a plant like Sunflower, a soda like Root Beer); colour Tortoise, as Root
     Beer (the litter's one tort in its 9 Nov captions). Two photos had a passer-by behind and are cut without them. */
  {
    name:   "Ginger",
    photos: [
      { src: "photos/ginger.jpg", date: "2026-12-04", note: "Face on." },
      { src: "photos/ginger-2.jpg", date: "2026-12-04" },
      { src: "photos/ginger-3.jpg", date: "2026-12-04", note: "Stretched out on the ledge." },
      { video: "videos/ginger.mp4", poster: "photos/ginger-video.jpg", date: "2026-12-04", note: "Calm while being stroked." }
    ],
    price:   450,
    breed:   "Holland Lop",
    mother:  "tango",
    father:  "rootbeer",
    sex:     "",
    colour:  "Tortoise",
    dob:     "2026-11-05",
    listedOn: "2026-12-05",
    ready:   "",
    status:  "adopted",
    reservedOn: "2026-12-07",
    pairWith: "Sunflower",
    pairOff: 20,
    seenOn:  "2026-12-07",
    soldOn:  "2026-12-16",
    wentHome: "2026-12-16",
    ear:     "",
    weights: [],
    photo:   "photos/ginger.jpg",
    opensAt: "2026-12-05T18:00:00-07:00",
    note:    "The only tort of the litter, and the one that takes after the father, Root Beer. Very calm and very fluffy."
  },

  /* MARIGOLD: William, 4 Dec 2026, 8:46pm, with three photos and a clip: "This is the final rabbit from Tango's litter / This one will go
     for $450 / It has a more prominent mustache than the other one / And it's also smaller / Overall though, it still has a great
     temperament". Name Claude's (a flower, beside Sunflower); colour Broken tortoise (white with orange patches and the darker
     tort shading on the nose and ears, his "mustache"). */
  {
    name:   "Marigold",
    photos: [
      { src: "photos/marigold.jpg", date: "2026-12-04", note: "Face on, the mustache in view." },
      { src: "photos/marigold-2.jpg", date: "2026-12-04" },
      { src: "photos/marigold-3.jpg", date: "2026-12-04" },
      { video: "videos/marigold.mp4", poster: "photos/marigold-video.jpg", date: "2026-12-04", note: "Calm while being stroked." }
    ],
    price:   450,
    breed:   "Holland Lop",
    mother:  "tango",
    father:  "rootbeer",
    sex:     "",
    colour:  "Broken tortoise",
    dob:     "2026-11-05",
    listedOn: "2026-12-05",
    ready:   "",
    status:  "adopted",                        /* his words, 3:49pm 11 Dec 2026: "mark Marigold as picked up and sold" */
    reservedOn: "2026-12-06",                  /* his words, 3:37pm 6 Dec 2026: "Marigold was just spoken for and had the $50 deposit put down on it" */
    seenOn:  "2026-12-06",                     /* the same message: "they were able to see it today" and "Make sure you mark that they saw it today in person" (the day only, never an hour or a name) */
    soldOn:  "2026-12-11",                     /* the day he said it; the plan of 6 Dec had been "between the 11th and the 12th" */
    wentHome: "2026-12-11",
    ear:     "",
    weights: [],
    photo:   "photos/marigold.jpg",
    opensAt: "2026-12-05T18:00:00-07:00",
    note:    "A little smaller, with a more prominent mustache, and a great temperament."
  },

  /* Cinnamony and Root Beer's Holland Lops, born 28 Oct 2026: Release A, opening 25 Nov at 6 PM Arizona.
     Seven offered from the eight born; Cinnabun, the eighth, is kept here (his words, 9:07pm 13 Dec 2026) and shown from 13 Dec.
     Names, prices, colours and descriptions follow Claude's owner-attributed handoff of 24 Nov 2026.
     Sex remains blank until William supplies it. Cocoa's third photo is held for its crop/privacy conflict;
     Cookie's unsupported lookout description is omitted. Original clips from 24 Nov added after byte-exact recovery on 25 Nov. */
  {
    name:   "Snickerdoodle",
    photos: [
      { src: "photos/snickerdoodle.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/snickerdoodle-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Face on, ears down, the white mark on the forehead." },
      { video: "videos/snickerdoodle.mp4", poster: "photos/snickerdoodle-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   425,                              /* his words, 3:59pm 14 Dec 2026: "make snickerdoodle $425 just so it doesn't clash with the new bunnies and shows more separation"; shown as a markdown like the others (his answer, about 4:20pm) */
    wasPrice: 450,                             /* the first price, listed 25 Nov 2026 */
    dealOn:   "2026-12-14",
    dealTag:  "Priced apart",
    dealNote: "Priced apart from our new litters",
    dealStays: true,
    dealScope: "rabbit",
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Blue tortoise",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status:  "available",                      /* reservation cancelled: his words, 29 Nov 2026, 10:48pm: "Remove our four reserved rabbits. They got canceled" (Snickerdoodle, Mochi, Pepper, Coconut) */
    reservedOn: "",
    soldOn:  "",
    ear:     "",
    weights: [],
    photo:   "photos/snickerdoodle.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    /* feature: true came off at 4:03pm 27 Nov 2026, when Snickerdoodle was reserved: the lead passes to Sprinkles ($420), the dearest rabbit available (rule of 27 Sept). */
    /* feature: true, restored 30 Nov 2026, came off on 4 Dec 2026 when Sunflower ($475) was listed: by the rule of 27 Sept the lead passes to the dearest rabbit available. */
    /* feature: true, restored 7 Dec 2026, came off on 14 Dec 2026 when Plum ($500) was listed: by the rule of 27 Sept the lead passes to the dearest rabbit available. */
    note:    "A warm fawn coat with blue-grey ears, and the only clear white mark on the forehead in the litter."
  },

  {
    name:   "Mochi",
    photos: [
      { src: "photos/mochi.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/mochi-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Lying flat on the stone." },
      { src: "photos/mochi-3.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Face on." },
      { video: "videos/mochi-b.mp4", poster: "photos/mochi-b-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   400,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status:  "adopted",                        /* his word, 4 Dec 2026, 9:14pm Tucson: "Also, Mochi got sold today"; home the same day (his rule, 27 Oct 2026: "the moment I tell you a rabbit was sold is also meaning it went home"). Before it: the reservation cancelled 29 Nov 2026 (his words that night, 10:48pm) */
    reservedOn: "2026-12-04",                  /* sold outright, which counts as reserved the same day (his rule, 7 Oct 2026) */
    soldOn:  "2026-12-04",
    wentHome: "2026-12-04",
    ear:     "",
    weights: [],
    photo:   "photos/mochi.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "The heaviest of the litter: round and soft, pale grey with darker ears and feet."
  },

  {
    name:   "Sprinkles",
    photos: [
      { src: "photos/sprinkles.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/sprinkles-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Face on." },
      { src: "photos/sprinkles-3.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Curled up, face tucked." },
      { video: "videos/sprinkles.mp4", poster: "photos/sprinkles-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   420,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status:  "adopted",                        /* his words, 4:37pm 13 Dec 2026: "Also sprinkles was fully paid and picked up. today" */
    reservedOn: "2026-12-11",                  /* his words, 7:29pm 11 Dec 2026: "Also, sprinkles was just reserved today" */
    soldOn:  "2026-12-13",                     /* paid in full the day he said it */
    wentHome: "2026-12-13",
    ear:     "",
    weights: [],
    photo:   "photos/sprinkles.jpg",
    /* The lead returned to Snickerdoodle on 30 Nov 2026 after the reservation was cancelled. */
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "The smallest of the litter, with a small, faint white mark on the forehead."
  },

  {
    name:   "Cocoa",
    photos: [
      { src: "photos/cocoa.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/cocoa-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Asleep, face on." },
      { video: "videos/cocoa.mp4", poster: "photos/cocoa-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   400,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status:  "available",
    soldOn:  "",
    ear:     "",
    weights: [],
    photo:   "photos/cocoa.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "The sleepy one: asleep in most of its photos."
  },

  {
    name:   "Cookie",
    photos: [
      { src: "photos/cookie.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/cookie-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Face on, ears out." },
      { video: "videos/cookie.mp4", poster: "photos/cookie-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   400,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status: "adopted",                         /* his words, 2026-12-24 13:17: "cookie as sold, and picked up today and fully paid off" */
    reservedOn: "2026-12-11",
    deposit: 50,                               /* his answer, 7:25pm 19 Dec 2026, to "How much deposit did you receive for Cookie": "$50" */
    soldOn: "2026-12-24",                      /* the day he said it */
    wentHome: "2026-12-24",                    /* the same message */
    ear:     "",
    weights: [],
    photo:   "photos/cookie.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "A plush, dense coat. Crumb is its near-identical twin."
  },

  {
    name:   "Crumb",
    photos: [
      { src: "photos/crumb.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/crumb-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Stretched out on the ledge." },
      { src: "photos/crumb-3.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Face on, eyes half shut." },
      { src: "photos/crumb-4.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Asleep, ears out." },
      { video: "videos/crumb.mp4", poster: "photos/crumb-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   400,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status: "reserved",                        /* his words, 10:52am Arizona on 2 Jan 2027, in the website chat, with a screenshot of the $50 received: "Also, I want you to mark crumb as reserved today" */
    reservedOn: "2027-01-02",                  /* the day he said it */
    deposit: 50,                               /* the standard $50 (his rule, 19 Dec 2026: "If anybody is reserved, it always has a deposit") */
    seenClip: { video: "videos/crumb-seen.mp4", seconds: 174, sound: true, on: "2027-01-01" },   /* his words, about 11:07am Arizona on 2 Jan 2027, in the website chat, with the video: "This is the video they got when they first saw crumb" and "The video was taken yesterday". The clip keeps his voice, on his word ("Make sure you also have the voice in the video"); one short span is silent */
    planPickup: "2027-01-03",                  /* his words, about 11:07am Arizona on 2 Jan 2027, in the website chat (the town he named is left out): "crumb is going to be delivered tomorrow" */
    planPickupHow: "delivery",                 /* the same message: a delivery, he brings it */
    soldOn:  "",
    ear:     "",
    weights: [],
    photo:   "photos/crumb.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "Cookie's near-identical twin."
  },

  {
    name:   "Pepper",
    photos: [
      { src: "photos/pepper.jpg", date: "2026-11-24", place: "La Encantada, Tucson" },
      { src: "photos/pepper-2.jpg", date: "2026-11-24", place: "La Encantada, Tucson", note: "Lying on the stone, from the side." },
      { video: "videos/pepper.mp4", poster: "photos/pepper-video.jpg", date: "2026-11-24", place: "La Encantada, Tucson" }
    ],
    price:   400,
    breed:   "Holland Lop",
    mother:  "lop",
    father:  "rootbeer",
    sex:     "",
    colour:  "Sable point",
    dob:     "2026-10-28",
    listedOn: "2026-11-25",
    ready:   "",
    status: "adopted",                         /* his words, 2026-12-24 11:59: "pepper was fully paid for and delivered today" */
    reservedOn: "2026-12-18",
    deposit: 200,
    soldOn: "2026-12-24",                      /* the day he said it */
    wentHome: "2026-12-24",                    /* the same message */
    ear:     "",
    weights: [],
    photo:   "photos/pepper.jpg",
    opensAt: "2026-11-25T18:00:00-07:00",
    note:    "Our little wolf: a dark face and ears on a soft grey coat, the darkest of the litter."
  },

  /* Saffron and Odyssey's litter of 21 Oct 2026, seven raised, listed 2026-11-14: Poppyseed, Sage, Lavender, Malbec, Truffle, Licorice, Espresso. The usual rules (his tap of 7:42am 14 Nov): payment plans, 20% off a second; ready to go home from 14 Nov (his words of 7:39am). */
  {
    name:   "Poppyseed",
    photos: [
      { src: "photos/poppyseed.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/poppyseed-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Tucked into a round ball, head low." },
      { video: "videos/poppyseed.mp4", poster: "photos/poppyseed-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Petted on a stone ledge, then filmed from the front and from above." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  375,   /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 9:50pm 13 Nov 2026: "This rabbit will be $400 and it will be the highlight of the litter overall") */
    wasPrice: 400,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-11-17",
    dealTag:  "Making room",
    dealNote: "Making room for our big Holland Lop litter",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Blue",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",                         /* his words, 6:21pm 15 Dec 2026: "Poppyseed seed was picked up and seen today in person" (QUEUE 57; picked up means it went home that day; the payment plan keeps running, as Honey's did). Before: reserved; his words, 6:49pm 13 Dec 2026: "Also, PoppySeed was just reserved today" (before: reserved 5 Dec, the deposit moved to Ginger 7 Dec, available again) */
    reservedOn: "2026-12-13",
    partsFrom: "2026-12-13",                    /* his words, 7:44pm 13 Dec 2026: "poppy seed will be paid on a payment plan"; the first payment came in today (his answer, 7:50pm) */
    planPaid: 100,                             /* his words, 25 Dec 2026, 22:16: "$100 total received for poppy overall" (it was 50) */
    soldOn: "",                                /* not paid off: nothing about money in his 15 Dec words */
    wentHome: "2026-12-15",                    /* his words, 6:21pm 15 Dec 2026: "picked up ... today" */
    seenOn:  "2026-12-15",                     /* the same message: "seen today in person" (the day only, never an hour or a name) */
    ear:    "",
    weights: [],
    photo:  "photos/poppyseed.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    /* Feature moved to Snickerdoodle for the 25 Nov launch, by the dearest-available rule of 27 Sept. */
    note:   "Blue: soft blue-grey all over, the belly the same as the back. The highlight of the litter: extremely small, with exceptionally small ears and a consistent, plush coat. Crouched in profile on 13 November, and petted on the stone ledge in the clip."
  },

  {
    name:   "Sage",
    photos: [
      { src: "photos/sage.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/sage-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Sitting up in profile, ears up." },
      { src: "photos/sage-3.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Sitting, turned toward the camera." },
      { video: "videos/sage.mp4", poster: "photos/sage-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Held in a hand on a stone ledge, then filmed from a step back." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  360,   /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 9:52pm 13 Nov 2026: "This rabbit will be $385") */
    wasPrice: 385,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-11-17",
    dealTag:  "Making room",
    dealNote: "Making room for our big Holland Lop litter",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Blue",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",                         /* his words, 5:16pm 12 Dec 2026: "Sage was just picked up and sold. today" */
    reservedOn: "2026-12-08",                  /* his words, 3:55pm 8 Dec 2026, with the payment screenshot: "$50 deposit received for sage!" */
    deposit: 50,
    soldOn: "2026-12-12",                      /* the day he said it, the Saturday planned on 9 Dec */
    wentHome: "2026-12-12",
    ear:    "",
    weights: [],
    photo:  "photos/sage.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Blue: soft blue-grey all over, the belly the same as the back. A very beautiful body; the ears a little longer. Sitting up to face the camera on 13 November, and held in a hand in the clip."
  },

  {
    name:   "Lavender",
    photos: [
      { src: "photos/lavender.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/lavender-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Stretched long, in profile." },
      { src: "photos/lavender-3.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "From behind, ears up." },
      { video: "videos/lavender.mp4", poster: "photos/lavender-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Picked up to show its belly, then set back on the stone ledge." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  360,   /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 9:53pm 13 Nov 2026: "$385" (and 9:52pm: "Same thing for the other gray")) */
    wasPrice: 385,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-11-17",
    dealTag:  "Making room",
    dealNote: "Making room for our big Holland Lop litter",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Blue",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",
    reservedOn: "2026-11-22",
    soldOn: "2026-11-22",
    wentHome: "2026-11-22",                    /* his words, 22 Nov 2026, 8:13pm: "lavender was just sold today"; sold means reserved and went home that day (his rule, 7 and 27 Oct) */
    ear:    "",
    weights: [],
    photo:  "photos/lavender.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Blue: soft blue-grey all over, the belly the same as the back. A very beautiful body; the ears a little longer. Crouched on 13 November, turned toward the camera, and picked up to show its belly in the clip."
  },

  {
    name:   "Malbec",
    photos: [
      { src: "photos/malbec.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/malbec-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Crouched, eyes half closed." },
      { video: "videos/malbec.mp4", poster: "photos/malbec-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "On a stone ledge, filmed from the side and the front." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  325,   /* his words, about 9:50am Arizona on 27 Dec 2026, in the website chat: "Make Malbec $325" */ /* $350 until then */ /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 9:57pm 13 Nov 2026: "This bun will go for $385 and is the highlight of the black litter") */
    wasPrice: 385,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-12-27",
    dealTag:  "In line with the new litter",
    dealNote: "Priced in line with our new rabbits",
    dealNoteEs: "Precio a la par de nuestros conejos nuevos",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    dealScope: "rabbit",
    repriced: [{ on: "2026-11-17", was: 385 }, { on: "2026-12-23", was: 360 }, { on: "2026-12-27", was: 350 }],
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Black",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "reserved",                        /* his words, about 6:52pm and about 6:55pm Arizona on 27 Dec 2026, in the website chat (two messages): "Put Malbec on the payment plan and refer to all the information, this was just received today" (with a screenshot of his own lines: "Received $100 deposit for Malbec", "$100 contributed to the payment plan", "$225 left over"), then "Projected to come home January 8, and it wasn't seen in person" */
    reservedOn: "2026-12-27",                  /* the day he said it */
    partsFrom: "2026-12-27",                   /* on a payment plan from its first payment, that day (the same message) */
    planPaid: 100,                             /* the same message */
    planPickup: "2027-01-08",                  /* the same message (the day only) */
    seenClip: { video: "videos/malbec-seen.mp4", seconds: 57, sound: false },   /* his words, about 7:38pm to 7:41pm Arizona on 27 Dec 2026, in the website chat: "the bunny was seen on a video that I sent them, so that was the first time they saw it and it was a catered video that I took immediately" and "I'll send you the video so you can have it linked as a proof. so people want to see the video they can click it". No day is written: he gave none. The clip has no sound: it was filmed for one buyer and nobody here listened to it */
    soldOn: "",
    ear:    "",
    weights: [],
    photo:  "photos/malbec.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Black: soft black all over, the belly the same as the back. The highlight of the blacks, with the smallest ears of the four. Crouched on 13 November, eyes half closed, and filmed from the side and the front in the clip."
  },

  {
    name:   "Truffle",
    photos: [
      { src: "photos/truffle.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { video: "videos/truffle.mp4", poster: "photos/truffle-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Sniffing a hand on a stone ledge, then filmed from all around." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,   /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 10:05pm 13 Nov 2026: "$375") */
    wasPrice: 375,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-11-17",
    dealTag:  "Making room",
    dealNote: "Making room for our big Holland Lop litter",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Black",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",                         /* his words, 2026-12-24 22:29: "Truffle was picked up today" */
    reservedOn: "2026-12-09",                  /* paid outright counts as reserved the same day (the rule of 7 Oct) */
    soldOn: "2026-12-09",                      /* still here; a minute later: "Pick up to be determined" (no pickup day until he gives one) */
    wentHome: "2026-12-24",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/truffle.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Black: soft black all over, the belly the same as the back. Crouched in profile on 13 November, and sniffing a hand in the clip, then filmed from all around."
  },

  {
    name:   "Licorice",
    photos: [
      { src: "photos/licorice.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/licorice-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Crouched, ears up." },
      { video: "videos/licorice.mp4", poster: "photos/licorice-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Held up to show its belly, then back down on the stone ledge." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price: 225, /* written into the record the day it was reserved: the clock block at the foot of this file acts only while it is available */
    wasPrice: 375,                             /* the first price, listed 14 Nov 2026 */
    dealOn: "2026-12-23",
    repriced: [{on: "2026-11-17", was: 375}, {on: "2026-12-23", was: 350}],
    dealKind: "health",
    dealScope: "rabbit",
    dealNoteEs: "Tiene dislocada una de las uñas de afuera, así que el precio es bajo: la diferencia es para el veterinario",
    dealTag: "A dislocated claw, priced for the vet",
    dealNote: "One outer claw is dislocated, so the price is low: the difference is for the vet",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Black",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",                         /* his words, 29 Dec 2026, in the website chat: "Licorice has just been picked up. paid and sold." */
    reservedOn: "2026-12-28",                  /* the day he said it */
    deposit: 50,                               /* the same message */
    seenClip: { video: "videos/licorice-seen.mp4", seconds: 137, sound: false, on: "2026-12-28" },   /* his words, about 8:10pm Arizona on 28 Dec 2026, in the website chat, with the deposit: "It was first seen on video" and "Here is the video". No day is written: he gave none. The clip has no sound: it was filmed for one buyer and nobody here listened to it */
    soldOn: "2026-12-29",                      /* the day he said it */
    wentHome: "2026-12-29",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/licorice.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note: "Black: soft black all over, the belly the same as the back. Long in profile, head up, on 13 November, and held up to show its belly in the clip. Licorice was playing in its cage and dislocated one of its outer claws. The claw is still attached and doesn't bother Licorice one bit. For a pet rabbit, not a digging one, it doesn't affect daily life.",
  },

  {
    name:   "Espresso",
    photos: [
      { src: "photos/espresso.jpg", date: "2026-11-13", place: "La Encantada, Tucson" },
      { src: "photos/espresso-2.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Crouched long, eyes narrowed to a squint." },
      { src: "photos/espresso-3.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Crouched, head turned toward the camera." },
      { video: "videos/espresso.mp4", poster: "photos/espresso-video.jpg", date: "2026-11-13", place: "La Encantada, Tucson", note: "Stretched out on a stone ledge, then up and looking around." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,   /* his words, 16 Nov 2026, 11:32pm: "decrease the price of each Netherland dwarf by $25 ... because our big Holland lop litter is coming in a few days from now" (the first price: his words, 10:30pm 13 Nov 2026: "$375" (and "the little lively wormy picture")) */
    wasPrice: 375,                             /* the first price, listed 14 Nov 2026 */
    dealOn:   "2026-11-17",
    dealTag:  "Making room",
    dealNote: "Making room for our big Holland Lop litter",
    dealStays: true,                           /* the new price, not a sale: he gave no last day */
    breed:  "Netherland Dwarf cross",
    mother: "saffron",
    father: "odyssey",
    sex:    "",
    colour: "Black",
    dob:    "2026-10-21",
    listedOn: "2026-11-14",
    ready:  "14 Nov",   /* his words, 7:39am 14 Nov 2026 (list row 260): "as soon as the 14th, but ultimately whenever people take them home" */
    status: "adopted",                         /* his words, 1:48am Arizona on 24 Dec 2026, in the website chat: "Espresso was also sold and picked up yesterday" */
    reservedOn: "2026-12-02",   /* his word, 10:37pm 2 Dec 2026: "It's been reserved" */
    deposit: 50,                               /* his words, about 10:37pm 2 Dec 2026: $50 deposit received, $300 due at pickup; shown as the paid-so-far bar by his word, 4:00pm 19 Dec 2026: "for every rabbit that has a $50 deposit, show the same payment scale" */
    soldOn: "2026-12-23",                      /* the day he said it */
    wentHome: "2026-12-23",                    /* the same message */
    ear:    "",
    weights: [],
    photo:  "photos/espresso.jpg",
    opensAt: "2026-11-14T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Black: soft black all over, the belly the same as the back. A lively one, stretched out on the stone ledge on 13 November, and up and looking around in the clip."
  },

  /* S'Morri and Root Beer's litter of 19 Oct 2026, three raised, listed Thu 12 Nov 2026: Blueberry, Chai and Juniper. One rabbit per customer; no payment plan, paid in full at pickup. */
  {
    name:   "Blueberry",
    photos: [
      { src: "photos/blueberry.jpg", date: "2026-11-12", place: "La Encantada, Tucson" },
      { src: "photos/blueberry-2.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Sitting up, closer, facing the camera." },
      { src: "photos/blueberry-3.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Sitting tall, looking over its shoulder." },
      { src: "photos/blueberry-4.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Lying down, from the side." },
      { src: "photos/blueberry-5.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Tucked in, facing the camera." },
      /* (Round 193k, 13 Nov 2026) his clip, IMG_2012.mov, filmed 12 Nov 9:50am, sent 11:23am; through video.py */
      { video: "videos/blueberry.mp4", poster: "photos/blueberry-video.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Petted on a stone ledge, then picked up and held." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  450,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Blue tortoise",
    dob:    "2026-10-19",
    listedOn: "2026-11-12",
    ready:  "12 Nov",   /* his checked day for the litter (10 Nov 2026) */
    status: "adopted",                         /* his words, 12:39pm Sun 15 Nov 2026: "blueberry was taken home yesterday" */
    reservedOn: "2026-11-12",   /* his words, 6:13pm 12 Nov 2026: "Juniper and blueberry are sold. Blueberry is going home tomorrow, and Juniper is going home on Sunday"; 6:14pm: "you could mark them as reserved until the pick up date". */
    soldOn: "",                                /* no sold date given: paid in full at pickup is the listing's rule, and he named only the day it left */
    wentHome: "2026-11-14",                    /* Saturday 14 Nov 2026, the real day (Friday the 13th had been the plan) */
    ear:    "",
    weights: [],
    photo:  "photos/blueberry.jpg",
    onePer: true,                              /* one rabbit per customer: never one of two (the 20% for a second does not apply) */
    noPlan: true,                              /* no payment plan: reserved or bought, the rest paid in full at pickup */
    opensAt: "2026-11-12T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    /* feature: true came off at 6:13pm 12 Nov 2026, when Blueberry was reserved: the lead passes to Chai, the dearest rabbit available (rule of 27 Sept). */
    note:   "Blue tortoise: soft blue-grey all over, paler underneath, and very fluffy. Sitting up to face the camera on 12 November. No payment plan: paid in full at pickup."
  },

  {
    name:   "Chai",
    photos: [
      { src: "photos/chai.jpg", date: "2026-11-12", place: "La Encantada, Tucson" },
      { src: "photos/chai-2.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Lying down, from the side: the dark nose, ears and feet." },
      { src: "photos/chai-3.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "In the shade, facing the camera: the dark mask around the nose." },
      /* (Round 193k, 13 Nov 2026) his clip, IMG_1986_6.mov, filmed 12 Nov 9:30am, sent 11:38am; through video.py */
      { video: "videos/chai.mp4", poster: "photos/chai-video.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Petted on a stone ledge, then picked up and held." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  425,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Sable point",
    dob:    "2026-10-19",
    listedOn: "2026-11-12",
    ready:  "12 Nov",   /* his checked day for the litter (10 Nov 2026) */
    status: "adopted",                         /* his words, 8:01am Mon 16 Nov 2026: "our last Holland lops that were reserved went home yesterday" / "Juniper and chai" */
    reservedOn: "2026-11-12",   /* his words, 8:00pm 12 Nov 2026: "Chai was just sold. Well, technically reserved, and it's gonna be picked up tomorrow afternoon" (as Blueberry and Juniper, 6:14pm: "you could mark them as reserved until the pick up date"). The pickup had been planned for Fri 13 Nov, afternoon. */
    soldOn: "",                                /* no sold date given: paid in full at pickup is the listing's rule, and he named only the day it left */
    wentHome: "2026-11-15",                    /* Sunday 15 Nov 2026, the day he named on the 16th ("yesterday"); Friday the 13th had been the plan */
    ear:    "",
    weights: [],
    photo:  "photos/chai.jpg",
    onePer: true,                              /* one rabbit per customer: never one of two (the 20% for a second does not apply) */
    noPlan: true,                              /* no payment plan: reserved or bought, the rest paid in full at pickup */
    opensAt: "2026-11-12T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    /* feature: true came off at 8:00pm 12 Nov 2026, when Chai was reserved: the lead passes to Coconut, the dearest rabbit available and the only one (rule of 27 Sept). Chai led the front page from 6:13pm. */
    note:   "Sable point: cream with a smoky grey-brown nose, ears and feet. Tucked in on 12 November, one ear out to the side. No payment plan: paid in full at pickup."
  },

  {
    name:   "Juniper",
    photos: [
      { src: "photos/juniper.jpg", date: "2026-11-12", place: "La Encantada, Tucson" },
      { src: "photos/juniper-2.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Tucked in, half turned to the camera." },
      { src: "photos/juniper-3.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Face on, chin on the stone, both ears out." },
      /* (Round 193k, 13 Nov 2026) his clip, IMG_1951.mov, filmed 12 Nov 9:21am, sent 11:44am; through video.py */
      { video: "videos/juniper.mp4", poster: "photos/juniper-video.jpg", date: "2026-11-12", place: "La Encantada, Tucson", note: "Petted on a stone ledge, then picked up and held." },
      { src: "photos/coming-soon-3.png", note: "In my hands, so you can see how big it really is." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  425,
    breed:  "Holland Lop",
    mother: "smorri",
    father: "rootbeer",
    sex:    "",
    colour: "Blue tortoise",
    dob:    "2026-10-19",
    listedOn: "2026-11-12",
    ready:  "12 Nov",   /* his checked day for the litter (10 Nov 2026) */
    status: "adopted",                         /* his words, 8:01am Mon 16 Nov 2026: "our last Holland lops that were reserved went home yesterday" / "Juniper and chai" */
    reservedOn: "2026-11-12",   /* his words, 6:13pm 12 Nov 2026 (as Blueberry's) */
    soldOn: "",                                /* no sold date given: paid in full at pickup is the listing's rule, and he named only the day it left */
    wentHome: "2026-11-15",                    /* Sunday 15 Nov 2026, the day he named on the 16th ("yesterday") and the day planned */
    ear:    "",
    weights: [],
    photo:  "photos/juniper.jpg",
    onePer: true,                              /* one rabbit per customer: never one of two (the 20% for a second does not apply) */
    noPlan: true,                              /* no payment plan: reserved or bought, the rest paid in full at pickup */
    opensAt: "2026-11-12T18:00:00-07:00",           /* on sale from this moment (Arizona time): shown before it with its count; Reserve and Buy open at it */
    note:   "Blue tortoise, the warmer of the two: fawn-grey with blue-grey ears and a bright dark eye. Lying down on 12 November, one ear down and one out to the side. No payment plan: paid in full at pickup."
  },

  /* THE SEVEN OF 27 SEPTEMBER, listed 22 Oct 2026: Cinnamony and Frederick's last
     litter (his word through Codex that day: "Yes. They belong to Frederick &
     Cinamonia", the question being this litter). Photographed by him at the
     fountain on 22 Oct, each kit's photos closed by one clip (his grouping rule),
     18 photos and 7 clips verified by hash from the intake folder. The names are
     Claude's, at his word that day: "create names for each of these rabbits",
     "in a creative way, like how we've been doing it recently", "a funny name for
     that one" with its tongue out, and "names also correlate to their coat color,
     including any unique markings"; his veto open (row 116). The colour field
     waits for his word; no sex is printed ("there's no gender" at this age). Each
     photograph is cut the way the August ones were (listingphoto.py, 4:3, the
     whole rabbit and the ledge); the clips are the first through the HDR step of
     video.py. Price $350 each, his word. */

  {
    name:   "Marmalade",
    photos: [
      { src: "photos/marmalade.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/marmalade-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Head down on the brick, both ears up." },
      { video: "videos/marmalade.mp4", poster: "photos/marmalade-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,                               /* his word, 22 Oct 2026, 6:28pm: "Make every single one 350" */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",                            /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 23 Oct 2026, 8:41pm Tucson: "Marmalade was sold yesterday"; home the same day (his word, 26 Oct 2026, 8:36pm), shown at his tap of 27 Oct, 9:23am: "Show the day they went home" */
    reservedOn: "2026-10-22",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026) */
    soldOn: "2026-10-22",
    wentHome: "2026-10-22",
    partsFrom: "2026-10-22",                   /* his word, 30 Oct 2026, 10:06pm: "marmalade is on a payment plan too, only $50 has been put down"; the day the $50 came in was not said: the day it was sold and went home, the first day it could have been (his veto open) */
    paidOff: "2026-11-04",                     /* his word, 4 Nov 2026, about 9:24pm Tucson: "Marmalade was paid off today" (ahead of the 12 Nov projection) */
    planPaid: 350,                             /* paid in full on 4 Nov 2026 (was $50 of its $350, his word of 30 Oct) */
    planDue: "2026-11-12",                     /* his word, 30 Oct 2026, 10:17pm: "Marmalade is projected to finish on November 12. for the payments"; the record says "Paid off by 12 Nov 2026" */
    ear:    "",
    weights: [],
    photo:  "photos/marmalade.jpg",
    note:   "Deep golden, a white spot on its forehead. Sitting up on 22 October with ears up and dark eyes; held in the clip."
  },

  {
    name:   "Coconut",
    photos: [
      { src: "photos/coconut.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/coconut-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "On the brick in front of the spout, head low." },
      { src: "photos/coconut-3.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "From the side, ears back, flat out." },
      { video: "videos/coconut.mp4", poster: "photos/coconut-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  150,                               /* the price it was listed at when it sold: $150 from 6 PM on 14 Dec 2026 (his words, 3:59pm 14 Dec: "I also want to make coconut $150"; the reason, about 4:20pm: "Older rabbit, healthy"). Written into the record on 21 Dec 2026, because the clock blocks at the foot of this file act only on an available rabbit. Before it: $180 from 5 Dec (Christmas sale); $250 from 25 Nov (launch-day price kept, his word, 24 Nov 2026); 5 Nov 2026, 10:23pm: "make both white rabbits $285 each" (9:50pm: $300) */
    wasPrice: 350,                             /* the first price, 22 Oct 2026 ("Make every single one 350") */
    dealOn:   "2026-12-14",
    dealKind: "age",
    dealTag:  "Older, healthy",
    dealStays: true,
    dealScope: "rabbit",
    /* A SPECIAL, HIS WORDS 5 Nov 2026, 9:50pm and 9:51pm: "both of our white rabbits go down to $300 each ...
       This is basically a special because I need to clear up stock for all of these upcoming babies." No last
       day given, so none is printed; the SALE mark says it is a special. The two together are $500: BUNDLES, above. */
    dealNote: "Older than our new litters, and healthy",
    dealNoteEs: "Mayor que nuestras camadas nuevas, y con buena salud",
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "White",                           /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status:  "adopted",                        /* his words, 6:48pm 21 Dec 2026: "Mark coconut as sold ... today" and "It was picked up and seen today as well" (picked up means it went home that day). Before: available again from 29 Nov 2026, the reservation cancelled (his words, 10:48pm: "Remove our four reserved rabbits. They got canceled": Snickerdoodle, Mochi, Pepper, Coconut) */
    reservedOn: "2026-12-21",                  /* sold outright counts as reserved the same day (the rule of 7 Oct) */
    soldOn: "2026-12-21",                      /* the day he said it */
    wentHome: "2026-12-21",                    /* the same message: "picked up ... today" */
    seenOn:  "2026-12-21",                     /* the same message: "seen today" (the day only, never an hour or a name) */
    ear:    "",
    weights: [],
    photo:  "photos/coconut.jpg",
    /* feature: true came off on 14 Nov 2026, when Poppyseed was listed: by the rule of 27 Sept the lead passes to the dearest rabbit available, first on the rail. */
    note:   "White, with pink ears and ruby eyes; flat out on the brick on 22 October, and picked up and held in the clip."
  },

  {
    name:   "Dollop",
    photos: [
      { src: "photos/dollop.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/dollop-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Sitting up, one ear up and one down." },
      { video: "videos/dollop.mp4", poster: "photos/dollop-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,                               /* his word, 22 Oct 2026, 6:28pm: "Make every single one 350" */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",                            /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 23 Oct 2026, about 9:08pm Tucson: "Mark dollop as sold as today"; home the same day (his word, 26 Oct 2026, 8:36pm), shown at his tap of 27 Oct, 9:23am: "Show the day they went home" */
    reservedOn: "2026-10-23",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026) */
    soldOn: "2026-10-23",
    wentHome: "2026-10-23",
    ear:    "",
    weights: [],
    photo:  "photos/dollop.jpg",
    note:   "A dab of white on its nose; one ear up, one down on 22 October, flat on the brick. Picked up and held in the clip."
  },

  {
    name:   "Churro",
    photos: [
      { src: "photos/churro.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/churro-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "From the side, ears up, the spout behind." },
      { video: "videos/churro.mp4", poster: "photos/churro-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,                               /* his word, 22 Oct 2026, 6:28pm: "Make every single one 350" */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",                            /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 23 Oct 2026, 8:12pm Tucson: "Churro just got sold today"; home the same day (his word, 26 Oct 2026, 8:36pm), shown at his tap of 27 Oct, 9:23am: "Show the day they went home" */
    reservedOn: "2026-10-23",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026); written by the build */
    soldOn: "2026-10-23",
    wentHome: "2026-10-23",
    ear:    "",
    weights: [],
    photo:  "photos/churro.jpg",
    note:   "Cinnamon-tan, a sugar-white spot on its head (clearest in the clip): that's the name. One ear forward on 22 October."
  },

  {
    name:   "Pancake",
    photos: [
      { src: "photos/pancake.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/pancake-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "From the side, ears up, the spout behind." },
      { src: "photos/pancake-3.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Sitting up, both ears up, the brick wall behind." },
      { video: "videos/pancake.mp4", poster: "photos/pancake-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,                               /* his word, 22 Oct 2026, 6:28pm: "Make every single one 350" */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",                            /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 25 Oct 2026, about 12:07am Tucson: "mark pancake as sold yesterday ... Being the 24th"; home the same day (his rule, 27 Oct 2026, about 12:20pm Tucson: "the moment I tell you a rabbit was sold is also meaning it went home") */
    reservedOn: "2026-10-24",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026); written by the build */
    soldOn: "2026-10-24",                      /* the day he named */
    wentHome: "2026-10-24",
    ear:    "",
    weights: [],
    photo:  "photos/pancake.jpg",
    note:   "Sitting up on the brick by the fountain on 22 October, ears up, one ear darker at the tip; picked up and held in the clip."
  },

  {
    name:   "Oatmeal",
    photos: [
      { src: "photos/oatmeal.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/oatmeal-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Sitting up, ears up, the brick wall behind." },
      { src: "photos/oatmeal-3.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "From the side, ears up, the spout behind." },
      { video: "videos/oatmeal.mp4", poster: "photos/oatmeal-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  350,                               /* his word, 22 Oct 2026, 6:28pm: "Make every single one 350" */
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "Fawn",                            /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 25 Oct 2026, about 6:24pm Tucson: "oatmeal was purchased today", and "whenever I tell you a rabbit was purchased, that also means it went home" */
    reservedOn: "2026-10-25",                  /* no reservation date was given: sold outright, which counts as reserved the same day (his rule, 7 Oct 2026); written by the build */
    soldOn: "2026-10-25",                      /* purchased that day, his word */
    wentHome: "2026-10-25",                    /* purchased means it went home, his rule of the same message */
    ear:    "",
    weights: [],
    photo:  "photos/oatmeal.jpg",
    note:   "The frosted-looking coat of the seven. Face on, ears up, on the 22 October cover; held in the clip."
  },

  {
    name:   "Snowcone",
    photos: [
      { src: "photos/snowcone.jpg", date: "2026-10-22", place: "La Encantada, Tucson" },
      { src: "photos/snowcone-2.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Face on, both ears straight up." },
      { src: "photos/snowcone-3.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Flat on the brick, ears back, the spout behind." },
      { video: "videos/snowcone.mp4", poster: "photos/snowcone-video.jpg", date: "2026-10-22", place: "La Encantada, Tucson", note: "Picked up and held at the fountain." },
      { src: "photos/coming-soon-4.png", note: "Ears and head close up." },
      { src: "photos/coming-soon-5.png", note: "Eating, mid-hop, or sitting in the run." },
      { src: "photos/coming-soon-6.png", note: "Next to a littermate, for colour comparison." }
    ],
    price:  285,                               /* his word, 5 Nov 2026, 10:23pm: "make both white rabbits $285 each" (9:50pm: $300) */
    wasPrice: 350,                             /* the first price, 22 Oct 2026 ("Make every single one 350") */
    dealOn:   "2026-11-05",
    dealTag:  "Making room",
    /* A SPECIAL, HIS WORDS 5 Nov 2026, 9:50pm and 9:51pm: "both of our white rabbits go down to $300 each ...
       This is basically a special because I need to clear up stock for all of these upcoming babies." No last
       day given, so none is printed; the SALE mark says it is a special. The two together are $500: BUNDLES, above. */
    dealNote: "Making room for the babies on the way",
    breed:  "Holland Lop cross",
    mother: "lop",
    father: "angora",
    sex:    "",
    colour: "White",                           /* his word, 22 Oct 2026, 9:14pm (row 118): "Yes: two white, five fawn" */
    dob:    "2026-09-27",
    listedOn: "2026-10-22",
    ready:  "",
    status: "adopted",                         /* his word, 10 Nov 2026, 8:39pm Tucson: "Also, snowcone was sold today"; home the same day (his rule, 27 Oct 2026, about 12:20pm Tucson: "the moment I tell you a rabbit was sold is also meaning it went home") */
    reservedOn: "2026-11-10",                  /* sold outright, which counts as reserved the same day (his rule, 7 Oct 2026) */
    soldOn: "2026-11-10",
    wentHome: "2026-11-10",
    ear:    "",
    weights: [],
    photo:  "photos/snowcone.jpg",
    note:   "White, with ruby eyes; the one with its tongue out on 22 October: that's the name. Ears straight up in the other photos."
  }

];

/* LAUNCH-DAY PRICES (25 Nov 2026). His words, 24 Nov 2026, 4:09pm: "as soon as these guys go live, all of the other
   dwarf rabbits will be discounted by $50 across the board however, the $50 discount will only last for one hour, and
   then they will go to a $30 Thanksgiving discount ... people can still buy multiple rabbits and discount stack";
   4:12pm: "coconut will also get sliced by $100 for one hour on the launch. And then go to 250 ... basically -$100 from
   its current price"; 25 Nov 2:27pm: "Maybe you could also lock the dwarfs, since it's coming so close? Just have a
   reason why they're locked". The Thanksgiving end (through Sun 29 Nov) is Claude's proposal of 24 Nov, unopposed.
   Applied to the records as the page reads them, by the clock (Arizona keeps one offset all year):
     before 6 PM   the dwarf crosses and Coconut wait for 6 PM like the Holland Lops (opensAt), prices unchanged;
     6 to 7 PM     launch hour: each dwarf cross $50 under its price, Coconut $100 under ($185);
     7 PM to Sun   Thanksgiving: each dwarf cross $30 under its price until the end of Sun 29 Nov, then back by itself;
                   Coconut $250 from 7 PM for good (to be written into its record at the next build).
   The struck price stays each rabbit's first price (his rule of 30 Oct). The 20% second-rabbit rule is untouched, so
   it stacks. The page loads itself once at 7 PM and at midnight starting Mon 30 Nov, never otherwise.
   (27 Nov 2026) Each timed reason carries its Spanish (dealNoteEs), for the pages that are written at build time
   and have no dictionary of their own: now.js reads it there. The words are the ones es.html's dictionary has. */
(function(){
  if(typeof RABBITS==='undefined'||!Array.isArray(RABBITS)) return;
  /* (27 Nov 2026, Site Ideas 220 and 221, his yes that morning) A timed price keeps its last day in its record.
     SALE.ends is the day the price is over (dealEnds, the rule of 24 Sept 2026). The clock below, the words that
     name the last day ("through Sunday", "through Sunday 29 November") and their Spanish are all worked out
     from that one date, so nobody types a day twice. dealThrough tells the page that the tag and the note already
     say the last day, so it adds no second "until Monday" to them. dealName is the sale's own name: the listing
     prints it under the price with the last day, and the first screen's row uses its plural. dealBack is the
     price from the day the sale is over. dealStacks: his words of 24 Nov, "people can still buy multiple rabbits
     and discount stack". */
  var SALE={ends:'2026-11-30', tag:'Thanksgiving', name:'Thanksgiving price', names:'Thanksgiving prices',
            tagEs:'Acción de Gracias', nameEs:'Precio de Acción de Gracias', namesEs:'Precios de Acción de Gracias'};
  (function(){
    var p=SALE.ends.split('-'), d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]-1,12));   /* the last day: the day before it is over */
    var DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getUTCDay()],
        DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getUTCDay()],
        MON=['January','February','March','April','May','June','July','August','September','October','November','December'][d.getUTCMonth()],
        MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][d.getUTCMonth()];
    SALE.dealTag=SALE.tag+', through '+DAY;
    SALE.dealNote=SALE.name+', through '+DAY+' '+d.getUTCDate()+' '+MON;
    SALE.dealNoteEs=SALE.nameEs+', hasta el '+DIA+' '+d.getUTCDate()+' de '+MES;
  })();
  var T6=Date.parse('2026-11-25T18:00:00-07:00'), T7=Date.parse('2026-11-25T19:00:00-07:00'), TEND=Date.parse(SALE.ends+'T00:00:00-07:00');
  var now=Date.now();
  for(var i=0;i<RABBITS.length;i++){
    var r=RABBITS[i]; if(!r||r.status!=='available') continue;
    var dwarf=/Netherland Dwarf/.test(String(r.breed||'')), coco=(r.name==='Coconut');
    if(!dwarf&&!coco) continue;
    var base=+r.price;
    if(now<T6){ r.opensAt='2026-11-25T18:00:00-07:00'; continue; }
    if(now<T7){ r.price=base-50; r.dealOn='2026-11-25'; r.dealTag='Launch hour, until 7 PM'; r.dealNote='Launch hour, 6 to 7 PM tonight only'; r.dealNoteEs='Hora de lanzamiento, solo esta noche de 6 a 7 p. m.'; r.dealStays=false; delete r.dealEnds; continue; }
    if(coco){ r.price=250; r.dealOn='2026-11-25'; r.dealTag='Launch-day price'; r.dealNote='Our launch-day price for Coconut, kept'; r.dealNoteEs='El precio de lanzamiento de Coconut, para quedarse'; r.dealStays=true; r.dealScope='rabbit'; delete r.dealEnds; continue; }
    if(now<TEND){ r.price=base-30; r.dealBack=base; r.dealOn='2026-11-25'; r.dealEnds=SALE.ends; r.dealThrough=true; r.dealStacks=true;
      r.dealName=SALE.name; r.dealNameEs=SALE.nameEs; r.dealNames=SALE.names; r.dealNamesEs=SALE.namesEs;
      r.dealTag=SALE.dealTag; r.dealNote=SALE.dealNote; r.dealNoteEs=SALE.dealNoteEs; r.dealStays=false; }
  }
  var next=[T7,TEND].filter(function(t){ return t>now; })[0];
  if(next && next-now<2147000000){ setTimeout(function(){ try{ location.reload(); }catch(e){} }, next-now+1500); }
})();
/* COCONUT'S CHRISTMAS SALE (4 Dec 2026). His words, 4 Dec 2026, 9:01pm: "as soon as they launch, I want you to make coconut
   $180 as a Christmas sale" ("they": Sunflower, Ginger and Marigold, opening 5 Dec 2026 at 6 PM Arizona). By the clock, as the
   launch-day block above: before 6 PM on 5 Dec Coconut stays at $250 (the launch-day price kept); from 6 PM, $180 with the
   reason "Christmas sale" and the struck price its first price (his rule of 30 Oct). No last day was given, so none is
   printed and the sale stands until he says otherwise. The countdown's own reload at that moment brings the new price on the pages that carry it. */
(function(){
  if(typeof RABBITS==='undefined'||!Array.isArray(RABBITS)) return;
  var TX=Date.parse('2026-12-05T18:00:00-07:00'), now=Date.now();
  if(now>=TX){
    for(var i=0;i<RABBITS.length;i++){
      var r=RABBITS[i]; if(!r||r.name!=='Coconut'||r.status!=='available') continue;
      r.price=180; r.dealOn='2026-12-05'; r.dealTag='Christmas sale'; r.dealNote='Christmas sale'; r.dealNoteEs='Oferta de Navidad';
      r.dealStays=false; delete r.dealScope; delete r.dealEnds; delete r.dealBack; delete r.dealThrough;   /* (5 Dec 2026) a sale is not a price that stays, so no dealScope (the rule of 5 Oct) */
    }
  }
  /* No timer of its own (review of eea2205, B1): on the pages with the countdown, the openings at the same moment already reload the
     page with its guards (a request being typed or just sent is never thrown away); elsewhere the price is right at the next load. */
})();
/* COCONUT AT $150 FROM THE 14 DEC LAUNCH (his words, 3:59pm 14 Dec 2026: "Also on the launch ... I also want to make coconut $150";
   the reason, his answer about 4:20pm: "Older rabbit, healthy", his rule of 30 Oct for an older rabbit with no health issue). From
   6 PM on 14 Dec the Christmas sale above gives way to a price that stays, this rabbit's own (no Sale mark), the struck price still
   its first, $350. */
(function(){
  if(typeof RABBITS==='undefined'||!Array.isArray(RABBITS)) return;
  if(Date.now()<Date.parse('2026-12-14T18:00:00-07:00')) return;
  for(var i=0;i<RABBITS.length;i++){
    var r=RABBITS[i]; if(!r||r.name!=='Coconut'||r.status!=='available') continue;
    r.price=150; r.dealOn='2026-12-14'; r.dealKind='age'; r.dealTag='Older, healthy'; r.dealNote='Older than our new litters, and healthy';
    r.dealNoteEs='Mayor que nuestras camadas nuevas, y con buena salud'; r.dealStays=true; r.dealScope='rabbit'; delete r.dealEnds; delete r.dealBack; delete r.dealThrough;
  }
})();

(function(){
  if(typeof RABBITS==='undefined'||!Array.isArray(RABBITS)) return;
  var at=Date.parse('2026-12-23T10:00:00-07:00');
  [{"name": "Malbec", "before": 360, "first": 385, "next": {"price": 350, "dealOn": "2026-12-23", "dealTag": "In line with the new litter", "dealNote": "Priced in line with our new rabbits", "dealNoteEs": "Precio a la par de nuestros conejos nuevos", "dealScope": "rabbit", "repriced": [{"on": "2026-11-17", "was": 385}, {"on": "2026-12-23", "was": 360}]}}, {"name": "Licorice", "before": 350, "first": 375, "next": {"price": 225, "dealOn": "2026-12-23", "dealTag": "A dislocated claw, priced for the vet", "dealNote": "One outer claw is dislocated, so the price is low: the difference is for the vet", "dealNoteEs": "Tiene dislocada una de las uñas de afuera, así que el precio es bajo: la diferencia es para el veterinario", "dealScope": "rabbit", "dealKind": "health", "note": "Black: soft black all over, the belly the same as the back. Long in profile, head up, on 13 November, and held up to show its belly in the clip. Licorice was playing in its cage and dislocated one of its outer claws. The claw is still attached and doesn't bother Licorice one bit. For a pet rabbit, not a digging one, it doesn't affect daily life.", "repriced": [{"on": "2026-11-17", "was": 375}, {"on": "2026-12-23", "was": 350}]}}].forEach(function(change){
    RABBITS.forEach(function(r){
      if(!r||r.name!==change.name||r.dob!=='2026-10-21'||r.status!=='available'||r.price!==change.before||r.wasPrice!==change.first||r.dealOn!=='2026-11-17'||r.dealStays!==true) return;
      Object.keys(change.next).forEach(function(k){
        var prior=r[k];
        Object.defineProperty(r,k,{enumerable:true,configurable:true,get:function(){return Date.now()>=at?change.next[k]:prior;}});
      });
    });
  });
})();
