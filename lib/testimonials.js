/* Every client quote on the site, in one place.

   Rules (Website Update Brief, December 3, 2026):
   - The words inside `quote` stay exactly as the client wrote or said them. Trimming from
     the start or end is fine. Nothing is reworded inside the quote.
   - `who` is the attribution, one editable field per quote. Every quote uses a title plus
     a business (or business type), never a person's name, so no quote reads as second-rate.
   - Role-only quotes (rolesOnly: true) carry no name, initials, business name, city, photo
     or link until a written yes is on file. Permission emails go out in January 2027.
     When a yes comes back, change `who` and flip rolesOnly. Nothing else changes. */

export const QUOTES = {
  shootingInTheDark: {
    quote:
      "We were just shooting in the dark, right, making decisions, and luckily we've been able to sustain it, but these are the hard things that you have to think about when you're trying to build up.",
    // Named permission on file since October 22, 2026. Shown by title, like every quote.
    who: 'Design Director, interior design studio',
  },
  wholeTeamMember: {
    // Trimmed by Dave, December 3, 2026.
    quote: "You're like a whole team member, we need you full-time now.",
    who: 'Design Director, interior design studio',
  },
  numbersGrow: {
    quote: 'I already feel so much better and excited to see my numbers grow!',
    who: 'Owner, interior design studio',
    rolesOnly: true,
  },
  downgradedPlan: {
    quote:
      'Thank you so much, just downgraded the plan based on your advice and it will save me $2K per year!',
    who: 'Founder, interior design studio',
    rolesOnly: true,
  },
  bestSolution: {
    quote: 'I appreciate all of your work on this and for working to find the best solution.',
    who: 'Owner, home organizing business',
    rolesOnly: true,
  },
  morePeace: {
    quote: 'I feel more at peace talking to you, Dave, than I have in a very long time.',
    who: 'Owner, interior design firm',
    rolesOnly: true,
  },
  foundation: {
    quote: 'We are building the foundation that needs to be there for the growth for the company.',
    who: 'Design Director, interior design firm',
    rolesOnly: true,
  },
  whyIHiredYou: {
    quote: 'This is exactly why I hired you. Quick, useful responses.',
    who: 'Owner, interior design firm',
  },
  greatCare: {
    quote: "He's the best and takes great care of me!",
    who: 'Owner, interior design firm',
  },
  backOnTrack: {
    quote: 'I appreciate all your help getting me back on track and squared away!',
    who: 'Owner, interior design firm',
  },
  facilitator: {
    quote: 'He is a skilled facilitator and an engaging instructor.',
    who: 'Faculty member, university',
  },
}

/* The Back Office row, in rotation order. "More at peace" sits on its own above the close. */
export const BACK_OFFICE_QUOTES = [
  QUOTES.numbersGrow,
  QUOTES.whyIHiredYou,
  QUOTES.shootingInTheDark,
  QUOTES.downgradedPlan,
  QUOTES.foundation,
  QUOTES.bestSolution,
  QUOTES.backOnTrack,
  QUOTES.greatCare,
  QUOTES.wholeTeamMember,
]

/* Homepage and The Canopy. Holding pair until AI-era testimonials are cleared. */
export const TEACHING_QUOTES = [QUOTES.foundation, QUOTES.facilitator]
