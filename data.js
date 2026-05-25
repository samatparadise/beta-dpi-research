// DPI Pyramid data
// Layers now flow top-down: funders (top) → citizens (bottom)

const PYRAMID_DATA = {
  // Layers from top (cause) to bottom (effect)
  layers: [
    {
      id: 'funders',
      category: 'Philanthropic funders',
      subtitle: 'The architects: replacing public capacity with infrastructure they fund and shape',
      width: 35,
      nodes: [
        { id: 'gates', name: 'Gates Foundation', detail: '$220M+ committed' },
        { id: 'rockefeller', name: 'Rockefeller', detail: 'Co-Develop co-founder' },
        { id: 'omidyar', name: 'Omidyar Network', detail: 'Co-Develop co-founder' },
        { id: 'nilekani-phil', name: 'Nilekani Philanthropies', detail: 'Co-Develop co-founder' },
        { id: 'ellison-fdn', name: 'Ellison Foundation', detail: '£257M+ to TBI' },
      ]
    },
    {
      id: 'intermediaries',
      category: 'Intermediary "public goods" organizations',
      subtitle: 'The builders: open-source software, privately governed',
      width: 50,
      nodes: [
        { id: 'codevelop', name: 'Co-Develop', detail: 'Dedicated DPI fund' },
        { id: 'dpga', name: 'DPGA', detail: 'Standards body' },
        { id: 'mosip', name: 'MOSIP', detail: 'Identity platform' },
        { id: 'mojaloop', name: 'Mojaloop', detail: 'Payment rails' },
        { id: 'cdpi-ekstep', name: 'CDPI / EkStep / iSPIRT', detail: 'India advisory network' },
        { id: 'tbi', name: 'Tony Blair Institute', detail: 'Policy advocacy' },
      ]
    },
    {
      id: 'multilateral',
      category: 'Multilateral legitimizers',
      subtitle: 'The launderers: turning private agendas into "global consensus"',
      width: 65,
      nodes: [
        { id: 'g20', name: 'G20 (under India)', detail: '2023 New Delhi Declaration' },
        { id: 'un-undp', name: 'UN / UNDP', detail: 'Global Digital Compact' },
        { id: 'worldbank', name: 'World Bank', detail: 'ID4D, G2Px' },
        { id: 'fifty-in-five', name: '50-in-5 Campaign', detail: '~30 countries committed' },
      ]
    },
    {
      id: 'governments',
      category: 'Governments & state agencies',
      subtitle: 'The deployers: shrinking their own capacity in the name of efficiency',
      width: 80,
      nodes: [
        { id: 'india-gov', name: 'Govt of India', detail: 'UIDAI, MeitY' },
        { id: 'uk-gov', name: 'UK Government', detail: 'Cabinet Office, Home Office' },
        { id: 'eu-gov', name: 'European Commission', detail: 'eIDAS 2.0' },
        { id: 'donor-govs', name: 'Donor governments', detail: 'Norway, Germany, Estonia, USAID, FCDO' },
      ]
    },
    {
      id: 'citizens',
      category: 'Citizens & populations',
      subtitle: 'The subjects: legibility, exclusion, dependency',
      width: 100,
      nodes: [
        { id: 'india-pop', name: '1.4B India', detail: 'Aadhaar enrolled' },
        { id: 'eu-pop', name: '450M EU', detail: 'EUDI Wallet by 2026' },
        { id: 'africa-pop', name: '20+ MOSIP countries', detail: 'Philippines, Morocco, Togo, Ethiopia, Sierra Leone…' },
        { id: 'uk-pop', name: '67M UK', detail: 'Brit Card proposed' },
      ]
    },
  ],

  quotes: {
    funders: {
      text: 'Data has become the new oil. Just like oil was the basis for transformation of the 20th century, data is the basis for 21st century.',
      attr: 'Nandan Nilekani (2017)'
    },
    intermediaries: {
      text: 'UIDAI will issue some circular, there is an ordinance in the works, and then an amendment to the law will happen. Please don\'t tweet this, but that is what the process is.',
      attr: 'Leaked iSPIRT recording (2018)'
    },
    multilateral: {
      text: 'A key outcome of India\'s G20 Presidency was the multilateral consensus on Digital Public Infrastructure.',
      attr: 'Carnegie Endowment for International Peace (2023)'
    },
    governments: {
      text: 'Aadhaar enabled us to acquire a million customer a day, which is unheard of in the industry as a whole.',
      attr: 'Mukesh Ambani, Reliance (2017)'
    },
    citizens: {
      text: 'There is no durable safeguard against mission creep once the infrastructure for a digital ID has been built.',
      attr: 'Statewatch, on the UK Brit Card (2025)'
    }
  },

  agendas: [
    {
      id: 'state-shrinkage',
      title: 'State capacity replacement',
      summary: 'Welfare officers replaced by algorithms. Civil registration outsourced to "platforms." The state retains liability but loses capability.',
      targetLayer: 'governments',
      sources: [
        { label: 'Tech Policy Press: Public Infrastructure and Private Surveillance', url: 'https://www.techpolicy.press/public-infrastructure-and-private-surveillance-in-indias-aadhaar-system/' }
      ]
    },
    {
      id: 'data-extraction',
      title: 'Data extraction at scale',
      summary: 'Public rails become funnels for behavioral data into private hands. eKYC at near-zero cost made the poor commercially viable as data subjects.',
      targetLayer: 'citizens',
      sources: [
        { label: 'IMF Working Paper on Aadhaar eKYC economics', url: 'https://www.elibrary.imf.org/view/journals/001/2019/166/article-A001-en.xml' }
      ]
    },
    {
      id: 'financialization',
      title: 'Financialization of identity',
      summary: 'Citizens become datafied loan applicants. "Indians will get loans based on data, not collateral." — Nilekani',
      targetLayer: 'citizens',
      sources: [
        { label: 'MIT Tech Review: The man who made India digital', url: 'https://www.technologyreview.com/2026/01/07/1129748/aadhaar-nandan-nilekani-india-digital-biometric-identity-data/' }
      ]
    },
    {
      id: 'function-creep',
      title: 'Function creep / surveillance',
      summary: 'Narrow tools always expand. Aadhaar went from voluntary welfare ID to required for taxes, banking, SIMs, school enrollment. The UK followed the same script within days.',
      targetLayer: 'governments',
      sources: [
        { label: 'Statewatch briefing on UK Digital ID', url: 'https://www.statewatch.org/news/2025/december/uk-joint-briefing-on-the-do-not-introduce-digital-id-cards-parliamentary-petition-debate/' }
      ]
    },
    {
      id: 'corporate-rents',
      title: 'Corporate rent extraction',
      summary: 'Oracle, AWS, Microsoft, biometric vendors, fintechs, and consultancies (BCG, McKinsey) earn perpetual revenue from infrastructure designed and donated by foundations.',
      targetLayer: 'intermediaries',
      sources: [
        { label: 'Sheryl in Motion: Ellison, Blair and the NHS data grab', url: 'https://sherylinmotion.substack.com/p/the-oracle-of-the-brit-card-ellison' }
      ]
    },
  ],

  harms: [
    {
      id: 'jharkhand',
      label: 'Starvation deaths, Jharkhand',
      detail: 'Multiple deaths have been documented in Jharkhand, Rajasthan, and other Indian states after Aadhaar authentication failures denied food rations to people who were legally entitled. Indian government data showed authentication failure rates of around 49% in Jharkhand at the time of one notable cluster of deaths in 2017–2018. The Economic Survey of India and academic research by Jean Drèze and Reetika Khera have documented exclusion at scale.',
      sources: [
        { label: 'Reetika Khera: Impact of Aadhaar in welfare programmes (EPW)', url: 'https://www.epw.in/journal/2019/50/special-articles/impact-aadhaar-welfare-programmes.html' }
      ]
    },
    {
      id: 'odisha',
      label: '2M+ Odisha rations suspended',
      detail: 'In 2024, India\'s mandate of 100% e-KYC authentication for ration cards caused the state of Odisha alone to suspend over 2 million beneficiaries who could not complete the biometric process — typically the elderly, manual labourers with worn fingerprints, and people in remote areas without reliable connectivity. Similar patterns have been reported in Uttar Pradesh, Jharkhand, and Telangana.',
      sources: [
        { label: 'The Hindu: Odisha ration cards deactivation', url: 'https://www.thehindu.com/news/national/odisha/odisha-ration-cards-deactivation/article68942837.ece' }
      ]
    },
    {
      id: 'kenya-court',
      label: 'Kenya High Court rules Worldcoin unlawful',
      detail: 'In 2025, the Kenya High Court found that Worldcoin had unlawfully collected biometric data from Kenyan citizens and ordered the company to delete all iris scans within seven days. Worldcoin has since been banned or suspended in Spain, France, South Korea, Brazil, Indonesia, Hong Kong, and Argentina — showing that even outside the public-DPI framing, biometric capture at population scale faces serious legal challenge.',
      sources: [
        { label: 'Rest of World: Worldcoin global bans', url: 'https://restofworld.org/2026/sam-altman-worldcoin-zoom-tinder-partnerships/' }
      ]
    },
    {
      id: 'data-leak',
      label: 'Aadhaar database leaks',
      detail: 'In 2018, journalists at The Tribune (India) demonstrated that anonymous agents on WhatsApp were selling access to Aadhaar enrolment records for ₹500 (about $7). The UIDAI\'s initial public response was to file a criminal complaint against the journalist who reported it. Subsequent leaks have surfaced repeatedly through 2018–2024, including a 2023 incident in which records of over 800 million Indians were reportedly offered for sale on a hacking forum.',
      sources: [
        { label: 'The Tribune: Aadhaar database leak reporting', url: 'https://www.tribuneindia.com/news/archive/nation/rs-500-10-minutes-and-you-have-access-to-billion-aadhaar-details-355188' }
      ]
    },
    {
      id: 'uk-petition',
      label: '~3M sign UK petition against Brit Card',
      detail: 'In September 2025, Keir Starmer announced a mandatory digital ID scheme ("Brit Card") two days after a Tony Blair Institute report calling for one. The parliamentary petition opposing it gathered approximately three million signatures, making it one of the largest in UK history. In January 2026, the Labour government partially walked back the mandatory provisions.',
      sources: [
        { label: 'Big Brother Watch: No2DigitalID', url: 'https://bigbrotherwatch.org.uk/campaigns/no2digitalid/' }
      ]
    },
  ],

  // What this infrastructure makes possible (forward-looking)
  trajectories: [
    {
      id: 'programmable-money',
      title: 'Programmable money and conditional welfare',
      summary: 'DPI joins identity, payments, and data exchange into a single substrate. Once central bank digital currencies (CBDCs) run on top of it, money becomes programmable: it can expire, be restricted to specific merchants, or be released only when conditions are met. The architecture for "conditional welfare" — payments contingent on school attendance, vaccination, employment status — already exists.',
      signals: [
        'China\'s digital yuan has tested expiration features and merchant restrictions.',
        'Nigeria\'s eNaira launched in 2021 with programmability capabilities.',
        'The Bank for International Settlements publishes extensively on "programmability features" of CBDCs.',
        'The European Central Bank\'s digital euro consultations have explicitly debated holding limits and conditional use.'
      ],
      sources: [
        { label: 'BIS: CBDCs and the programmability of money', url: 'https://www.bis.org/publ/work976.htm' },
        { label: 'Congressional Research Service: CBDC surveillance concerns', url: 'https://crsreports.congress.gov/product/pdf/IF/IF11471' }
      ]
    },
    {
      id: 'no-exit',
      title: 'The end of meaningful exit',
      summary: 'Every DPI deployment to date has followed the same pattern: voluntary at launch, effectively mandatory within a few years. As cash phases out, paper alternatives disappear, and access to banking, employment, healthcare, and travel becomes contingent on digital ID, opting out becomes architecturally impossible. The category of "person who has no digital ID" becomes uninhabitable.',
      signals: [
        'India\'s Aadhaar: launched voluntary in 2009, effectively mandatory by 2017 despite repeated court interventions.',
        'UK Brit Card: announced as targeted at illegal work, expanded within days of announcement to "wider uses".',
        'EU eIDAS 2.0: wallets must be offered by all member states by Dec 2026; the strategic target is 80% adoption by 2030.',
        'Cash use has fallen below 10% of transactions in several countries with mature digital payment infrastructure.'
      ],
      sources: [
        { label: 'Statewatch: UK Digital ID briefing', url: 'https://www.statewatch.org/news/2025/december/uk-joint-briefing-on-the-do-not-introduce-digital-id-cards-parliamentary-petition-debate/' },
        { label: 'Privacy International: digital ID and exclusion', url: 'https://privacyinternational.org/learn/identity' }
      ]
    },
    {
      id: 'algorithmic-welfare',
      title: 'Algorithmic welfare without appeal',
      summary: 'As DPI scales, more eligibility decisions get automated. Each automated denial that survives is precedent for more automation. The result is exclusion at scale with no human in the loop — and an appeals process that collapses because there is no one to appeal to. This isn\'t hypothetical: it has already brought down governments.',
      signals: [
        'Netherlands: the childcare benefits scandal (toeslagenaffaire) — an algorithm flagged tens of thousands of families, mostly with immigrant backgrounds, as fraud risks. Government resigned in 2021.',
        'Australia: Robodebt — an automated debt-recovery algorithm issued false debts to hundreds of thousands of welfare recipients. Royal Commission concluded it was unlawful in 2023.',
        'India: ration card denials at scale via Aadhaar authentication failures; J-PAL found 88% of cancelled cards were genuine.',
        'UK: increasing use of algorithmic risk-scoring in benefits decisions; transparency requirements remain limited.'
      ],
      sources: [
        { label: 'Amnesty: Netherlands xenophobic algorithm', url: 'https://www.amnesty.org/en/latest/news/2021/10/xenophobic-machines-dutch-child-benefit-scandal/' },
        { label: 'Australian Royal Commission: Robodebt', url: 'https://robodebt.royalcommission.gov.au/' }
      ]
    },
    {
      id: 'health-data',
      title: 'Health data as the next frontier',
      summary: 'Digital identity + interoperable health records + AI is the explicitly stated end-state for several major actors. Once health, genetic, and diagnostic data are linked to a unified identity layer and made AI-accessible, the architecture for population-scale health profiling, insurance pricing, and predictive risk management is complete. Whoever controls the data platform controls the inferences.',
      signals: [
        'Larry Ellison\'s public statement on a "single unified data platform" containing healthcare, diagnostic, genomic, and digital health records of an entire population.',
        'NHS England awarded a £330M Federated Data Platform contract to Palantir in 2023.',
        'India\'s Ayushman Bharat Digital Mission (ABDM) creates unified health IDs linked to Aadhaar.',
        'TBI papers advocating "AI-ready health systems" tied to digital identity.'
      ],
      sources: [
        { label: 'Sheryl in Motion: Ellison, Blair and the NHS data grab', url: 'https://sherylinmotion.substack.com/p/the-oracle-of-the-brit-card-ellison' },
        { label: 'BMJ: Palantir and the NHS Federated Data Platform', url: 'https://www.bmj.com/content/383/bmj.p2752' }
      ]
    },
  ],

  funderIdeologies: [
    { id: 'gates', label: 'Gates', ideology: 'Development paternalism + technical solutionism' },
    { id: 'rockefeller', label: 'Rockefeller', ideology: 'Post-COVID "build back better" agenda' },
    { id: 'omidyar', label: 'Omidyar', ideology: 'Classical-liberal small-government tech philanthropy' },
    { id: 'nilekani', label: 'Nilekani', ideology: 'India as digital superpower + Hindu nationalism\'s modernizing wing' },
    { id: 'ellison', label: 'Ellison', ideology: 'Techno-authoritarian "best behavior" surveillance + Oracle revenue' },
  ],

  // Detail panels - prose, with entity-tailored section headers
  // Schema: { name, sections: [{heading, body}], quote?: {text, attr}, sources: [] }
  nodeDetails: {
    // === FUNDERS ===
    'gates': {
      name: 'Bill & Melinda Gates Foundation',
      sections: [
        {
          heading: 'What they fund',
          body: 'The single largest private funder of DPI globally. The Foundation committed $200 million in 2022 specifically to expand DPI worldwide, on top of a separate $20 million founding grant to seed Co-Develop. Gates directly funds MOSIP (the identity platform), Mojaloop (payment rails), and DIAL (the policy advocacy think-tank), and is the largest single backer of the 50-in-5 campaign to install DPI in 50 countries by 2028.'
        },
        {
          heading: 'What they get from it',
          body: 'Direct policy influence in over 50 countries — many of them in the Global South, none of which elected the Foundation. The Foundation\'s grantees are strategically positioned inside the UN and G20 processes that turn private agendas into "global consensus." Gates also helps shape the technical standards (interoperability, identity, payments) that govern how all of this works, giving it durable influence beyond any individual grant.'
        }
      ],
      sources: [
        { label: 'Gates Foundation: $200M DPI announcement', url: 'https://www.gatesfoundation.org/ideas/media-center/press-releases/2022/12/digital-public-infrastructure' }
      ]
    },
    'rockefeller': {
      name: 'Rockefeller Foundation',
      sections: [
        {
          heading: 'What they fund',
          body: 'The Rockefeller Foundation is the intellectual architect of the modern DPI agenda. Its 2021 report Co-Develop: Digital Public Infrastructure for an Equitable Recovery defined the framing that is now used by the UN, the World Bank, and 50+ governments. Rockefeller co-founded the Co-Develop fund alongside Gates, Omidyar, and Nilekani Philanthropies, and originated the "17 Rooms" initiative with Brookings where many of these DPI conversations took shape.'
        },
        {
          heading: 'What they get from it',
          body: 'Authorship of the dominant DPI policy frame is a remarkable source of soft power. Rockefeller has a seat at every major multilateral DPI table, shapes the terms of debate, and benefits from the historic prestige of being the philanthropy that "solved" digital infrastructure for development — a reputation that protects its broader portfolio.'
        }
      ],
      sources: [
        { label: 'Rockefeller: Co-Develop report (2021)', url: 'https://www.rockefellerfoundation.org/reports/co-develop-digital-public-infrastructure-for-an-equitable-recovery/' }
      ]
    },
    'omidyar': {
      name: 'Omidyar Network',
      sections: [
        {
          heading: 'What they fund',
          body: 'The philanthropic vehicle of eBay founder Pierre Omidyar. Omidyar Network was a co-founder of Co-Develop and an early backer of the Mojaloop Foundation, where it holds a board seat. The current CEO of Co-Develop, C.V. Madhukar, came directly from Omidyar Network — the kind of personnel overlap that means policy continues across nominally distinct organizations.'
        },
        {
          heading: 'What they get from it',
          body: 'Influence over global digital ID and payments standards aligned with Omidyar\'s broader portfolio of "classical liberal" small-government tech philanthropy. The intellectual frame — that public services should be delivered through neutral, open-source rails rather than directly by state agencies — happens to dovetail with the worldview of Silicon Valley libertarianism.'
        }
      ],
      sources: [
        { label: 'Co-Develop founding partners', url: 'https://www.codevelop.fund/' }
      ]
    },
    'nilekani-phil': {
      name: 'Nilekani Philanthropies',
      sections: [
        {
          heading: 'What they fund',
          body: 'The philanthropic vehicle of Nandan Nilekani — Infosys co-founder, founding chairman of UIDAI (the agency that built Aadhaar), and the single most influential individual in the global DPI push. Nilekani Philanthropies co-founded Co-Develop and provides much of the funding behind India\'s ecosystem of DPI advisory bodies (CDPI, EkStep). It is the channel through which the "India Stack" model is exported to other countries.'
        },
        {
          heading: 'What they get from it',
          body: 'The Nilekani network is unusual in that the philanthropic, advisory, technical, and policy roles are all held by the same small circle. Nilekani himself co-chaired India\'s G20 Task Force on DPI, which embedded the agenda into multilateral consensus. The benefit is not financial — it is the prestige and durable influence of being the person whose template defines what "DPI" means worldwide.'
        }
      ],
      quote: { text: 'Indians will get loans based on data, not collateral.', attr: 'Nandan Nilekani (2018)' },
      sources: [
        { label: 'MIT Tech Review: The man who made India digital', url: 'https://www.technologyreview.com/2026/01/07/1129748/aadhaar-nandan-nilekani-india-digital-biometric-identity-data/' }
      ]
    },
    'ellison-fdn': {
      name: 'Ellison Foundation',
      sections: [
        {
          heading: 'What they fund',
          body: 'Larry Ellison\'s personal philanthropy is the largest donor to the Tony Blair Institute by a significant margin. Investigative reporting in 2025 by Lighthouse Reports, the New Statesman, and Democracy for Sale documented that Ellison committed roughly £257 million to TBI between 2021 and 2023, with additional pledges since. The same period saw TBI expand from around 200 staff to nearly 1,000 and become the most influential external advocate for digital ID and centralised health data in the UK and beyond.'
        },
        {
          heading: 'What they get from it',
          body: 'Ellison is the founder and largest shareholder of Oracle, which has earned over £1.1 billion in UK public sector revenue alone since 2022 and is the underlying database vendor for many of the centralised platforms TBI advocates for. Investigative reporting describes TBI as functioning, in part, as a policy sales channel: it pushes governments to adopt "single unified data platforms" — the technical pattern Oracle is best positioned to build and host.'
        }
      ],
      quote: { text: 'Citizens will be on their best behaviour because constant surveillance.', attr: 'Larry Ellison (2024)' },
      sources: [
        { label: 'Democracy for Sale: Tony Blair, Larry Ellison\'s man', url: 'https://democracyforsale.substack.com/p/tony-blair-larry-ellisons-man-in' },
        { label: 'Sheryl in Motion: Ellison, Blair and the NHS Data Grab', url: 'https://sherylinmotion.substack.com/p/the-oracle-of-the-brit-card-ellison' }
      ]
    },

    // === INTERMEDIARIES ===
    'codevelop': {
      name: 'Co-Develop',
      sections: [
        {
          heading: 'What they do',
          body: 'A multi-donor fund created in 2022 with the explicit mission of installing DPI in 50 developing countries within five years. Founded jointly by the Gates Foundation, the Rockefeller Foundation, Omidyar Network, and Nilekani Philanthropies, with the four funders providing both initial capital and ongoing strategic direction.'
        },
        {
          heading: 'Who controls them',
          body: 'The board reflects the founding philanthropies and the CEO, C.V. Madhukar, has held senior roles at Omidyar Network and Rockefeller\'s "17 Rooms" initiative — meaning the people directing Co-Develop today are the same network that designed the DPI agenda in the first place. The fund is the principal vehicle through which the philanthropic agenda becomes operational programming in dozens of countries.'
        }
      ],
      sources: [
        { label: 'Co-Develop', url: 'https://www.codevelop.fund/' },
        { label: 'Rockefeller: Co-Develop Spearheads Global DPI Adoption', url: 'https://www.rockefellerfoundation.org/grantee-impact-stories/co-develop-spearheads-a-global-opportunity-for-dpi-adoption/' }
      ]
    },
    'dpga': {
      name: 'Digital Public Goods Alliance (DPGA)',
      sections: [
        {
          heading: 'What they do',
          body: 'The DPGA acts as a standards body: it decides which software, datasets, and AI systems qualify as "digital public goods" and therefore deserve global adoption and donor support. Co-founded by UNICEF, the Government of Norway, the Government of Sierra Leone, and India\'s iSPIRT in 2019, and registered as a Norwegian non-profit.'
        },
        {
          heading: 'Who controls them',
          body: 'Although structured as a multi-stakeholder body, the practical agenda is heavily influenced by the founding members and their funders — particularly the philanthropies that resource the secretariat (co-hosted by UNICEF and Norway\'s Norad). The DPGA standard has effectively become a kingmaker for which software platforms get adopted at population scale.'
        }
      ],
      sources: [
        { label: 'Digital Public Goods Alliance', url: 'https://digitalpublicgoods.net/' }
      ]
    },
    'mosip': {
      name: 'MOSIP — Modular Open Source Identity Platform',
      sections: [
        {
          heading: 'What they build',
          body: 'MOSIP is an open-source national identity platform — essentially Aadhaar-as-software-package, available for any country to deploy. It is hosted at the International Institute of Information Technology Bangalore (IIIT-B) and funded primarily by the Gates Foundation. As of 2025 it has been adopted by around 20 countries including the Philippines, Morocco, Togo, Sri Lanka, Ethiopia, Sierra Leone, Guinea, and Uganda, covering well over 100 million enrolled identities. It is India\'s single largest software export by reach.'
        },
        {
          heading: 'Who controls it',
          body: 'MOSIP is described as a vendor-neutral, open-source project. In practice, the core technical leadership and the funding flow ultimately trace back to the same philanthropic network — and the deployment of MOSIP in any given country typically involves a constellation of consultants, system integrators, and biometric vendors who benefit commercially.'
        }
      ],
      sources: [
        { label: 'Institut Montaigne: India\'s DPI success story', url: 'https://www.institutmontaigne.org/en/expressions/indias-digital-public-infrastructure-success-story-world' }
      ]
    },
    'mojaloop': {
      name: 'Mojaloop Foundation',
      sections: [
        {
          heading: 'What they build',
          body: 'Open-source software for instant retail payment systems, particularly aimed at developing countries. Originally developed with engineering support from Microsoft and the Gates Foundation, now run as a non-profit foundation. Deployed in Tanzania, Rwanda, and across Orange Mobile\'s 22-country African footprint.'
        },
        {
          heading: 'Who controls them',
          body: 'The Mojaloop board includes the Bill & Melinda Gates Foundation, Google, the Rockefeller Foundation, Omidyar Network, Ripple, and PhonePe (Walmart\'s Indian payment subsidiary). This is the same coalition of philanthropic funders that designed the DPI agenda, joined here by direct corporate beneficiaries of the resulting payment rails.'
        }
      ],
      sources: [
        { label: 'Mojaloop Foundation board members', url: 'https://www.businesswire.com/news/home/20200916005163/en/Global-Organizations-Join-the-Mojaloop-Foundation-to-Advance-Financial-Inclusion' }
      ]
    },
    'cdpi-ekstep': {
      name: 'CDPI, EkStep, and iSPIRT',
      sections: [
        {
          heading: 'What they do',
          body: 'These three organizations form the India-based advisory network that exports the "India Stack" model. The Centre for Digital Public Infrastructure (CDPI) provides technical advisory to over 40 governments. EkStep Foundation — founded by Nandan Nilekani, Rohini Nilekani, and Shankar Maruwada — builds DPI tools and has a Joint Innovation Center with AWS. iSPIRT is the Indian software industry lobby that coined the term "India Stack" and was central to the design of Aadhaar.'
        },
        {
          heading: 'Who controls them',
          body: 'All three are heavily shaped by the Nilekani circle. iSPIRT in particular has faced sustained criticism for regulatory capture — many of its volunteers are former UIDAI staff or close associates, and leaked recordings have surfaced of senior figures discussing how to circumvent Supreme Court restrictions on Aadhaar through ordinances and circulars.'
        }
      ],
      sources: [
        { label: 'Co-Develop: Investing in CDPI', url: 'https://www.codevelop.fund/insights-1/investing-in-the-center-for-digital-public-infrastructure-applying-infrastructure-thinking-to-governments-top-priorities' },
        { label: 'Scroll.in: iSPIRT regulatory capture investigation', url: 'https://scroll.in/article/908802/behind-rbis-digital-payments-panel-a-controversial-firms-shadow-conflict-of-interest-allegations' }
      ]
    },
    'tbi': {
      name: 'Tony Blair Institute for Global Change',
      sections: [
        {
          heading: 'What they do',
          body: 'TBI advises political leaders globally on digital transformation, with an unusually direct line into the upper levels of the UK Labour government and several African and Gulf states. It publishes prescriptive papers on digital ID, AI-ready health systems, and centralised data platforms. Reporting in 2025 by Lighthouse Reports, the New Statesman, and Democracy for Sale documented that the Institute\'s pivot toward this agenda coincided with its becoming financially dependent on Oracle founder Larry Ellison.'
        },
        {
          heading: 'Who controls them',
          body: 'TBI is chaired by Tony Blair. Its largest single donor by a significant margin is the Ellison Foundation. Former staff interviewed for the Lighthouse investigation described a cultural shift in which scepticism about AI and digital consolidation was "crowded out by boosterism," with conditions described as "toxic" for staff who questioned the orthodoxy.'
        }
      ],
      sources: [
        { label: 'Sheryl in Motion: Ellison, Blair and the NHS Data Grab', url: 'https://sherylinmotion.substack.com/p/the-oracle-of-the-brit-card-ellison' },
        { label: 'The Expose: Tony Blair digital ID scandal', url: 'https://expose-news.com/2025/09/29/tony-blair-embroiled-digital-id-scandal/' }
      ]
    },

    // === MULTILATERAL ===
    'g20': {
      name: 'G20 (India 2023 Presidency)',
      sections: [
        {
          heading: 'What they did',
          body: 'Under India\'s 2023 G20 Presidency, the New Delhi Leaders\' Declaration created the first multilateral consensus enshrining DPI as a global policy priority. The G20 Task Force on DPI was co-chaired by Amitabh Kant (India\'s G20 Sherpa) and Nandan Nilekani — meaning the architect of Aadhaar literally co-authored the framework that now governs how 20 of the world\'s largest economies discuss DPI.'
        },
        {
          heading: 'Why this matters',
          body: 'Multilateral consensus is laundering: once a policy idea exits the philanthropic-foundation world and re-enters as a G20 declaration, it acquires the appearance of democratic legitimacy without ever having been subjected to democratic debate in any of the 20 member states. Brazil and South Africa then carried the DPI agenda forward in 2024 and 2025 as part of the G20 troika.'
        }
      ],
      sources: [
        { label: 'Carnegie: Decoding the G20 consensus on DPI', url: 'https://carnegieendowment.org/research/2023/09/decoding-the-g20-consensus-on-digital-public-infrastructure-a-key-outcome-of-indias-presidency' }
      ]
    },
    'un-undp': {
      name: 'UN and UNDP',
      sections: [
        {
          heading: 'What they do',
          body: 'The UN Development Programme (UNDP) leads the UN system\'s engagement on DPI. It co-hosts the annual Global DPI Summit alongside Co-Develop and the World Bank, runs the DPI Safeguards Initiative, and is the primary partner for the 50-in-5 campaign. DPI is also embedded in the Global Digital Compact adopted at the UN General Assembly in 2024.'
        },
        {
          heading: 'Why this matters',
          body: 'UN endorsement gives DPI access to a development-cooperation channel that low- and middle-income governments find very hard to refuse. When the UNDP and the World Bank arrive in a country together with a DPI offer, the relationship is functionally one of conditional development assistance — even when no formal conditionality exists.'
        }
      ],
      sources: [
        { label: 'UNDP: Digital Public Infrastructure', url: 'https://www.undp.org/digital/digital-public-infrastructure' }
      ]
    },
    'worldbank': {
      name: 'World Bank',
      sections: [
        {
          heading: 'What they do',
          body: 'The World Bank operates the ID4D (Identification for Development) and G2Px (Digitizing Government-to-Person Payments) initiatives. ID4D alone has supported more than 60 countries to issue digital IDs to over 550 million people. The Bank also funds DPI deployments through its development loans, which creates an effective requirement that recipient countries adopt the recommended architecture.'
        },
        {
          heading: 'Why this matters',
          body: 'The World Bank brings two things philanthropies cannot: large-scale concessional finance, and the appearance of technocratic neutrality. Critical scholars argue the Bank pushes a uniform "big ID" template onto very different national contexts — privileging centralized, biometric, foundational identity systems over more federated or context-specific alternatives.'
        }
      ],
      sources: [
        { label: 'World Bank: Creating DPI for Empowerment', url: 'https://www.worldbank.org/en/results/2023/10/12/creating-digital-public-infrastructure-for-empowerment-inclusion-and-resilience' }
      ]
    },
    'fifty-in-five': {
      name: '50-in-5 Campaign',
      sections: [
        {
          heading: 'What they do',
          body: 'A coordinated campaign launched in November 2023 to install DPI components — digital ID, payments, and data exchange — in 50 countries within five years. Its partners are the UN, the Gates Foundation, Co-Develop, the UNDP, and the World Bank, alongside several donor governments. By late 2025 approximately 30 countries had publicly committed; early movers include Bangladesh, Estonia, Ethiopia, Moldova, Norway, Senegal, Sierra Leone, Singapore, Sri Lanka, Togo, and Brazil.'
        },
        {
          heading: 'Why this matters',
          body: 'The campaign is the principal mechanism for converting the philanthropic agenda into actual government commitments. The choice of language ("first movers", "campaign", "pledges") is striking: it borrows the framing of a climate or vaccine coalition, lending moral urgency to what is, structurally, a technology rollout.'
        }
      ],
      sources: [
        { label: '50-in-5 campaign', url: 'https://50in5.net/' }
      ]
    },

    // === GOVERNMENTS ===
    'india-gov': {
      name: 'Government of India',
      sections: [
        {
          heading: 'What they\'ve done',
          body: 'India is the global exporter-in-chief of the DPI model. Under Prime Minister Narendra Modi, the government has expanded Aadhaar from a welfare delivery tool into a near-universal identifier required for taxes, banking, telecommunications, and most forms of state interaction. India used its 2023 G20 Presidency to embed DPI into multilateral consensus, set up a Global DPI Repository under the Ministry of Electronics and IT (MeitY), and announced a $25 million Social Impact Fund to subsidise DPI adoption abroad.'
        },
        {
          heading: 'What\'s in it for them',
          body: 'DPI gives India a genuinely novel form of soft power: a piece of state infrastructure other countries actually want to copy. It also generates revenue for Indian software firms, consultancies, and integrators, and positions India as the alternative to both Chinese and American digital models. Domestically, the same infrastructure provides the state with a level of legibility over its population that no Indian government has previously had.'
        }
      ],
      sources: [
        { label: 'Carnegie: G20 consensus on DPI', url: 'https://carnegieendowment.org/research/2023/09/decoding-the-g20-consensus-on-digital-public-infrastructure-a-key-outcome-of-indias-presidency' }
      ]
    },
    'uk-gov': {
      name: 'UK Government',
      sections: [
        {
          heading: 'What they\'ve done',
          body: 'In September 2025, Prime Minister Keir Starmer announced a mandatory digital ID scheme ("Brit Card"), with the announcement coming two days after a Tony Blair Institute report calling for one. The parliamentary petition opposing the policy gathered approximately three million signatures — one of the largest in UK history. Faced with sustained opposition from civil liberties groups including Big Brother Watch, Privacy International, Liberty, and Statewatch, the Labour government partially walked back the mandatory provisions in January 2026, while keeping the underlying technical scheme intact.'
        },
        {
          heading: 'How this connects',
          body: 'The UK case is the clearest live example of a philanthropic-corporate agenda (Ellison → TBI → Number 10) translating directly into government policy. Oracle, the database vendor founded by TBI\'s largest donor, holds substantial UK public sector contracts and stands to benefit further from the consolidated data platforms the scheme implies.'
        }
      ],
      sources: [
        { label: 'Statewatch: digital ID briefing', url: 'https://www.statewatch.org/news/2025/december/uk-joint-briefing-on-the-do-not-introduce-digital-id-cards-parliamentary-petition-debate/' },
        { label: 'Big Brother Watch: No2DigitalID', url: 'https://bigbrotherwatch.org.uk/campaigns/no2digitalid/' }
      ]
    },
    'eu-gov': {
      name: 'European Commission',
      sections: [
        {
          heading: 'What they\'ve done',
          body: 'The eIDAS 2.0 Regulation (EU) 2024/1183, which came into force in 2024, requires all 27 EU member states to provide every citizen with a Digital Identity Wallet by the end of 2026. The Wallet is designed to be cross-border interoperable and to store credentials including ID cards, driving licences, diplomas, and health records. The Commission\'s strategic target is 80% adoption by 2030.'
        },
        {
          heading: 'How this connects',
          body: 'eIDAS 2.0 is the largest mandatory DPI deployment in the world by GDP, covering 450 million people. The European Data Protection Supervisor has warned that aggregation of payment data on central infrastructure creates "high systemic risk of individual or generalised surveillance." Privacy groups across Europe — EDRi, Access Now, La Quadrature du Net — have raised serious concerns about function creep and the lack of meaningful opt-out.'
        }
      ],
      sources: [
        { label: 'European Commission: EUDI Regulation', url: 'https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation' }
      ]
    },
    'donor-govs': {
      name: 'Donor governments',
      sections: [
        {
          heading: 'Who they are',
          body: 'A handful of wealthy-country donors fund DPI deployment in lower-income countries. Norway, via Norad, co-hosts the DPGA secretariat and has pledged around $50 million. Germany, via BMZ and GIZ, was a founding member of GovStack and has committed over €35 million. Estonia exports its X-Road data exchange model through ESTDEV. USAID (United States) funded Ukraine\'s Diia app. The UK\'s FCDO is a primary funder of DIAL alongside Gates and Sweden\'s SIDA.'
        },
        {
          heading: 'What\'s in it for them',
          body: 'For most donor governments the rationale is a mix of development outcomes, geopolitical positioning (offering a non-Chinese, non-purely-American alternative), and supporting their own technology ecosystems. Estonia in particular has built a national export industry around its X-Road technology.'
        }
      ],
      sources: [
        { label: 'CSIS: DPI in the Global South', url: 'https://www.csis.org/analysis/approaches-digital-public-infrastructure-global-south' }
      ]
    },

    // === CITIZENS ===
    'india-pop': {
      name: '1.4 billion Indians',
      sections: [
        {
          heading: 'Who they are',
          body: 'India\'s entire population is enrolled in or affected by Aadhaar, the world\'s largest biometric identity system. Although the Supreme Court of India ruled in 2018 that Aadhaar could not be made mandatory for private services, subsequent ordinances and circulars have effectively reversed much of that ruling — meaning that in practice, Aadhaar is required for filing taxes, opening a bank account, obtaining a SIM card, accessing the public distribution system for food, and a growing list of other essential interactions.'
        },
        {
          heading: 'What this means for them',
          body: 'Documented harms include multiple starvation deaths after authentication failures denied food rations, the cancellation of millions of legitimate ration cards because beneficiaries could not complete biometric authentication, repeated leaks of personal data on a vast scale, and exclusion of people with worn fingerprints (manual labourers, the elderly) and those in areas without reliable connectivity. The system has also been used by powerful bureaucrats to extract rents from welfare recipients.'
        }
      ],
      sources: [
        { label: 'Reetika Khera on Aadhaar exclusion', url: 'https://www.epw.in/journal/2019/50/special-articles/impact-aadhaar-welfare-programmes.html' }
      ]
    },
    'eu-pop': {
      name: '450 million EU residents',
      sections: [
        {
          heading: 'Who they are',
          body: 'The combined population of the 27 EU member states. Under eIDAS 2.0, every one of them must be offered a Digital Identity Wallet by the end of 2026, with the explicit strategic goal of 80% adoption by 2030.'
        },
        {
          heading: 'What this means for them',
          body: 'In principle, the EUDI Wallet preserves user control over which credentials are shared. In practice, the architecture concentrates sensitive identity data on infrastructure that links to payment, health, and government services — creating exactly the surface that the European Data Protection Supervisor and major civil liberties groups have flagged as a systemic surveillance risk. Once the infrastructure exists, future governments can expand its uses far beyond what is currently mandated.'
        }
      ],
      sources: [
        { label: 'EUDI Regulation', url: 'https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation' }
      ]
    },
    'africa-pop': {
      name: 'Populations of 20+ MOSIP countries',
      sections: [
        {
          heading: 'Who they are',
          body: 'Citizens of the 20-plus countries that have adopted MOSIP, the India-developed open-source identity platform: the Philippines, Morocco, Togo, Sri Lanka, Ethiopia, Sierra Leone, Guinea, Uganda, and others. Active enrolments exceed 100 million people, with system capacity for many times that.'
        },
        {
          heading: 'What this means for them',
          body: 'These deployments largely follow the Aadhaar pattern, which means the patterns of exclusion are also being exported: rural populations, the elderly, manual labourers with worn fingerprints, and people without consistent connectivity are most likely to be denied authentication. The Centre for Digital Public Infrastructure and other India-based advisors are actively shaping how these systems are deployed, which means the same architectural choices that produced harm in India are being repeated.'
        }
      ],
      sources: [
        { label: 'Biometric Update: MOSIP adoption tracking', url: 'https://www.biometricupdate.com/202311/11-countries-pledge-to-establish-inclusive-dpi-as-50-in-5-campaign-launches' }
      ]
    },
    'uk-pop': {
      name: '67 million UK residents',
      sections: [
        {
          heading: 'Who they are',
          body: 'The UK population, who in September 2025 were informed that they would be required to use a mandatory digital ID — a major reversal of a long-standing UK political consensus against national ID cards. The opposing parliamentary petition gathered approximately three million signatures.'
        },
        {
          heading: 'What this means for them',
          body: 'The Labour government partially walked back the mandatory provisions in January 2026 in response to sustained civil society opposition, but the underlying technical and regulatory framework remains in place. Statewatch and others have warned that once such infrastructure exists, it can be re-mandated by any future government via simple Act of Parliament — meaning the durable safeguard against expansion is not the current law but the public memory of the 2025–26 backlash.'
        }
      ],
      sources: [
        { label: 'Big Brother Watch: No2DigitalID', url: 'https://bigbrotherwatch.org.uk/campaigns/no2digitalid/' }
      ]
    },
  }
};
