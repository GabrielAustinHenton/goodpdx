// Answer pages under /claude/questions. Each entry becomes a page and is added to the sitemap,
// the questions list and the service pages named in `services`.
// Add a page only for a question that needs its own answer. Google treats a page per
// wording of the same question as spam.
// When you recheck the prices and facts on a page, update its `checked` date.
import Link from 'next/link'
import { PACKAGES, BOOK_HREF } from '../content'
import { IN_PERSON_TEXT } from '../seo'
import { A, Points, Section, Table, link } from './parts'

export type Question = {
  slug: string
  question: string
  title: string
  description: string
  answer: string // plain text, shown first on the page and on the questions list
  checked: string // YYYY-MM-DD
  services: string[] // service page slugs that link here
  sources: [string, string][]
  body: React.ReactNode
}

// What Anthropic charges, in dollars per person per month, billed monthly.
const PRO = 20
const TEAM = 25

const dollars = (text: string) => Number(text.replace(/[$,]/g, ''))
const money = (n: number) => `$${n.toLocaleString('en-US')}`
const [starter, business] = PACKAGES

// First-year cost: Claude seats for 12 months, plus setup and 12 monthly fees if Good PDX is involved.
function firstYear(perSeat: number, people: number, pkg?: typeof starter) {
  const claude = perSeat * people * 12
  if (!pkg) return { claude: money(claude), help: '$0', total: money(claude) }
  const monthly = dollars(pkg.monthly) * 12
  return {
    claude: money(claude),
    help: `${money(dollars(pkg.launch) + monthly)} (${money(dollars(pkg.setup) + monthly)})`,
    total: `${money(claude + dollars(pkg.launch) + monthly)} (${money(claude + dollars(pkg.setup) + monthly)})`,
  }
}
const alone = firstYear(PRO, 1)
const three = firstYear(TEAM, 3, starter)
const twelve = firstYear(TEAM, 12, business)

const CLAUDE_PRICES: [string, string] = ['Claude plans and prices (Anthropic)', 'https://claude.com/pricing']
const SMB_PAGE: [string, string] = ['Claude for Small Business: plans, apps and data (Anthropic)', 'https://www.claude.com/solutions/small-business']
const SMB_INSTALL: [string, string] = ['How to add Claude for Small Business (Anthropic)', 'https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin']
const SMB_NEWS: [string, string] = ['Claude for Small Business workflows and approvals (Anthropic)', 'https://claude.com/blog/claude-for-small-business-launches-new-workflows-integrations-and-training-programs']
const PRIVACY: [string, string] = ['Changing the model improvement setting (Anthropic)', 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings']
const HIPAA: [string, string] = ['Plans that can be set up for HIPAA (Anthropic)', 'https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans']
const SAFETY: [string, string] = ['Using Claude Cowork safely (Anthropic)', 'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely']
const QUICKBOOKS: [string, string] = ['Using QuickBooks with Claude (Intuit)', 'https://quickbooks.intuit.com/learn-support/en-us/help-article/accounting-bookkeeping/use-quickbooks-connector-claude/L3YBlo6Ht_US_en_US']

export const QUESTIONS: Question[] = [
  {
    slug: 'who-sets-up-claude-portland',
    question: 'Who can set up Claude for a small business in Portland?',
    title: 'Who Can Set Up Claude for a Small Business in Portland?',
    description: 'Your four options for getting Claude set up in Portland, Oregon: do it yourself, a remote freelancer, a local consultant or a larger firm. Plus what to ask first.',
    answer: `Good PDX sets up Claude for small businesses in the Portland area, online or in person in Oregon. Setup starts at ${starter.setup}, or ${starter.launch} for the first 50 clients, and the first consultation is free. You can also do it yourself, hire a remote freelancer or go with a larger firm.`,
    checked: '2027-01-01',
    services: ['claude-setup-portland', 'ai-help-portland'],
    sources: [SMB_PAGE, ['What automation freelancers charge (Fiverr)', 'https://www.fiverr.com/resources/guides/costs/ai-automation-experts']],
    body: (
      <>
        <Section title="Your four options">
          <Points items={[
            ['Do it yourself', <>Best if you run the business alone or like learning new software. Anthropic built Claude for Small Business to be set up without IT help. My <Link href="/claude/questions/set-up-claude-yourself" className={link}>setup guide</Link> walks through it.</>],
            ['A remote freelancer', 'Best for one clearly defined job, such as writing a set of prompts or connecting one app. Fiverr’s guide lists experienced automation consultants at about $80 to $200 an hour, and builders for less. Ask who fixes it in three months.'],
            ['A local consultant', <>Best if you want someone to see how your office, shop or crew works, train your staff and stay reachable afterward. This is what I do at Good PDX.</>],
            ['A larger firm or agency', 'Best for custom software, or a rollout across several departments with its own project manager. Expect a bigger price and a longer project.'],
          ]} />
        </Section>
        <Section title="Six questions to ask anyone you might hire">
          <p>These apply to me too, so my answers are included.</p>
          <Points items={[
            ['Can you show me something working before I pay?', 'At the free consultation I show you an automation running on a task like yours.'],
            ['Whose accounts will it live in?', 'Yours. You pay Anthropic directly, and you keep everything that was built if you stop working with me.'],
            ['What will Claude be able to see?', 'We decide that together, app by app, before anything is connected.'],
            ['Who approves what it sends?', 'You do. I set it up so that anything that sends, posts or pays waits for a person.'],
            ['What happens when something breaks?', `The monthly fee, from ${starter.monthly}, covers fixing it. There is no long contract. You can cancel with 30 days’ notice.`],
            ['How long have you been doing this?', 'I worked at managed IT providers serving businesses around Portland before this. Good PDX’s Claude service is new, and the first 50 clients pay half the setup fee.'],
          ]} />
        </Section>
        <Section title="About Good PDX">
          <p>I’m Gabriel Henton. I grew up in the Portland area, and I set up Claude, Microsoft 365 and Power Automate for businesses with 1 to 300 employees. I’m independent: Good PDX is not affiliated with or endorsed by Anthropic.</p>
          <p>I can come to you in Oregon, including Portland, {IN_PERSON_TEXT}. In Vancouver, WA, we meet online. I don’t do everyday computer support, so for laptops, printers and Wi-Fi you’d want a managed IT provider.</p>
          <p>See <Link href="/claude/claude-setup-portland" className={link}>what a Claude setup includes</Link> or <Link href="/claude/packages" className={link}>packages and prices</Link>.</p>
        </Section>
      </>
    ),
  },
  {
    slug: 'claude-setup-cost',
    question: 'How much does it cost to set up Claude for a small business?',
    title: 'What Does It Cost to Set Up Claude for a Small Business?',
    description: 'Claude costs $20 a month for one person or $25 a seat for a team, billed monthly. See what setup help adds, with first-year totals for 1, 3 and 12 people.',
    answer: `Claude itself costs $${PRO} a month for one person, or $${TEAM} a month for each person on a team. Setting it up yourself costs nothing extra. Hiring Good PDX adds ${starter.setup} to ${PACKAGES[2].setup} for setup, half that for the first 50 clients, and ${starter.monthly} to ${PACKAGES[2].monthly} a month for upkeep.`,
    checked: '2027-01-01',
    services: ['claude-setup-portland', 'business-automation-portland'],
    sources: [CLAUDE_PRICES, SMB_PAGE, QUICKBOOKS, ['What automation freelancers charge (Fiverr)', 'https://www.fiverr.com/resources/guides/costs/ai-automation-experts']],
    body: (
      <>
        <Section title="What you pay Anthropic for Claude">
          <Table
            caption="US prices before tax, for the plans most small businesses use"
            head={['Plan', 'Who it suits', 'Billed monthly', 'Billed yearly']}
            rows={[
              ['Pro', 'One person', '$20 a month', '$200 a year'],
              ['Team, standard seat', '2 to 150 people', '$25 per person a month', '$20 per person a month'],
              ['Team, premium seat', 'Staff who use Claude heavily all day', '$125 per person a month', '$100 per person a month'],
            ]}
          />
          <p>Claude for Small Business, the set of ready-made workflows, comes with the paid plans. You can mix standard and premium seats, so start everyone on standard and move up only the people who run out.</p>
        </Section>
        <Section title="What the first year adds up to">
          <p>These examples use monthly billing. With Good PDX, the first figure is the launch price for the first 50 clients, and the regular price is in parentheses.</p>
          <Table
            caption="First-year cost, before tax"
            head={['Business', 'Claude', 'Setup and upkeep', 'First-year total']}
            rows={[
              ['1 person on Pro, self-setup', alone.claude, alone.help, alone.total],
              [`3 people on Team, Good PDX ${starter.name} package`, three.claude, three.help, three.total],
              [`12 people on Team, Good PDX ${business.name} package`, twelve.claude, twelve.help, twelve.total],
            ]}
          />
          <p>The <Link href="/claude/packages" className={link}>packages page</Link> lists what each one includes.</p>
        </Section>
        <Section title="What other help costs">
          <p>Fiverr’s 2026 guide lists about $20 to $125 an hour for building automations, and $80 to $200 an hour for business consulting on automation. Agencies usually quote by the project, and custom software costs more. Whoever you ask, get a fixed price in writing and a list of what’s included.</p>
        </Section>
        <Section title="Costs people forget">
          <Points items={[
            ['Your time', 'Someone has to explain how the work is done today, test the results and learn the new routine.'],
            ['Apps you already pay for', 'What Claude can do in an app can depend on your plan there. QuickBooks is one example.'],
            ['Extra licenses', 'Some Microsoft Power Automate connections need a paid license on top of Microsoft 365. Ask before you approve a quote.'],
          ]} />
        </Section>
        <Section title="Is it worth it?">
          <p>Work out what a task costs you now: the hours it takes in a year, times what you pay the person doing it. Then compare that with the full first-year total above, monthly fees included. Claude won’t save every hour, so count half to be safe. If the numbers don’t work, do it yourself or leave the task alone.</p>
        </Section>
      </>
    ),
  },
  {
    slug: 'is-claude-safe-for-business',
    question: 'Is it safe to connect Claude to QuickBooks and my email?',
    title: 'Is It Safe to Connect Claude to QuickBooks and Email?',
    description: 'What Claude can see and change when you connect QuickBooks or email, whether your data trains AI, what to keep out, and six checks to do before you connect.',
    answer: 'It can be, if you use the right plan, connect only what you need and keep approvals on. Claude sees what the person who connected the app can see. Claude for Small Business workflows start out waiting for your OK before anything is sent, posted or paid. Keep patient records out of Pro and Team plans.',
    checked: '2027-01-01',
    services: ['claude-setup-portland', 'ai-help-portland'],
    sources: [SMB_PAGE, SMB_NEWS, PRIVACY, HIPAA, CLAUDE_PRICES, SAFETY, QUICKBOOKS],
    body: (
      <>
        <Section title="What Claude can see">
          <p>Claude works with the access of whoever connected the app. If an employee can’t see something in QuickBooks, they can’t see it through Claude either. The reverse is also true: connect it with the owner’s login and it can reach whatever the owner can.</p>
        </Section>
        <Section title="What Claude can change">
          <p>Claude for Small Business starts every workflow in approval mode. You can let a workflow run on its own later, one at a time, and switch it back.</p>
          <p>In QuickBooks, Intuit says Claude waits for your OK before it creates, changes, deletes or sends anything, and each change is recorded in the QuickBooks audit history. An approval still counts, though. An invoice emailed to a customer can’t be unsent, so read before you click.</p>
        </Section>
        <Section title="Whether your data trains the AI">
          <Points items={[
            ['Team and Enterprise plans', 'Anthropic does not train on your business data by default.'],
            ['Free, Pro and Max plans', <>There is a setting for this, and you should check it yourself. In Claude, open Settings, then Privacy, and look for “Help improve our AI models.” When it’s off, new chats aren’t used for training. Chats flagged for safety review can still be used for safety work.</>],
          ]} />
        </Section>
        <Section title="What can go wrong">
          <Points items={[
            ['A confident wrong answer', 'Claude can misread a number or put an expense in the wrong category. Have a person check anything that reaches your books or a customer.'],
            ['Hidden instructions', 'An email or web page can contain text written to trick an AI into doing something. Anthropic warns about this. It’s the main reason to keep approvals on for email.'],
            ['Too much access', 'Connecting every app on day one makes mistakes harder to spot.'],
            ['Staff using personal accounts', 'If people paste customer details into their own free accounts, you can’t control the settings. Give them Team seats and one clear rule: no customer details in personal accounts.'],
          ]} />
        </Section>
        <Section title="Six checks before you connect anything">
          <Points numbered items={[
            ['Pick the plan first', 'On your own? Use Pro. Two or more people? Use Team, where Anthropic doesn’t train on your data by default.'],
            ['Check the privacy setting', 'On Pro, decide whether to turn off model training before you paste in real work.'],
            ['Connect one app', 'Choose the one you use most, with a login that has only the access the job needs.'],
            ['Ask something you already know', 'Try last month’s sales. If the answer doesn’t match your records, stop and find out why.'],
            ['Leave approvals on', 'Turn them off only for low-risk jobs you have watched for a while.'],
            ['Know how to disconnect', 'You can remove a connected app in Claude’s settings at any time. Find the button before you need it.'],
          ]} />
        </Section>
        <Section title="When the answer is no">
          <p>Dental and medical offices should not put patient records in Pro or Team. Anthropic offers the agreement that HIPAA requires only on Enterprise plans, which start at 20 people, and parts of Claude aren’t covered even then. That rules it out for most small offices. The business side, such as vendor contracts and promotions, can still be a good fit when patient details stay out.</p>
          <p>If a contract or license limits where client information can go, ask your attorney or insurer first.</p>
        </Section>
      </>
    ),
  },
  {
    slug: 'set-up-claude-yourself',
    question: 'Can I set up Claude for my small business myself?',
    title: 'How to Set Up Claude for Your Small Business Yourself',
    description: 'Yes, many owners can. A step-by-step guide to setting up Claude for Small Business: the plan, privacy setting, first app, first task and when to get help.',
    answer: 'Yes. If you run the business alone or have a small team, you can set up Claude for Small Business without IT help. Choose a paid plan, add Small Business under Plugins, connect one app, and test it on one weekly task before you add more.',
    checked: '2027-01-01',
    services: ['claude-setup-portland'],
    sources: [SMB_INSTALL, CLAUDE_PRICES, SMB_PAGE, SMB_NEWS, PRIVACY],
    body: (
      <>
        <Section title="Set it up in seven steps">
          <Points numbered items={[
            ['Write down one task', 'Pick something you do every week that is mostly reading, writing or sorting. Chasing late invoices is a good one.'],
            ['Choose a plan', 'Pro is for one person, at $20 a month. Team starts at two people, at $25 each a month. Both can be paid monthly, so you can stop if it isn’t useful.'],
            ['Check your privacy setting', <>On Pro, open Settings, then Privacy, and decide whether your chats can be used to improve Claude. Team plans aren’t used for training by default.</>],
            ['Add Claude for Small Business', 'In Claude, select Customize, then Plugins. Open Discover, choose Small Business and select Add.'],
            ['Connect one app', 'Start with the app your task depends on, such as QuickBooks or your email. Leave the rest for later.'],
            ['Tell it about your business', <>Ask it to get you started, and describe what you do. For example: <q>Get me started. I run a two-truck plumbing company in Beaverton. We invoice through QuickBooks and most customers pay late.</q></>],
            ['Run your task and check it', 'Compare the result with how you’d have done it. Correct it in plain words, then ask Claude to write down the corrections as rules you can reuse.'],
          ]} />
        </Section>
        <Section title="Good first tasks">
          <Points items={[
            ['Overdue invoices', '“List invoices more than 30 days late and draft a polite reminder for each. Don’t send anything.”'],
            ['Customer email', '“Draft a reply to this customer using our prices and hours. Flag anything you aren’t sure about.”'],
            ['Monday summary', '“Summarize last week’s sales and list three things I should look at today.”'],
          ]} />
        </Section>
        <Section title="Before you add a second app">
          <p>Use the first one for two weeks. By then you’ll know which answers you trust and which ones you always end up fixing. Then read <Link href="/claude/questions/is-claude-safe-for-business" className={link}>what’s safe to connect</Link>.</p>
        </Section>
        <Section title="When it’s worth getting help">
          <ul className="list-disc pl-6 space-y-2">
            <li>Several people need it, and each should see different things.</li>
            <li>The task crosses three or more apps, or an app Claude doesn’t connect to yet.</li>
            <li>You handle patient records and need to keep them apart from what Claude can see.</li>
            <li>You started a month ago and nobody on your team is using it.</li>
          </ul>
          <p>If that’s you, <A href={BOOK_HREF}>book a free consultation</A>. If you can do it alone, I’ll say so.</p>
        </Section>
      </>
    ),
  },
  {
    slug: 'claude-chatgpt-copilot-or-gemini',
    question: 'Claude, ChatGPT, Copilot or Gemini: which should my small business use?',
    title: 'Claude, ChatGPT, Copilot or Gemini for Small Business?',
    description: 'A plain comparison for small businesses: which AI fits Microsoft 365, Google Workspace or a mix of apps, what each costs per person, and how to test one.',
    answer: 'Start with where your work already lives. If it’s all in Microsoft 365, look at Copilot. If it’s all in Google Workspace, try the Gemini tools you may already have. If your work is spread across apps like QuickBooks, HubSpot and email, try Claude or ChatGPT.',
    checked: '2027-01-01',
    services: ['ai-help-portland', 'power-automate-microsoft-365-portland'],
    sources: [
      CLAUDE_PRICES,
      SMB_NEWS,
      ['ChatGPT Business seats and prices (OpenAI)', 'https://openai.com/index/premium-seats-chatgpt-business/'],
      ['Microsoft 365 Copilot Business prices (Microsoft)', 'https://www.microsoft.com/en-us/copilot/pricing/business'],
      ['ChatGPT Business with one seat (OpenAI)', 'https://help.openai.com/en/articles/20001624-chatgpt-business-single-seat-configuration'],
      ['Google Workspace plans (Google)', 'https://workspace.google.com/pricing'],
      ['Google Workspace yearly and monthly prices (Google)', 'https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans'],
      ['QuickBooks in Claude and ChatGPT (Intuit)', 'https://quickbooks.intuit.com/r/news/quickbooks-expands-into-claude-and-chatgpt-with-new-features/'],
    ],
    body: (
      <>
        <Section title="Side by side">
          <p>I sell Claude and Microsoft 365 setup, so weigh my view with that in mind.</p>
          <Table
            caption="Business plans, US prices before tax. Discounts come and go, so check before you buy."
            head={['Tool', 'Look here first if', 'Price per person', 'Keep in mind']}
            rows={[
              ['Claude Team', 'Your work crosses several apps and you want ready-made small business workflows', '$25 a month, or $20 paid yearly', 'Two-person minimum. One person can use Pro for $20 a month.'],
              ['ChatGPT Business', 'Your staff already use ChatGPT and like it', '$25 a month, or $20 paid yearly', 'Usually a two-person minimum, though some new customers can start with one. It connects to QuickBooks too.'],
              ['Microsoft 365 Copilot Business', 'You spend the day in Outlook, Teams, Word and Excel', '$21 a month, paid yearly', 'You also need a Microsoft 365 Business plan.'],
              ['Gemini in Google Workspace', 'You run on Gmail, Docs and Sheets', 'Included in Business Standard: $14 a month on a one-year plan, or $16.80 month to month', 'The cheaper Starter plan has fewer Gemini features.'],
            ]}
          />
        </Section>
        <Section title="Check what you already pay for">
          <p>Google Workspace plans include some Gemini features, and Microsoft 365 business plans include Copilot Chat, a lighter version of Copilot. Try those on a real task for a week before you buy anything new.</p>
          <p>You may not need AI at all. If the job is moving information by fixed rules, such as saving email attachments to a folder, <Link href="/claude/power-automate-microsoft-365-portland" className={link}>Power Automate</Link> can often do it with the Microsoft 365 plan you have.</p>
        </Section>
        <Section title="How to choose in one afternoon">
          <Points numbered items={[
            ['Pick one real task', 'Use something from last week, with the details that identify customers taken out.'],
            ['Give each tool the same request', 'Two tools is enough. Use the same words and the same files.'],
            ['Time the fixing', 'The better tool is the one whose answer takes you less time to correct.'],
            ['Check the connections', 'Make sure it links to the one app you can’t work without, on the plan you’d buy.'],
            ['Buy monthly if you can', 'These tools change quickly. Pay yearly once your team is using it every week.'],
          ]} />
        </Section>
        <Section title="Two things people get wrong">
          <Points items={[
            ['Buying several at once', 'One tool that everyone knows how to use beats three that nobody has learned.'],
            ['Choosing by the newest headline', 'The companies leapfrog each other all year. How well a tool connects to your apps matters longer.'],
          ]} />
          <p>If you handle patient records, the plan matters more than the brand. Start with <Link href="/claude/questions/is-claude-safe-for-business" className={link}>what to keep out of Claude</Link>.</p>
        </Section>
      </>
    ),
  },
]
