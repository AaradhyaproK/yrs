export interface EnglishToolData {
  title: string;
  description: string;
  heading: string;
  subheading: string;
  breadcrumbLabel: string;
  articleHtml: string;
  faqs: { q: string; a: string }[];
}

export const englishToolsData: Record<string, EnglishToolData> = {
  "days-between-dates": {
    "title": "Days Between Dates Calculator - Duration",
    "description": "Calculate exact calendar days, business days, and elapsed weeks between two dates. Free, private, and precise leap-year calculations.",
    "heading": "Days Between Dates Calculator",
    "subheading": "Calculate the exact number of days, weeks, business days, and weekend days between any two calendar dates. 100% private and client-side.",
    "breadcrumbLabel": "Days Between Dates",
    "articleHtml": "",
    "faqs": [
      {
        "q": "How do you calculate the exact number of days between two dates?",
        "a": "To calculate the exact days between two dates, convert both dates into UTC midnight timestamps and subtract the start timestamp from the end timestamp. Divide the resulting millisecond difference by 86,400,000 (the exact number of milliseconds in a 24-hour day). This avoids daylight saving time (DST) errors."
      },
      {
        "q": "Does this date difference calculator include or exclude the end date?",
        "a": "By default, standard calendar duration counts elapsed intervals (excluding the start day or counting from midnight to midnight). Our tool displays both the elapsed days and the inclusive count (adding 1 day), which is frequently required in legal contracts, leave applications, and civil deadlines."
      },
      {
        "q": "How are business days and working days calculated?",
        "a": "Our calculator iterates through every calendar day between the start and end dates, identifying and filtering out Saturdays and Sundays. The remaining count represents standard Monday-through-Friday business working days."
      },
      {
        "q": "How does leap year affect the day count between two dates?",
        "a": "Whenever the interval spans February 29 of a leap year (such as 2024, 2028, or 2032), the additional leap day is counted as a full calendar day. Century leap years (divisible by 400 like 2000) are counted as leap years, while non-leap century years (1900, 2100) are correctly treated as 365-day years."
      },
      {
        "q": "Why does dividing total days by 30 give an inaccurate monthly count?",
        "a": "Because Gregorian months have varying lengths (28, 29, 30, or 31 days). A casual 30-day division produces cumulative rounding errors. Discrete calendar math tracks exact month rollovers for complete accuracy."
      }
    ]
  },
  "add-subtract-days": {
    "title": "Add or Subtract Days from Date Calculator",
    "description": "Calculate target calendar dates by adding or subtracting days, weeks, months, or years. Features month-end clamping and leap year handling.",
    "heading": "Add or Subtract Days from Date Calculator",
    "subheading": "Compute future or past calendar dates by adding or subtracting days, weeks, months, or years with precise leap-year and month-end clamping.",
    "breadcrumbLabel": "Add or Subtract Days",
    "articleHtml": "",
    "faqs": [
      {
        "q": "What date will it be in 30, 60, or 90 days?",
        "a": "Simply select today as your start date, choose \"Add\", enter the number of days (e.g. 30, 60, or 90), and the calculator provides the exact future calendar date, day of the week, and leap day adjustments."
      },
      {
        "q": "How does adding a month to January 31 work?",
        "a": "In standard calendar arithmetic, adding 1 month to January 31 clamps to the final day of February. In non-leap years, this results in February 28; in leap years, it results in February 29."
      },
      {
        "q": "How do 90-day and 180-day visa travel rules calculate dates?",
        "a": "International visas (like the Schengen 90/180-day rule) require strict continuous calendar day addition without skipping weekends or holidays. This tool calculates pure calendar day offsets to ensure strict compliance."
      },
      {
        "q": "Can you subtract days to find a past date in history?",
        "a": "Yes. Switch the operation to \"Subtract\" to calculate statutory limitation lookbacks, retrospective invoice audits, or the exact date an event occurred in the past."
      },
      {
        "q": "How does daylight saving time affect date addition?",
        "a": "Our date math executes on UTC calendar day numbers rather than local clock hours. This guarantees that adding 1 day always moves forward exactly 1 calendar day, regardless of 23-hour or 25-hour DST clock shifts."
      }
    ]
  },
  "birthday-countdown": {
    "title": "Birthday Countdown - Live Ticking Clock",
    "description": "Live ticking countdown to your next birthday in days, hours, minutes, and seconds. See upcoming milestone ages and next 5 birthday weekdays.",
    "heading": "Birthday Countdown Timer",
    "subheading": "Live ticking countdown to your next birthday celebration with upcoming milestone ages and future weekday schedules.",
    "breadcrumbLabel": "Birthday Countdown",
    "articleHtml": "",
    "faqs": [
      {
        "q": "How many days until my birthday?",
        "a": "Enter your birth date above and the calculator instantly displays the exact days, hours, minutes, and seconds remaining until your next birthday, ticking in real time."
      },
      {
        "q": "Does the live countdown drain device battery?",
        "a": "No. The timer listens to page visibility events. When you minimize the browser or switch tabs, the tick interval automatically pauses, immediately resuming with exact synchronization when you return."
      },
      {
        "q": "How does the countdown handle February 29 leap day birthdays?",
        "a": "In non-leap years, the countdown targets February 28 (the common civil birthday observation). During leap years (such as 2028 or 2032), it accurately targets February 29."
      },
      {
        "q": "Why does my birthday fall on a different day of the week each year?",
        "a": "A standard calendar year has 365 days, which equals 52 weeks plus 1 day. Therefore, your birthday shifts forward by 1 weekday every standard year, and by 2 weekdays when crossing a leap day."
      },
      {
        "q": "Can I share my birthday countdown without exposing my private birth year?",
        "a": "Yes. The countdown displays time remaining to your upcoming celebration. No personal birth records or timestamps are transmitted or stored."
      }
    ]
  },
  "half-birthday": {
    "title": "Half-Birthday Calculator - Exact 6-Month Date",
    "description": "Calculate your exact half-birthday date (6 months from birthday). Find out days remaining, weekday schedules, and month-end clamping rules.",
    "heading": "Half-Birthday Calculator",
    "subheading": "Find your exact 6-month half-birthday milestone date and countdown how many days remain until your next celebration.",
    "breadcrumbLabel": "Half-Birthday",
    "articleHtml": "",
    "faqs": [
      {
        "q": "What is a half-birthday and when does it occur?",
        "a": "A half-birthday occurs exactly six calendar months after your official birthday. For example, if you were born on January 15, your half-birthday falls on July 15."
      },
      {
        "q": "How is a half-birthday calculated for dates ending on the 31st?",
        "a": "When six months from your birth date falls in a month with fewer days, the date is clamped to the last day of that month. For example, someone born on March 31 celebrates their half-birthday on September 30 (since September has 30 days)."
      },
      {
        "q": "When is the half-birthday for someone born on August 29, 30, or 31?",
        "a": "Six months after August is February. In standard years, August 29, 30, and 31 all map to February 28. In a leap year, August 29 maps to February 29."
      },
      {
        "q": "Why do schools and families celebrate half-birthdays?",
        "a": "Half-birthdays are popular for children whose birthdays fall during summer vacation or holiday breaks, allowing them to celebrate with classmates during the active academic year. They are also common for celebrating 6-month infant milestones."
      },
      {
        "q": "How many days are in a half-year?",
        "a": "Depending on which half of the year is measured and whether it crosses February in a leap year, a half-year spans between 181 and 184 calendar days."
      }
    ]
  },
  "pet-age": {
    "title": "Pet Age in Human Years Calculator - Dogs & Cats",
    "description": "Calculate your dog or cat age in human years using official veterinary guidelines (AAHA life stages by breed size and weight). Accurate and private.",
    "heading": "Pet Age in Human Years Calculator",
    "subheading": "Convert your dog or cat calendar age into human equivalent years based on official veterinary guidelines (AAHA / AVMA life stages).",
    "breadcrumbLabel": "Pet Age Calculator",
    "articleHtml": "",
    "faqs": [
      {
        "q": "Is the traditional rule of 1 dog year equals 7 human years accurate?",
        "a": "No. Veterinary medicine has debunked the 7:1 myth. Dogs and cats mature rapidly in their first two years: a one-year-old dog has biologically reached human mid-adolescence (roughly 15 human years), and age two corresponds to early adulthood (approx. 24 human years)."
      },
      {
        "q": "How does dog size and weight influence biological aging?",
        "a": "Small dogs (under 20 lbs) mature quickly but age slowly afterward, often living 15 to 18 years. In contrast, giant dog breeds (over 90 lbs) age at a much higher physiological rate, reaching senior status by age 5 or 6."
      },
      {
        "q": "How are cat years calculated into human years?",
        "a": "Under American Animal Hospital Association (AAHA) feline life-stage guidelines, year one equals 15 human years, year two equals 24 human years, and each subsequent calendar year adds approximately 4 human years."
      },
      {
        "q": "At what age is a dog or cat considered a senior pet?",
        "a": "Cats and small-to-medium dogs generally reach senior status around age 7 to 8. Large and giant breed dogs reach senior status earlier, typically between 5 and 6 years of age."
      },
      {
        "q": "Why does calculating my pet age in human years matter?",
        "a": "Understanding your pet biological life stage helps you and your veterinarian schedule appropriate wellness screenings, detect arthritis and kidney changes early, and adjust nutritional requirements."
      }
    ]
  }
};
