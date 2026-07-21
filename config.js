const CONFIG = {
    // Replace with your Supabase Project URL (found in Settings -> API)
    SUPABASE_URL: "https://nkgvlmjxcklanjzuowux.supabase.co",

    // Replace with your Supabase Anon API Key (found in Settings -> API)
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5rZ3ZsbWp4Y2tsYW5qenVvd3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MzAyMzQsImV4cCI6MjA5NzEwNjIzNH0._ADrKpORM5mJhug2O6K_6FswCy8DfwEJMBw6QWPKMdg",

    // Replace with your Lemon Squeezy Store Product Subscription Checkout URL
    LEMON_SQUEEZY_CHECKOUT_URL: "https://loomrate.lemonsqueezy.com/checkout/buy/81e62ff4-4281-48f6-83ae-a20a3556ab60",

    // Dev Premium Override - set to true to unlock premium features locally without paying
    DEV_MODE_PREMIUM: false,

    // ---------------------------------------------------------------------------
    // Recommended tools shown on /recommended-tools (affiliate / partner links).
    //
    // HONESTY + FTC COMPLIANCE:
    //   - Only list tools you have personally used or vetted — your reputation
    //     is the asset here.
    //   - Set `url` to YOUR affiliate / referral link once you're approved for
    //     each program. Until then it can point to the tool's homepage (earns no
    //     commission, but isn't broken). Entries with an empty `url` are skipped
    //     at render time, so it's safe to leave a slot blank while you apply.
    //   - The page renders a visible affiliate disclosure automatically.
    //
    // This is the highest-leverage monetization channel for a high-intent
    // freelancer audience (banking, taxes, formation, and invoicing offers pay
    // far more per conversion than a $5.99/mo subscription on a use-once tool).
    // ---------------------------------------------------------------------------
    AFFILIATE_DISCLOSURE: true,
    AFFILIATE_TOOLS: [
        {
            category: "Business Banking",
            name: "Found",
            blurb: "Business banking and bookkeeping built for the self-employed, with automatic expense tracking and real-time tax estimates.",
            url: "https://found.com",
            cta: "Open an account"
        },
        {
            category: "Accounting & Taxes",
            name: "QuickBooks Solopreneur",
            blurb: "Track income, expenses, mileage, and estimated quarterly taxes in one place — exports clean reports at filing time.",
            url: "https://quickbooks.intuit.com/solopreneur/",
            cta: "Start free trial"
        },
        {
            category: "Accounting & Taxes",
            name: "Keeper",
            blurb: "Scans your transactions to surface freelance tax write-offs you'd otherwise miss, then helps you file.",
            url: "https://www.keepertax.com",
            cta: "Find write-offs"
        },
        {
            category: "Invoicing & Contracts",
            name: "Bonsai",
            blurb: "All-in-one proposals, contracts, invoicing, and payments designed specifically for freelancers and agencies.",
            url: "https://www.hellobonsai.com",
            cta: "Try Bonsai"
        },
        {
            category: "Time Tracking",
            name: "Toggl Track",
            blurb: "One-click time tracking so you can see where your billable hours actually go — and bill for the ones you're giving away.",
            url: "https://toggl.com/track/",
            cta: "Track your hours"
        },
        {
            category: "Business Formation",
            name: "Northwest Registered Agent",
            blurb: "Form an LLC with a privacy-first registered agent service — useful once your freelance income justifies separating your business.",
            url: "https://www.northwestregisteredagent.com",
            cta: "Form an LLC"
        }
    ]
};
