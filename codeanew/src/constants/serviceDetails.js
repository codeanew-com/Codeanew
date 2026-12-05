// Static content for each service page at /services/:slug
// No icon imports here, so scripts/generate-sitemap.js can read this file too.
// To add a service: add an entry below AND add the same slug to the service in constants/services.js

export const serviceDetails = [
	// ─── Digital Transformation ───────────────────────────────
	{
		slug: "ai-ml-automation",
		title: "AI, ML & Automation",
		pillar: "Digital Transformation",
		seoTitle: "AI, Machine Learning & Automation Services in UAE — codeanew",
		seoDescription:
			"Practical AI, machine learning and workflow automation for UAE businesses. Chatbots, document processing, forecasting and automated workflows that save time.",
		headline: "Put AI to work on the tasks that slow your team down",
		intro:
			"AI doesn't have to be complicated or expensive. We find the repetitive, time-consuming work in your business and use AI, machine learning and automation to handle it — so your team can focus on the work that actually needs people.",
		includes: [
			"AI chatbots and assistants for customer support and sales",
			"Document and invoice processing (read, extract and file data automatically)",
			"Workflow automation between the tools you already use",
			"Sales and demand forecasting from your own data",
			"Custom AI features added to your existing website or app",
			"Reports and dashboards that update themselves",
		],
		benefits: [
			{ title: "Save hours every week", desc: "Repetitive tasks like data entry, follow-ups and reports run on their own." },
			{ title: "Fewer mistakes", desc: "Automated steps don't get tired, skip fields or copy the wrong number." },
			{ title: "Better decisions", desc: "See trends in your own data instead of guessing." },
			{ title: "Start small", desc: "We begin with one clear use case and grow from there — no big-bang projects." },
		],
		faqs: [
			{ q: "Do I need a lot of data to use AI?", a: "Not always. Many useful tools — like chatbots, document reading and workflow automation — work with little or no historical data. Forecasting and prediction need more, and we'll tell you honestly if your data is ready." },
			{ q: "Will AI replace my staff?", a: "Our goal is to remove boring, repetitive work, not people. Most clients use the time saved to serve more customers or grow the business." },
			{ q: "Is my business data safe?", a: "Yes. We choose tools and hosting that keep your data private, and we can run models on your own servers when needed." },
		],
	},
	{
		slug: "business-digitization",
		title: "Business Digitization",
		pillar: "Digital Transformation",
		seoTitle: "Business Digitization Services in Dubai & UAE — codeanew",
		seoDescription:
			"Move your business off paper and spreadsheets. codeanew replaces manual processes with simple digital systems for UAE SMEs — forms, approvals, records and reports.",
		headline: "Move your business off paper and spreadsheets",
		intro:
			"If your team still runs on paper forms, WhatsApp messages and shared Excel files, things get lost and work slows down. We turn those manual processes into simple digital systems that everyone can use — from the office or a phone.",
		includes: [
			"Review of your current processes to find what to digitize first",
			"Digital forms that replace paper and email back-and-forth",
			"Approval workflows (leave, purchases, expenses and more)",
			"A central place for customer, staff and stock records",
			"Moving your existing Excel and paper data into the new system",
			"Training for your team so everyone actually uses it",
		],
		benefits: [
			{ title: "Find anything fast", desc: "All your records in one place, searchable in seconds." },
			{ title: "Work from anywhere", desc: "Your team can submit, approve and check things from their phone." },
			{ title: "Clear accountability", desc: "See who did what and when — no more lost papers." },
			{ title: "Ready to grow", desc: "Digital processes handle more customers without more paperwork." },
		],
		faqs: [
			{ q: "Where do we start?", a: "We start with a short review of how your business works today, then pick the one or two processes that waste the most time. Quick wins first." },
			{ q: "My team isn't very technical. Will they cope?", a: "Yes. We design for simplicity and include hands-on training. If a system is hard to use, people won't use it — so ease of use is part of the job." },
			{ q: "Can you move our old Excel data across?", a: "Yes. Data migration from spreadsheets and older systems is part of the service." },
		],
	},
	{
		slug: "crm-erp-implementation",
		title: "CRM & ERP Implementation",
		pillar: "Digital Transformation",
		seoTitle: "CRM & ERP Implementation in UAE — codeanew",
		seoDescription:
			"CRM and ERP setup for UAE businesses — ERPNext, HubSpot, Zoho and custom systems. Configured for how you work, with data migration, training and support.",
		headline: "The right CRM or ERP, set up for how you actually work",
		intro:
			"A CRM or ERP should make your work easier, not add more steps. We help you pick the right system, configure it around your real processes, move your data across and train your team — so it's used from day one.",
		includes: [
			"Help choosing the right system for your size and budget",
			"Setup and configuration of ERPNext, HubSpot, Zoho and similar platforms",
			"Sales pipeline, customer records and follow-up tracking",
			"Accounting, invoicing, inventory and HR modules",
			"Data migration from spreadsheets or your old system",
			"Integrations with your website, email and other tools",
			"Staff training and ongoing support",
		],
		benefits: [
			{ title: "One source of truth", desc: "Sales, stock, finance and staff data in one connected system." },
			{ title: "No lost leads", desc: "Every enquiry is tracked and followed up." },
			{ title: "Real-time reports", desc: "See how the business is doing without building reports by hand." },
			{ title: "Built around you", desc: "We configure the system to your process, not the other way round." },
		],
		faqs: [
			{ q: "Which CRM or ERP do you recommend?", a: "It depends on your size, budget and what you need. We often use ERPNext for its flexibility and low cost, but we're not tied to one product — we'll recommend what fits." },
			{ q: "How long does implementation take?", a: "A simple CRM setup can take a few weeks. A full ERP with several departments takes longer. We'll give you a clear timeline after understanding your needs." },
			{ q: "Can it work with our existing tools?", a: "Usually, yes. We connect your CRM or ERP with your website forms, email and other systems where possible." },
		],
	},
	{
		slug: "support-maintenance",
		title: "Support & Maintenance",
		pillar: "Digital Transformation",
		seoTitle: "Website & Software Support and Maintenance in UAE — codeanew",
		seoDescription:
			"Ongoing support and maintenance for websites, apps and business systems in the UAE. Bug fixes, updates, security, backups and new features from one reliable team.",
		headline: "We stay with you after launch",
		intro:
			"Launching is just the start. Websites, apps and systems need updates, fixes and improvements to stay fast and secure. We look after your technology so you don't have to worry about it — whether we built it or someone else did.",
		includes: [
			"Bug fixes and quick help when something stops working",
			"Security updates and software upgrades",
			"Regular backups and uptime monitoring",
			"Speed and performance improvements",
			"Small changes and new features as your business grows",
			"Monthly support plans or pay-as-you-go hours",
		],
		benefits: [
			{ title: "Peace of mind", desc: "Someone is watching your systems and fixing issues early." },
			{ title: "Stay secure", desc: "Updates and patches applied before they become problems." },
			{ title: "Keep improving", desc: "Your website or app keeps getting better, not older." },
			{ title: "One contact", desc: "A single team that knows your setup — no explaining it again each time." },
		],
		faqs: [
			{ q: "Do you support websites or apps you didn't build?", a: "Yes. We start with a short review of the code and hosting, then tell you what needs attention before taking it on." },
			{ q: "How fast do you respond?", a: "Response times depend on your support plan. Urgent issues that take your site or system down are always handled first." },
			{ q: "Do I have to sign a long contract?", a: "No. We offer monthly plans and pay-as-you-go hours, so you can choose what suits you." },
		],
	},

	// ─── Custom Software Development ──────────────────────────
	{
		slug: "web-development",
		title: "Web Development",
		pillar: "Custom Software Development",
		seoTitle: "Web Development Company in Dubai, UAE — codeanew",
		seoDescription:
			"Custom website and web application development in Dubai and the UAE. Fast, secure, SEO-ready websites, portals and web apps built with React and modern tools.",
		headline: "Fast, scalable websites and web apps built for your business",
		intro:
			"Your website is often the first thing customers see. We build fast, secure and easy-to-manage websites and web applications — from company sites to customer portals and booking systems — designed to bring in business.",
		includes: [
			"Company websites and landing pages",
			"Custom web applications and customer portals",
			"Booking, quote and tracking systems",
			"Content management so you can update pages yourself",
			"SEO-ready structure, speed optimisation and analytics",
			"Arabic and English (bilingual) websites",
			"Hosting setup and launch",
		],
		benefits: [
			{ title: "Fast loading", desc: "Speed keeps visitors on your site and helps your Google ranking." },
			{ title: "Mobile-first", desc: "Looks and works great on every phone, tablet and screen." },
			{ title: "Easy to update", desc: "Change text, images and posts without calling a developer." },
			{ title: "Built to grow", desc: "Start simple and add features as your business needs them." },
		],
		faqs: [
			{ q: "How long does a website take?", a: "A company website usually takes a few weeks. Custom web applications take longer depending on the features. You'll get a clear timeline before we start." },
			{ q: "Can I update the website myself?", a: "Yes. We set up an easy content management system so you can edit pages, images and blog posts yourself." },
			{ q: "Do you build Arabic websites?", a: "Yes. We build Arabic, English and bilingual websites with proper right-to-left (RTL) layouts." },
		],
	},
	{
		slug: "mobile-app-development",
		title: "Mobile App Development",
		pillar: "Custom Software Development",
		seoTitle: "Mobile App Development in Dubai, UAE — iOS & Android — codeanew",
		seoDescription:
			"iOS and Android app development in Dubai and the UAE. Native and cross-platform mobile apps for customers and staff, from design to App Store launch.",
		headline: "Native and cross-platform apps for iOS and Android",
		intro:
			"Whether it's an app for your customers or a tool for your team in the field, we design and build mobile apps that are simple to use and reliable. We handle everything from the first idea to publishing on the App Store and Google Play.",
		includes: [
			"iOS and Android apps from one shared codebase (cross-platform)",
			"Native apps when you need maximum performance",
			"Customer apps for booking, ordering, loyalty and tracking",
			"Staff and field apps for deliveries, inspections and sales",
			"Admin dashboards and backend systems for your app",
			"App Store and Google Play publishing",
			"Updates and support after launch",
		],
		benefits: [
			{ title: "Closer to customers", desc: "Your business is one tap away on their phone." },
			{ title: "Push notifications", desc: "Reach customers directly with offers and updates." },
			{ title: "Works in the field", desc: "Staff apps can work offline and sync when back online." },
			{ title: "One team", desc: "Design, app, backend and publishing handled together." },
		],
		faqs: [
			{ q: "Should I build native or cross-platform?", a: "For most businesses, cross-platform is faster and more cost-effective because one codebase runs on both iOS and Android. We recommend native only when you need special performance or device features." },
			{ q: "Do you publish the app for me?", a: "Yes. We prepare and submit your app to the Apple App Store and Google Play, and handle the review process." },
			{ q: "Can my app connect to my existing system?", a: "Yes. We can connect your app to your website, CRM, ERP or other systems through APIs." },
		],
	},
	{
		slug: "ecommerce",
		title: "E-commerce",
		pillar: "Custom Software Development",
		seoTitle: "E-commerce Website Development in UAE — codeanew",
		seoDescription:
			"E-commerce store development in Dubai and the UAE — Shopify and custom online stores with local payment gateways, delivery integration and conversion-focused design.",
		headline: "Online stores that turn visitors into customers",
		intro:
			"Selling online should be simple for you and your customers. We build e-commerce stores that look great, load fast and make checkout easy — connected to local payment gateways and delivery partners in the UAE.",
		includes: [
			"Shopify stores and custom-built e-commerce websites",
			"Product catalogue setup and data import",
			"Local payment gateways and cash-on-delivery",
			"Delivery and courier integrations",
			"Discounts, coupons and abandoned-cart recovery",
			"Order, stock and customer management",
			"SEO and speed optimisation for product pages",
		],
		benefits: [
			{ title: "Sell 24/7", desc: "Your store takes orders even when you're closed." },
			{ title: "Smooth checkout", desc: "Fewer steps and local payment options mean fewer abandoned carts." },
			{ title: "Easy to manage", desc: "Add products, run offers and track orders from one dashboard." },
			{ title: "Found on Google", desc: "SEO-friendly product pages help new customers find you." },
		],
		faqs: [
			{ q: "Shopify or a custom store?", a: "Shopify is great for most stores and is quick to launch. A custom store makes sense when you need special features, complex pricing or deep integration with your own systems. We'll advise you honestly." },
			{ q: "Which payment methods can I accept?", a: "We can connect popular UAE payment gateways, card payments, Apple Pay / Google Pay where supported, and cash on delivery." },
			{ q: "Can you move my existing store?", a: "Yes. We can migrate products, customers and orders from your current platform." },
		],
	},
	{
		slug: "ui-ux-design",
		title: "UI/UX Design",
		pillar: "Custom Software Development",
		seoTitle: "UI/UX Design Services in Dubai, UAE — codeanew",
		seoDescription:
			"UI/UX design for websites, web apps and mobile apps in the UAE. User research, wireframes, prototypes and clean interfaces people enjoy using.",
		headline: "Interfaces people actually enjoy using",
		intro:
			"Good design isn't just about looking nice — it's about making things easy. We design websites and apps that are clear, simple and pleasant to use, so your customers find what they need and your team gets work done faster.",
		includes: [
			"User research and understanding your customers",
			"User flows and wireframes",
			"Clickable prototypes you can test before building",
			"Visual design for websites, web apps and mobile apps",
			"Design systems so everything stays consistent",
			"Review and improvement of existing websites and apps",
		],
		benefits: [
			{ title: "Easier to use", desc: "Clear layouts mean fewer support questions and happier users." },
			{ title: "More conversions", desc: "Good design guides visitors to call, book or buy." },
			{ title: "Test before you build", desc: "Prototypes catch problems early, when they're cheap to fix." },
			{ title: "Consistent brand", desc: "Every screen looks and feels like your business." },
		],
		faqs: [
			{ q: "Can you just design, without building?", a: "Yes. We can deliver designs and prototypes for your own developers, or design and build together." },
			{ q: "What do I receive at the end?", a: "You get the design files, a clickable prototype and a simple style guide so everything stays consistent." },
			{ q: "Can you improve my existing website or app?", a: "Yes. We review what you have, find where users get stuck and redesign those parts first." },
		],
	},

	// ─── Cloud & Infrastructure ───────────────────────────────
	{
		slug: "cloud-hosting-devops",
		title: "Cloud Hosting & DevOps",
		pillar: "Cloud & Infrastructure",
		seoTitle: "Cloud Hosting & DevOps Services in UAE — codeanew",
		seoDescription:
			"Managed cloud hosting and DevOps for UAE businesses. Secure servers, automatic deployments, backups, monitoring and infrastructure that scales with your growth.",
		headline: "Infrastructure that's fast, secure and ready to grow",
		intro:
			"Your website and systems need a solid home. We set up and manage cloud servers, automate deployments and keep everything backed up and monitored — so your business stays online and your team can ship updates with confidence.",
		includes: [
			"Cloud server setup and management",
			"Moving websites and apps to the cloud",
			"Automatic deployments (CI/CD)",
			"SSL certificates, firewalls and security hardening",
			"Daily backups and disaster recovery",
			"Uptime and performance monitoring",
			"Cost reviews to keep hosting bills under control",
		],
		benefits: [
			{ title: "Stay online", desc: "Monitoring and backups keep downtime to a minimum." },
			{ title: "Safer systems", desc: "Servers are secured and kept up to date." },
			{ title: "Faster releases", desc: "Automated deployments make updates quick and low-risk." },
			{ title: "Pay for what you need", desc: "Right-sized servers that grow with you." },
		],
		faqs: [
			{ q: "Which cloud providers do you work with?", a: "We work with providers such as DigitalOcean, Hetzner, AWS and others, and choose based on your needs, location and budget." },
			{ q: "Can you move my website from my current host?", a: "Yes. We plan the move carefully to avoid downtime, including your files, databases and email settings." },
			{ q: "Do you manage the servers after setup?", a: "Yes. We offer ongoing management including updates, monitoring, backups and support." },
		],
	},
	{
		slug: "business-email-services",
		title: "Business Email Services",
		pillar: "Cloud & Infrastructure",
		seoTitle: "Business Email Setup in UAE — Microsoft 365 & Google Workspace — codeanew",
		seoDescription:
			"Professional business email for UAE companies. Microsoft 365 / Exchange and Google Workspace setup, migration, security (SPF, DKIM, DMARC) and support.",
		headline: "Professional email on your own domain, done right",
		intro:
			"Email on your own domain (like you@yourcompany.com) builds trust with customers. We set up Microsoft 365 or Google Workspace properly, move your old emails across and configure security so your messages land in the inbox, not spam.",
		includes: [
			"Microsoft 365 / Exchange and Google Workspace setup",
			"Email addresses on your own domain",
			"Migration of old emails, contacts and calendars",
			"SPF, DKIM and DMARC setup to improve delivery and stop spoofing",
			"Shared mailboxes, aliases and group addresses",
			"Setup on staff laptops and phones",
			"User management and ongoing support",
		],
		benefits: [
			{ title: "Look professional", desc: "Your own domain builds trust with every email you send." },
			{ title: "Reach the inbox", desc: "Correct DNS and security settings keep you out of spam." },
			{ title: "Nothing lost", desc: "Old emails, contacts and calendars moved across safely." },
			{ title: "Easy admin", desc: "Add or remove staff accounts quickly when your team changes." },
		],
		faqs: [
			{ q: "Microsoft 365 or Google Workspace?", a: "Both are excellent. Microsoft 365 suits teams that use Outlook, Word and Excel heavily; Google Workspace suits teams that prefer Gmail and Google Docs. We'll help you choose." },
			{ q: "Will we lose any emails during the move?", a: "No. We migrate your existing emails, contacts and calendars and plan the switch to avoid lost messages." },
			{ q: "Why do my emails go to spam?", a: "Usually it's missing or wrong SPF, DKIM or DMARC records. We check and fix these as part of the setup." },
		],
	},
];

export const getServiceDetail = (slug) => serviceDetails.find((s) => s.slug === slug);
