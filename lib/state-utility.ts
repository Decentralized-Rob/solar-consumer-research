// Official pages checked December 27, 2026. The provider and issue determine coverage.
export type StateUtility = {
  agency: string;
  url: string;
  guidance: string;
  resource?: { title: string; url: string; description: string };
};

export const stateUtility: Record<string, StateUtility> = {
  AL: {
    agency: "Alabama Public Service Commission",
    url: "https://psc.alabama.gov/consumers/",
    guidance: "Check who issued your bill. The commission excludes electric cooperatives and municipal systems. For those accounts, ask the provider for its dispute process.",
  },
  AK: {
    agency: "Regulatory Commission of Alaska",
    url: "https://rca.alaska.gov/RCAWeb/ForConsumers/SubmitInformalComplaint.aspx",
    guidance: "For an informal complaint, identify your utility and the date you asked it to correct the bill. Keep its reply and the disputed statement together.",
  },
  AZ: {
    agency: "Arizona Corporation Commission",
    url: "https://www.azcc.gov/utilities/consumer-services",
    guidance: "For a disputed export credit, keep the utility statement and the date the utility approved your system. Use the contractor or sales route for a dispute with the solar company.",
  },
  AR: {
    agency: "Arkansas Public Service Commission",
    url: "https://apsc.arkansas.gov/filing-a-complaint/",
    guidance: "For a service or billing complaint, mark the specific charge or outage dates. Keep the installer’s savings estimate separate from the amount the utility billed.",
    resource: {
      title: "Arkansas solar sales advisory",
      url: "https://arkansasag.gov/news-release/attorney-general-griffin-informs-solar-companies-of-their-obligations-under-arkansas-law-warns-bad-actors/",
      description: "The Attorney General sent solar sellers and installers an advisory about their obligations under state law. Compare the sales materials you kept with the practices the advisory describes.",
    },
  },
  CA: {
    agency: "California Public Utilities Commission",
    url: "https://www.cpuc.ca.gov/utilitycomplaint/",
    guidance: "If a true-up looks wrong, compare the annual statement with each month’s credits. Identify your electric provider before using the CPUC process.",
  },
  CO: {
    agency: "Colorado Public Utilities Commission",
    url: "https://puc.colorado.gov/for-consumers",
    guidance: "If you paid for an unfinished installation, keep the payment receipts and inspection history. For a separate utility charge, use the commission’s consumer page.",
    resource: {
      title: "Sopris Solar indictment",
      url: "https://coag.gov/2025/home-solar-contracting-criminal-fraud-scheme/",
      description: "In December 2025, the Colorado Attorney General reported that a grand jury had indicted two people on allegations that they collected payments for solar projects they left unfinished.",
    },
  },
  CT: {
    agency: "Connecticut PURA",
    url: "https://portal.ct.gov/pura/consumer-services/file-a-complaint",
    guidance: "Use PURA’s regulated utilities dispute checklist. For missing credits, have the approval letter and first utility statement after approval ready.",
  },
  DE: {
    agency: "Delaware Division of the Public Advocate",
    url: "https://publicadvocate.delaware.gov/file-a-complaint/",
    guidance: "For a utility dispute, identify the provider on the bill and the amount you asked it to adjust. Keep any separate solar subscription invoice with the same dates.",
  },
  FL: {
    agency: "Florida Public Service Commission",
    url: "https://www.floridapsc.com/consumer-complaint-form",
    guidance: "Check whether the utility appears in the commission’s company list. Use the contractor route for installation damage or a dispute about removing panels.",
  },
  GA: {
    agency: "Georgia Public Service Commission",
    url: "https://psc.ga.gov/about-the-psc/consumer-corner/",
    guidance: "Compare the rate on your power bill with the rate used in the sales proposal. The commission’s Consumer Corner has separate links for inquiries and complaints.",
    resource: {
      title: "Georgia’s solar information portal",
      url: "https://psc.ga.gov/consumer-solar-information-portal/",
      description: "Use the commission’s solar information alongside the written offer. Check the electricity rate used to estimate your savings.",
    },
  },
  HI: {
    agency: "Hawaii Public Utilities Commission",
    url: "https://puc.hawaii.gov/all-puc-faq/how-do-i-make-an-informal-complaint-against-a-utility-or-regulated-entity/",
    guidance: "Contact your utility first. For a delayed connection, keep the application number, inspection date and any list of work still outstanding.",
  },
  ID: {
    agency: "Idaho Public Utilities Commission",
    url: "https://puc.idaho.gov/Form/ConsumerAssistance/",
    guidance: "The commission has a complaint and inquiry form. Include your utility’s answer and the dates of any meter replacement or billing change.",
  },
  IL: {
    agency: "Illinois Commerce Commission",
    url: "https://icc.illinois.gov/complaints/public-utility",
    guidance: "Separate a utility credit dispute from a complaint about the solar offer. Keep the utility statement and the Illinois Shines disclosure for the same project.",
  },
  IN: {
    agency: "Indiana Utility Regulatory Commission",
    url: "https://www.in.gov/iurc/customer-assistance/",
    guidance: "Check whether the Consumer Affairs Division covers your provider. Save the utility’s response and the bill before and after the disputed change.",
  },
  IA: {
    agency: "Iowa Utilities Commission",
    url: "https://iuc.iowa.gov/customer-assistance/how-do-i-file-utility-complaint",
    guidance: "For a disputed meter reading, give the billing period, the meter number and the reading you asked the utility to check.",
  },
  KS: {
    agency: "Kansas Corporation Commission",
    url: "https://www.kcc.ks.gov/consumer-information",
    guidance: "Use Consumer Information to find the complaint form. For a balance carried forward, include both the statement where the balance arose and the next bill.",
  },
  KY: {
    agency: "Kentucky Public Service Commission",
    url: "https://psc.ky.gov/home/complaints",
    guidance: "Ask the utility to review the disputed amount first. If the system never operated, keep separate records of the first loan debit and the utility approval date.",
    resource: {
      title: "Pink Energy letter to lenders (PDF)",
      url: "https://www.ag.ky.gov/Press%20Release%20Attachments/Attorney%20General%20Letter%20To%20Solar%20Lenders.pdf",
      description: "The attorneys general asked lenders to suspend payments for certain customers while complaints were investigated. The letter alone does not change a payment schedule.",
    },
  },
  LA: {
    agency: "Louisiana Public Service Commission",
    url: "https://www.lpsc.louisiana.gov/complaints",
    guidance: "Identify whether your electricity comes from a municipal utility. Check coverage before filing and ask your city for its process if it runs the utility.",
  },
  ME: {
    agency: "Maine Public Utilities Commission",
    url: "https://www.maine.gov/mpuc/consumer-assistance/file-complaint",
    guidance: "For community solar, compare the subscription invoice with the credits on your utility bill. Record the cancellation request date and the last credit you received.",
  },
  MD: {
    agency: "Maryland Office of People’s Counsel",
    url: "https://opc.maryland.gov/Get-Help/Filing-a-Complaint",
    guidance: "The Office of People’s Counsel explains how to take a utility dispute to the Public Service Commission. Keep a copy of the utility’s decision.",
  },
  MA: {
    agency: "DPU Distributed Generation: solar credit complaint",
    url: "https://www.mass.gov/forms/submit-a-renewable-energy-complaint-or-question-to-the-dpus-distributed-generation-group",
    guidance: "Missing a net metering or SMART utility bill credit? Ask the utility which account receives it, what billing period it covers and when the system received permission to operate. Save the response and bills. For unresolved credit billing issues, not program eligibility, use the DPU Distributed Generation form. For ordinary utility billing disputes, see the general DPU complaint source below.",
  },
  MI: {
    agency: "Michigan Public Service Commission",
    url: "https://www.michigan.gov/mpsc/consumer/complaints",
    guidance: "For delays after installation, ask the utility what remains open on the interconnection application. Save that response with the inspection report.",
  },
  MN: {
    agency: "Minnesota Public Utilities Commission",
    url: "https://mn.gov/puc/consumers/help/",
    guidance: "For a gas or electric bill, start with the Consumer Affairs Office. For a solar loan price dispute, compare the cash quote with the amount financed.",
  },
  MS: {
    agency: "Mississippi Public Service Commission",
    url: "https://www.psc.ms.gov/",
    guidance: "The commission lists both a utility complaint form and a solar buying guide. Check whether the disputed amount is on the power bill or a financing statement.",
    resource: {
      title: "Mississippi solar consumer guide (PDF)",
      url: "https://www.psc.ms.gov/sites/default/files/Solar%20Consumer%20Guide%20AGO%20October%202021.pdf",
      description: "Use the state guide to check the sales proposal and the responsibilities of the companies named in it.",
    },
  },
  MO: {
    agency: "Missouri Public Service Commission",
    url: "https://psc.mo.gov/general/submit_a_complaint",
    guidance: "Contact your utility before filing an informal complaint. Note the date, the response and the remaining amount you dispute.",
  },
  MT: {
    agency: "Montana Public Service Commission",
    url: "https://psc.mt.gov/Consumers/Request-Assistance",
    guidance: "For a disputed service charge, use the commission’s assistance page. For a sales complaint, the Department of Justice also provides a printable form.",
  },
  NE: {
    agency: "Nebraska Power Review Board",
    url: "https://powerreview.nebraska.gov/complaints",
    guidance: "The board accepts formal complaints only in limited circumstances. Check its criteria first and ask your local power district or utility about its own review process.",
  },
  NV: {
    agency: "Public Utilities Commission of Nevada",
    url: "https://puc.nv.gov/consumers/file-complaint/",
    guidance: "Start with the utility and keep a record of who responded. If a solar credit changed, identify the first bill that shows the new amount.",
  },
  NH: {
    agency: "New Hampshire Department of Energy",
    url: "https://www.energy.nh.gov/consumers/your-utility-service",
    guidance: "Use the department’s utility service information to identify the right contact. Note whether the disputed charge appears under supply or delivery.",
  },
  NJ: {
    agency: "New Jersey Board of Public Utilities",
    url: "https://www.nj.gov/bpu/assistance/complaints/inquiry.html",
    guidance: "Contact your utility first. For a connection delay, save the application date and the utility’s list of missing documents before contacting the board.",
  },
  NM: {
    agency: "New Mexico Public Regulation Commission",
    url: "https://complaints.nm-prc.org/utility-complaint.html",
    guidance: "Use the utility form for a service or billing issue. For a signature dispute, keep the agreement and the record showing how it was signed.",
  },
  NY: {
    agency: "New York Department of Public Service",
    url: "https://www3.dps.ny.gov/ocs/itxgate.nsf/wdps_complaint.xsp",
    guidance: "For a community solar billing issue, line up the subscription charges and utility credits by month. Keep your utility case number with the statements.",
  },
  NC: {
    agency: "North Carolina Utilities Commission",
    url: "https://www.ncuc.gov/consumer/pursuecomplaint.html",
    guidance: "If electricity costs continued after a system stopped working, separate the power bill from any loan collection notices. Use this route for the utility’s part.",
  },
  ND: {
    agency: "North Dakota Public Service Commission",
    url: "https://www.psc.nd.gov/jurisdictions/electric-gas",
    guidance: "The Electric and Gas page links to informal complaint instructions. Check the provider’s name and keep any written response to the disputed charge.",
  },
  OH: {
    agency: "Public Utilities Commission of Ohio",
    url: "https://puco.ohio.gov/help-center/file-a-complaint",
    guidance: "Choose the informal complaint option for your utility account. A public comment on a pending commission case serves a different purpose.",
  },
  OK: {
    agency: "Oklahoma Corporation Commission",
    url: "https://oklahoma.gov/occ/complaints/public-utility/public-utility-complaints-form.html",
    guidance: "For a regulated utility complaint, list the account, dates and service issue. Identify any separate installation company by the name on the contract.",
  },
  OR: {
    agency: "Oregon Public Utility Commission",
    url: "https://www.oregon.gov/puc/Pages/Consumer-Information-Center.aspx",
    guidance: "For a utility notice, keep the issue date, deadline and any written correction. The Consumer Information Center explains where to get help.",
  },
  PA: {
    agency: "Pennsylvania Public Utility Commission",
    url: "https://www.puc.pa.gov/complaints/",
    guidance: "Review the informal and formal complaint options before filing. Keep any existing case number and the utility’s written decision.",
  },
  RI: {
    agency: "Rhode Island Division of Public Utilities and Carriers",
    url: "https://ripuc.ri.gov/consumer-information/how-file-complaint",
    guidance: "Contact the utility first. For an unexpected bill after activation, compare the meter exchange date with the start of the billing period.",
  },
  SC: {
    agency: "South Carolina Office of Regulatory Staff",
    url: "https://ors.sc.gov/consumers/resolve-dispute/",
    guidance: "Use the dispute process for a utility bill. For a production guarantee, compare the contract’s measurement period with the installer’s calculation.",
    resource: {
      title: "South Carolina solar complaint directory",
      url: "https://consumer.sc.gov/node/766",
      description: "The state identifies different contacts for problems with the seller, installer, financing and utility service.",
    },
  },
  SD: {
    agency: "South Dakota Public Utilities Commission",
    url: "https://puc.sd.gov/consumer/consumerinfo.aspx",
    guidance: "Ask Consumer Affairs whether it covers your electric provider. Mark the usage and credit lines you want reviewed on the bill.",
  },
  TN: {
    agency: "Tennessee Valley Authority",
    url: "https://www.tva.com/information/complaint-resolution-process",
    guidance: "If your local power company is served by TVA, check TVA’s complaint resolution process for electric account issues. Report outages directly to the local power company.",
    resource: {
      title: "Tennessee’s Solar Titan USA case",
      url: "https://www.tn.gov/attorneygeneral/news/2023/2/8/pr23-06.html",
      description: "In February 2023 a federal judge issued a temporary restraining order in the state’s case involving Solar Titan USA. Titan Solar Power is a separate company.",
    },
  },
  TX: {
    agency: "Public Utility Commission of Texas",
    url: "https://www.puc.texas.gov/consumer-help/complaints/complaint/",
    guidance: "For a solar buyback dispute, identify the retail electric provider and the company that reads the meter. Save the plan terms and the bill showing the export credit.",
  },
  UT: {
    agency: "Utah Division of Public Utilities",
    url: "https://commerce.utah.gov/dpu/customer-service/faqs/utility-complaint-procedure/",
    guidance: "Check whether the division regulates the utility. For a connection delay, include the dates of your application and the last update from the provider.",
  },
  VT: {
    agency: "Vermont Department of Public Service",
    url: "https://publicservice.vermont.gov/complaint-reporting-and-information",
    guidance: "Consumer Affairs handles utility issues. The department has separate reporting instructions for alleged violations of a Certificate of Public Good.",
  },
  VA: {
    agency: "Virginia State Corporation Commission",
    url: "https://www.scc.virginia.gov/consumers/file-complaint-consumers/",
    guidance: "Select the regulated utility option for electric service. Keep any disputed charge from the installer or lender on a separate list.",
  },
  WA: {
    agency: "Washington Utilities and Transportation Commission",
    url: "https://www.utc.wa.gov/FileComplaint/public-complaint-form",
    guidance: "For disputed utility charges, include the customer service reference number and billing dates. The installer’s work order can help establish when the system began operating.",
  },
  WV: {
    agency: "Public Service Commission of West Virginia",
    url: "https://www.psc.state.wv.us/scripts/complaints/instructions.cfm",
    guidance: "For an electric service dispute, explain what you asked the utility to do and when. Include copies of bills showing the disputed adjustment.",
  },
  WI: {
    agency: "Public Service Commission of Wisconsin",
    url: "https://psc.wi.gov/Pages/ForConsumers/LogAComplaint.aspx",
    guidance: "For a disputed power bill, mark the dates and credit amounts. Keep the salesperson’s written estimate for a separate complaint about promised savings.",
    resource: {
      title: "Wisconsin solar buying tips (PDF)",
      url: "https://datcp.wi.gov/Documents/SolarPowerBuyingTips503.pdf",
      description: "The state recommends checking the company and its contractors. Record each business name on the proposal and work orders.",
    },
  },
  WY: {
    agency: "Wyoming Public Service Commission",
    url: "https://psc.wyo.gov/home/file-a-complaint",
    guidance: "Check the commission’s exclusions for municipal utilities serving customers inside city limits. Ask the city about its review process if the commission does not cover the account.",
  },
};
