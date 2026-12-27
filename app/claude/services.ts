// Service pages under /claude. Each entry becomes a page at /claude/<slug> and is added
// to the sitemap, the overview page and the section footer.
// Keep every page about a different need. Near-copies that only swap a city or keyword
// are "doorway pages" and can get the whole site demoted by Google.
export type Service = {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  intro: string
  card: string
  jobsTitle: string
  jobs: [string, string][]
  guideTitle: string
  guideIntro: string
  guide: [string, string][]
  notFor: string
  faqs: [string, string][]
}

export const SERVICES: Service[] = [
  {
    slug: 'ai-help-portland',
    name: 'AI help for small business',
    title: 'AI Help for Small Businesses in Portland, OR',
    description: 'AI help for Portland small businesses, online or in person in Oregon. I find where AI saves real time, set it up and train your team. The first consultation is free.',
    h1: 'AI help for Portland small businesses, online or in person.',
    intro: 'You keep hearing that AI can save you time, but nobody has shown you how it fits your shop, office or crew. We meet online, or at your business if you are in Oregon, look at the work you do every week, and set up the parts that are worth it.',
    card: 'Not sure where AI fits? Start here. I find the useful spots, set them up and train your team.',
    jobsTitle: 'Where AI helps a small business first',
    jobs: [
      ['Answering email', 'Draft replies to common questions using your own prices, hours and policies. You read each one and hit send.'],
      ['Quotes and proposals', 'Turn your job notes into a clean quote in your own format, ready for you to check.'],
      ['Making sense of numbers', 'Ask plain questions about a sales export or spreadsheet, such as which services slowed down last month.'],
      ['Reading long documents', 'Get a plain-English summary of a lease, vendor contract or insurance renewal, with questions to raise before you sign.'],
      ['Marketing', 'Draft social posts, newsletters and web copy that sound like you, from what is really happening at your business.'],
      ['Writing things down', 'Turn how you do a job into a checklist or training guide a new hire can follow.'],
    ],
    guideTitle: 'How to tell if a task is right for AI',
    guideIntro: 'Try these four questions on any task before you pay anyone, including me.',
    guide: [
      ['Does it happen every week?', 'A task that takes 20 minutes every day is worth setting up. One that comes up twice a year usually is not.'],
      ['Is it mostly reading, writing or sorting?', 'That is where AI is strongest. Work that depends on hands, judgment or relationships stays with people.'],
      ['Can a person check it quickly?', 'AI makes mistakes. Good first tasks are ones where you would spot a wrong answer in a few seconds.'],
      ['Is the information okay to share?', 'Know what the tool can see before you connect it. Some records, such as patient files, should stay out.'],
    ],
    notFor: 'If the honest answer is that you do not need AI, or that a feature you already pay for does the job, I will tell you that at the free consultation.',
    faqs: [
      ['I have never used AI. Is that a problem?', 'No. The consultation starts with your work, not the technology. Training is hands-on and in plain language.'],
      ['Which AI tool do you set up?', 'Mainly Claude, made by Anthropic, along with the automation tools in Microsoft 365. I am independent, so I recommend them only where they fit.'],
      ['Will AI replace my staff?', 'That is not what I set up. The goal is to take repeat paperwork off people so they can spend time on customers and skilled work.'],
      ['Can I try something before I pay?', 'Yes. At the free consultation I show you an automation running on a task like yours, and you get a written recommendation and price within 24 hours.'],
    ],
  },
  {
    slug: 'business-automation-portland',
    name: 'Business automation',
    title: 'Business Automation Services in Portland, OR',
    description: 'Business automation for Portland companies with 1 to 300 employees: invoices, approvals, customer intake and reports. Clear prices and a free consultation.',
    h1: 'Business automation for Portland companies.',
    intro: 'If your team retypes the same details into three systems, chases approvals by email or builds the same report every Monday, that work can run on its own. I connect the apps you already use and keep the connections working.',
    card: 'Connect the apps you already use so invoices, approvals, intake and reports move without retyping.',
    jobsTitle: 'Work that is worth automating',
    jobs: [
      ['Customer intake', 'A web form creates the customer record, sends a welcome email and alerts the right person.'],
      ['Overdue invoices', 'Late invoices are spotted and a polite reminder is drafted for you to approve.'],
      ['Approvals', 'Purchases, time off and discounts go to the right manager, with a record of who approved what.'],
      ['New hires', 'One form starts the account, license, shared folders and first-week checklist.'],
      ['Weekly reports', 'Sales, cash and job status are gathered and sent out on a schedule.'],
      ['Handoffs', 'When a job changes stage, the next person gets a task with the details attached.'],
    ],
    guideTitle: 'How to work out what an automation is worth',
    guideIntro: 'You can do this on the back of an envelope.',
    guide: [
      ['Count the minutes', 'Time one round of the task, then multiply by how many times it happens in a month.'],
      ['Multiply by the hourly cost', 'Use what you pay the person doing it. As an example, 10 hours a month at $30 an hour is $300 a month.'],
      ['Add the cost of mistakes', 'Think about missed invoices, late follow-ups and wrong numbers. These often cost more than the time.'],
      ['Compare it to the price', 'If it does not pay for its setup within a reasonable time, leave it manual and pick a better task.'],
    ],
    notFor: 'A broken process gets broken faster when you automate it. If the steps need fixing first, we do that before I build anything.',
    faqs: [
      ['How much does business automation cost?', 'Setup starts at $750 with a monthly fee from $150. The packages page lists what each level includes, and the first 50 clients pay half the setup fee.'],
      ['Do we have to switch software?', 'Usually not. I start with the apps you already use and suggest a change only if one of them cannot connect.'],
      ['What happens when something breaks?', 'The monthly fee covers fixing broken connections and adjusting automations when your apps or people change.'],
      ['Who owns the automations?', 'You do. They live in your own accounts and are documented in plain English. If you cancel, you keep everything that was built.'],
    ],
  },
  {
    slug: 'power-automate-microsoft-365-portland',
    name: 'Power Automate and Microsoft 365',
    title: 'Power Automate & Microsoft 365 Help in Portland, OR',
    description: 'Power Automate and Microsoft 365 help for Portland businesses: approvals in Teams, SharePoint forms, Outlook flows and Azure when needed. Free consultation.',
    h1: 'Get more from the Microsoft 365 you already pay for.',
    intro: 'Microsoft 365 business plans come with Power Automate, and many businesses never open it. I build flows across Outlook, Teams, SharePoint and Excel, tidy up the setup underneath, and show your team how to run it.',
    card: 'Build flows across Outlook, Teams, SharePoint and Excel using the plan you already pay for.',
    jobsTitle: 'Flows I build in Microsoft 365',
    jobs: [
      ['Approvals in Teams', 'Requests arrive as a card in Teams. Managers approve in one tap and the answer is logged.'],
      ['Forms into SharePoint', 'Microsoft Forms responses land in a SharePoint list, and the right person is told.'],
      ['Email attachments', 'Invoices and signed documents sent to a shared mailbox are saved to the right folder.'],
      ['Reminders', 'Licenses, contracts and certifications nearing their end date trigger a reminder ahead of time.'],
      ['Excel cleanup', 'Shared spreadsheets that people overwrite become lists with permissions and history.'],
      ['Accounts and access', 'Shared mailboxes, folder permissions, sign-in security and licenses set to match your staff.'],
    ],
    guideTitle: 'What your Microsoft 365 plan includes, and what costs extra',
    guideIntro: 'Licensing is where Power Automate projects surprise people. This is the short version.',
    guide: [
      ['Included: standard connectors', 'Business Basic, Standard and Premium let you build cloud flows with standard connectors, such as Outlook, SharePoint and Teams.'],
      ['Extra: premium connectors', 'Flows that use a premium connector need a paid Power Automate license. I check this before I quote.'],
      ['Extra: desktop flows and custom connectors', 'Automating an old desktop program, or building a custom connection, is not covered by the Microsoft 365 plans.'],
      ['Sometimes: Azure', 'For heavier work, Logic Apps or Functions can be a better fit. Azure bills by use, so you see an estimate first.'],
    ],
    notFor: 'I build automations and set up Microsoft 365. If you need regular help desk support for laptops, printers or Wi-Fi, I will point you to a managed IT provider.',
    faqs: [
      ['Can you fix a flow someone else built?', 'Yes. I will find out why it fails, repair or rebuild it, and write down how it works.'],
      ['Our flow stopped when an employee left. Why?', 'Flows run on the connections of the person who made them. When that account is turned off, they can fail. I move them to an account the business controls.'],
      ['Do we need Claude as well?', 'Not always. Power Automate is best at moving information by fixed rules. Claude helps when a step involves reading or writing.'],
      ['Do you work with Google Workspace too?', 'Yes. Power Automate suits businesses on Microsoft 365. On Google Workspace, I connect Claude instead.'],
    ],
  },
  {
    slug: 'claude-setup-portland',
    name: 'Claude setup and training',
    title: 'Claude AI Setup & Training in Portland, OR',
    description: 'Independent help setting up Claude for Small Business in Portland: the right plan, connected apps, custom skills and staff training. The first consultation is free.',
    h1: 'Claude, set up for your business and your team.',
    intro: 'Claude for Small Business can work with tools like QuickBooks, HubSpot and Microsoft 365. Getting it connected, teaching it how you do things and getting staff comfortable is the part I handle, online or on site in Oregon.',
    card: 'Pick the right Claude plan, connect your apps, teach it your rules and train your staff.',
    jobsTitle: 'What a Claude setup includes',
    jobs: [
      ['The right plan', 'I match the plan to how many people will use it and what they need. You pay Anthropic directly.'],
      ['Connected apps', 'Link the tools you use, such as QuickBooks, Square, Shopify, HubSpot, Google Workspace or Microsoft 365.'],
      ['Custom skills', 'Written instructions that teach Claude your prices, services, tone and rules, so staff do not start from zero.'],
      ['Ready-made workflows', 'Turn on and adjust the ones that fit, such as invoice chasing, month-end close or a weekly brief.'],
      ['Safe habits', 'Agree on what Claude may see, what stays out, and who approves anything that sends, posts or pays.'],
      ['Staff training', 'Hands-on practice with your real work, plus a cheat sheet to keep by the desk.'],
    ],
    guideTitle: 'Setting it up yourself? Do these first',
    guideIntro: 'Plenty of owners can get started alone. These steps avoid the most common trouble.',
    guide: [
      ['Choose between Pro and Team', 'Claude for Small Business works on paid plans. If more than one person will use it, look at Team, which starts at 2 seats.'],
      ['Check the data settings', 'On Team and Enterprise plans, Anthropic does not train on your data by default. On an individual plan, review the privacy settings yourself.'],
      ['Connect one app at a time', 'Start with the one you use most. Confirm the answers match what you see in the app before adding another.'],
      ['Start with drafts', 'Have Claude prepare work for you to review. Hand over bigger jobs once you trust the results.'],
    ],
    notFor: 'I am an independent consultant. Good PDX is not affiliated with or endorsed by Anthropic, and you can buy Claude directly without me.',
    faqs: [
      ['Is this an official Anthropic service?', 'No. Good PDX is an independent Portland business that helps you set up and use Claude.'],
      ['Can Claude see everything in my accounts?', 'It works within the access of the person who connected the app. We decide together what to connect.'],
      ['Can a dental or health office use it?', 'For the business side, such as payroll planning, vendor contracts and promotions. I keep patient records out of the setup.'],
      ['How long does training take?', 'The Starter package includes one 60-minute session. Business includes two sessions, and Full Ops trains each department.'],
    ],
  },
]
