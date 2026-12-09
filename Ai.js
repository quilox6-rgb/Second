const originalQuestions = [
  {
    q: "Which statement best describes grantsmanship?",
    opts: [
      "The process of borrowing money for business expansion.",
      "The skill of identifying, securing and managing grant funding.",
      "The process of preparing financial statements for investors.",
      "The practice of selling project ideas to commercial banks."
    ],
    ans: 1
  },
  {
    q: "What is the major difference between a grant and a conventional loan?",
    opts: [
      "A grant must always be repaid with interest.",
      "A loan is awarded without repayment conditions.",
      "A grant generally does not require repayment if its conditions are fulfilled.",
      "A loan can only be obtained by government institutions."
    ],
    ans: 2
  },
  {
    q: "Which of the following best describes a tender?",
    opts: [
      "A competitive procurement process for supplying goods or services.",
      "A financial award given to students for research.",
      "A donation provided to support community development.",
      "A business loan provided without collateral."
    ],
    ans: 0
  },
  {
    q: "A company provides funding to support digital skills training in its host community as part of its social responsibility. This is an example of:",
    opts: [
      "Commercial lending.",
      "Government procurement.",
      "Research fellowship.",
      "Corporate social responsibility sponsorship."
    ],
    ans: 3
  },
  {
    q: "Which of the following is most important when identifying a suitable grant opportunity?",
    opts: [
      "The popularity of the funding organisation.",
      "The eligibility requirements and alignment with the project.",
      "The number of previous applicants.",
      "The geographical distance between the applicant and funder."
    ],
    ans: 1
  },
  {
    q: "A researcher spends three months preparing a proposal but later discovers that the funding opportunity is restricted to public universities. Which important step was neglected?",
    opts: [
      "Budget preparation.",
      "Stakeholder consultation.",
      "Eligibility verification.",
      "Project monitoring."
    ],
    ans: 2
  },
  {
    q: "Which organisation is particularly associated with Nigeria's National Research Fund?",
    opts: [
      "TETFund.",
      "NAFDAC.",
      "SMEDAN.",
      "NIMC."
    ],
    ans: 0
  },
  {
    q: "Which of the following is generally associated with development finance and MSME support rather than conventional grant funding?",
    opts: [
      "Mastercard Foundation.",
      "United Nations Development Programme.",
      "Wellcome.",
      "Bank of Industry."
    ],
    ans: 3
  },
  {
    q: "A funder supports projects that promote youth employment, innovation and technology adoption. These priorities are examples of:",
    opts: [
      "Procurement requirements.",
      "Funder mission and priorities.",
      "Financial reporting procedures.",
      "Project implementation risks."
    ],
    ans: 1
  },
  {
    q: "Why should applicants read the full funding announcement instead of relying only on a summary?",
    opts: [
      "Summaries always contain incorrect financial information.",
      "The full announcement guarantees approval.",
      "The full announcement contains detailed rules and requirements.",
      "Summaries are only intended for government employees."
    ],
    ans: 2
  },
  {
    q: "Which of the following should be checked when examining a call for proposals?",
    opts: [
      "Eligible applicants, budget ceiling and submission deadline.",
      "The personal background of previous applicants.",
      "The funder's office furniture and location.",
      "The number of employees working in the funder's organisation."
    ],
    ans: 0
  },
  {
    q: "What does a budget ceiling represent in a grant announcement?",
    opts: [
      "The minimum number of beneficiaries required.",
      "The amount already spent by the applicant.",
      "The expected income from the project.",
      "The maximum funding amount permitted."
    ],
    ans: 3
  },
  {
    q: "A proposal is technically strong but exceeds the funder's maximum permitted budget. What is the most appropriate action?",
    opts: [
      "Submit it without changes.",
      "Adjust the project scope and budget to meet the funding limit.",
      "Remove the project objectives.",
      "Increase the requested amount to justify the project."
    ],
    ans: 1
  },
  {
    q: "What is the primary purpose of a Go/No-Go decision?",
    opts: [
      "To determine whether a project should be pursued before committing significant resources.",
      "To calculate the final amount of grant money received.",
      "To select beneficiaries after project completion.",
      "To determine the salaries of project staff."
    ],
    ans: 0
  },
  {
    q: "In a weighted scoring model, the weights assigned to evaluation criteria should:",
    opts: [
      "Be randomly distributed among the criteria.",
      "Be determined by the number of applicants.",
      "Reflect the relative importance of each criterion and normally total 100%.",
      "Always be equal regardless of the evaluation criteria."
    ],
    ans: 2
  },
  {
    q: "In the Go/No-Go assessment, eligibility is treated as:",
    opts: [
      "A minor consideration.",
      "A financial performance indicator.",
      "An optional evaluation criterion.",
      "A pass/fail requirement."
    ],
    ans: 3
  },
  {
    q: "A project scores 84 in a weighted assessment and passes the eligibility requirements. If the decision threshold is 70, what is the appropriate decision?",
    opts: [
      "Reject the opportunity.",
      "Proceed with the opportunity.",
      "Postpone the project indefinitely.",
      "Request a loan instead."
    ],
    ans: 1
  },
  {
    q: "What is the correct formula for calculating a weighted score when weights total 100 and ratings are between 1 and 5?",
    opts: [
      "Sum of weight multiplied by rating, divided by 5.",
      "Sum of ratings divided by total applicants.",
      "Total budget divided by total weight.",
      "Sum of weights multiplied by 5, divided by ratings."
    ],
    ans: 0
  },
  {
    q: "Why is backward planning recommended when preparing grant proposals?",
    opts: [
      "It eliminates the need for project objectives.",
      "It allows applicants to ignore submission requirements.",
      "It helps organise activities and milestones around the final deadline.",
      "It guarantees that the funder will approve the proposal."
    ],
    ans: 2
  },
  {
    q: "According to the lecture note, how long does a realistic full grant proposal generally require?",
    opts: [
      "1–2 weeks.",
      "3–4 weeks.",
      "5–6 weeks.",
      "8–12 weeks."
    ],
    ans: 3
  },
  {
    q: "Which of the following is a possible risk when submitting a grant proposal in Nigeria?",
    opts: [
      "Too many project objectives.",
      "Portal failure or unreliable internet connectivity.",
      "Excessive beneficiary participation.",
      "Availability of multiple quotations."
    ],
    ans: 1
  },
  {
    q: "Why should applicants retain written communication with a funder's programme officer?",
    opts: [
      "To establish a record of clarifications and guidance.",
      "To replace the formal application process.",
      "To avoid preparing the proposal.",
      "To guarantee favourable evaluation."
    ],
    ans: 0
  },
  {
    q: "Which of the following is an example of a mandatory grant application attachment?",
    opts: [
      "Personal social media account.",
      "A list of unrelated businesses.",
      "An eligibility or compliance document required by the funder.",
      "A private bank statement unrelated to the project."
    ],
    ans: 2
  },
  {
    q: "What does value for money primarily assess?",
    opts: [
      "Whether the applicant requested the largest possible grant.",
      "Whether project activities can be completed without monitoring.",
      "Whether the applicant has the highest number of employees.",
      "Whether the expected results justify the resources being spent."
    ],
    ans: 3
  },
  {
    q: "A funding opportunity requires a prototype, but the applicant only has an idea. What should the applicant consider first?",
    opts: [
      "Whether the project can meet the prototype requirement before the deadline.",
      "Whether the application can be submitted without reading the guidelines.",
      "Whether the budget can be increased.",
      "Whether the funder can be persuaded to ignore its requirements."
    ],
    ans: 0
  },
  {
    q: "Industry 4.0 is commonly described as:",
    opts: [
      "The introduction of manual production into factories.",
      "The replacement of electricity with steam engines.",
      "The fourth industrial revolution involving connected digital and physical production systems.",
      "The elimination of all human involvement in manufacturing."
    ],
    ans: 2
  },
  {
    q: "Which industrial revolution was primarily associated with mechanisation through steam power?",
    opts: [
      "First Industrial Revolution.",
      "Second Industrial Revolution.",
      "Third Industrial Revolution.",
      "Fourth Industrial Revolution."
    ],
    ans: 0
  },
  {
    q: "The second industrial revolution was strongly associated with:",
    opts: [
      "Artificial intelligence and robotics.",
      "Cloud computing and big data.",
      "Internet-connected manufacturing.",
      "Electricity and mass production."
    ],
    ans: 3
  },
  {
    q: "Which technology is most suitable for monitoring the temperature and vibration of a manufacturing machine?",
    opts: [
      "Digital twin.",
      "Industrial Internet of Things sensors.",
      "Augmented reality.",
      "Additive manufacturing."
    ],
    ans: 1
  },
  {
    q: "What is the primary function of a Programmable Logic Controller (PLC)?",
    opts: [
      "To provide financial assistance to manufacturers.",
      "To store employee attendance records.",
      "To control machines through programmed instructions.",
      "To manufacture products using 3D printing."
    ],
    ans: 2
  },
  {
    q: "A manufacturing company wants to monitor its production equipment remotely using connected sensors. Which technology is most directly relevant?",
    opts: [
      "Industrial Internet of Things.",
      "Traditional filing systems.",
      "Manual bookkeeping.",
      "Conventional advertising."
    ],
    ans: 0
  },
  {
    q: "Which of the following is primarily responsible for transmitting information between connected industrial devices and servers?",
    opts: [
      "Additive manufacturing.",
      "Digital twins.",
      "Robotics.",
      "Industrial connectivity technologies."
    ],
    ans: 3
  },
  {
    q: "What is the main advantage of cloud computing in industrial operations?",
    opts: [
      "It removes the need for all physical equipment.",
      "It enables data storage, access and processing through networked services.",
      "It automatically replaces every factory worker.",
      "It prevents all cybersecurity attacks."
    ],
    ans: 1
  },
  {
    q: "Which technology uses data patterns to forecast possible equipment failures?",
    opts: [
      "Additive manufacturing.",
      "Augmented reality.",
      "Artificial intelligence and machine learning.",
      "Manual production scheduling."
    ],
    ans: 2
  },
  {
    q: "A factory creates a virtual representation of its production process to test possible changes before implementing them physically. This is known as:",
    opts: [
      "Digital twin.",
      "Cybersecurity.",
      "Cloud storage.",
      "Mass production."
    ],
    ans: 0
  },
  {
    q: "Which of the following best describes additive manufacturing?",
    opts: [
      "Producing goods by removing material from a solid block only.",
      "Producing goods through manual assembly.",
      "Controlling factory equipment through PLCs.",
      "Building objects layer by layer, often through 3D printing."
    ],
    ans: 3
  },
  {
    q: "What is the purpose of collaborative robots (cobots) in manufacturing?",
    opts: [
      "To replace all financial management systems.",
      "To work alongside humans in performing repetitive or demanding tasks.",
      "To provide internet connectivity to factories.",
      "To monitor government grant applications."
    ],
    ans: 1
  },
  {
    q: "Which technology is most useful for providing digital instructions over a real physical environment during equipment maintenance?",
    opts: [
      "Cloud accounting.",
      "Additive manufacturing.",
      "Augmented reality.",
      "Digital procurement."
    ],
    ans: 2
  },
  {
    q: "A factory stores production data on a cloud platform but does not secure access to the system. Which major risk is being neglected?",
    opts: [
      "Cybersecurity.",
      "Additive manufacturing.",
      "Energy efficiency.",
      "Industrial design."
    ],
    ans: 0
  },
  {
    q: "What is the main purpose of predictive maintenance?",
    opts: [
      "To increase the frequency of equipment breakdowns.",
      "To eliminate the need for equipment inspection.",
      "To replace all production workers.",
      "To identify possible failures before they occur."
    ],
    ans: 3
  },
  {
    q: "A small food-processing company experiences frequent machine breakdowns. Which Industry 4.0 solution could help monitor machine condition?",
    opts: [
      "Traditional newspaper advertising.",
      "Vibration and temperature sensors.",
      "Manual payroll processing.",
      "Printed business cards."
    ],
    ans: 1
  },
  {
    q: "Which combination best represents smart manufacturing?",
    opts: [
      "Manual production, paper records and isolated machines.",
      "Traditional bookkeeping and physical advertising.",
      "Connected machines, sensors, automation and data analytics.",
      "Unconnected machines and manual inspection only."
    ],
    ans: 2
  },
  {
    q: "Why is local data storage useful in an area with unreliable internet connectivity?",
    opts: [
      "It allows essential operations and data logging to continue during network interruptions.",
      "It guarantees that electricity will always be available.",
      "It eliminates the need for data backups.",
      "It prevents all equipment failures."
    ],
    ans: 0
  },
  {
    q: "Which of the following is a possible application of machine learning in a small-scale manufacturing business?",
    opts: [
      "Replacing all company registration documents.",
      "Eliminating the need for electricity.",
      "Automatically approving grant applications.",
      "Forecasting product demand and predicting equipment maintenance needs."
    ],
    ans: 3
  },
  {
    q: "Which technology would be most appropriate for producing customised spare parts when conventional suppliers are unavailable?",
    opts: [
      "Augmented reality.",
      "Additive manufacturing.",
      "Cloud accounting.",
      "Digital marketing."
    ],
    ans: 1
  },
  {
    q: "What is the main purpose of a project concept note?",
    opts: [
      "To provide a complete record of all project expenses.",
      "To report the final results of an already completed project.",
      "To briefly communicate the proposed project, its relevance, implementation and expected cost.",
      "To replace all legal documents required by a funder."
    ],
    ans: 2
  },
  {
    q: "A good project problem statement should primarily identify:",
    opts: [
      "A specific problem, affected group and location.",
      "The applicant's personal achievements.",
      "The amount of funding already received.",
      "The number of organisations competing for funding."
    ],
    ans: 0
  },
  {
    q: "What is the primary purpose of a problem tree?",
    opts: [
      "To calculate the total project budget.",
      "To identify project team members.",
      "To determine the funder's financial capacity.",
      "To organise the core problem, its causes and its effects."
    ],
    ans: 3
  },
  {
    q: "An objectives tree is developed by:",
    opts: [
      "Removing all project risks.",
      "Reversing the problems into positive desired achievements.",
      "Converting the project budget into a financial statement.",
      "Replacing project objectives with activities."
    ],
    ans: 1
  },
  {
    q: "Which of the following best describes a project goal?",
    opts: [
      "A specific task to be completed within one week.",
      "A financial requirement imposed by a funder.",
      "The broader long-term change the project intends to contribute to.",
      "A list of equipment required for implementation."
    ],
    ans: 2
  },
  {
    q: "Which statement represents a SMART objective?",
    opts: [
      "To improve the productivity of Nigerian industries.",
      "To make manufacturing better in the future.",
      "To encourage more people to use technology.",
      "To increase daily production from 400 kg to 650 kg within 12 months."
    ],
    ans: 3
  },
  {
    q: "In SMART objectives, the letter M represents:",
    opts: [
      "Measurable.",
      "Manageable.",
      "Meaningful.",
      "Monetary."
    ],
    ans: 0
  },
  {
    q: "Which of the following is the best example of an achievable objective?",
    opts: [
      "To eliminate all industrial problems in Nigeria within one month.",
      "To train 30 machine operators within eight months using available trainers and facilities.",
      "To provide free equipment to every manufacturing company in Africa.",
      "To increase national industrial production by 100% within two weeks."
    ],
    ans: 1
  },
  {
    q: "In project planning, an output refers to:",
    opts: [
      "The long-term economic change caused by the project.",
      "The assumptions made by the project manager.",
      "A direct product or service delivered through project activities.",
      "The financial resources contributed by the funder."
    ],
    ans: 2
  },
  {
    q: "Which of the following is an example of an outcome?",
    opts: [
      "Thirty operators attend a training programme.",
      "Twenty sensors are purchased.",
      "A new production dashboard is installed.",
      "Operators use their new skills to improve production efficiency."
    ],
    ans: 3
  },
  {
    q: "The long-term improvement in the profitability of a manufacturing cooperative is best classified as:",
    opts: [
      "Impact.",
      "Activity.",
      "Input.",
      "Procurement."
    ],
    ans: 0
  },
  {
    q: "Which sequence correctly represents the logical progression of a project?",
    opts: [
      "Impact → Inputs → Activities → Outputs → Outcomes.",
      "Inputs → Activities → Outputs → Outcomes → Impact.",
      "Activities → Inputs → Impact → Outputs → Outcomes.",
      "Outputs → Activities → Inputs → Outcomes → Impact."
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of a project activity?",
    opts: [
      "Increased household income.",
      "Improved manufacturing productivity.",
      "Installing sensors and training machine operators.",
      "A reduction in production costs."
    ],
    ans: 2
  },
  {
    q: "What is the primary purpose of a project indicator?",
    opts: [
      "To measure progress or achievement against a defined target.",
      "To determine the personal income of the project manager.",
      "To replace the project implementation plan.",
      "To identify the location of the funding organisation."
    ],
    ans: 0
  },
  {
    q: "In a logical framework (logframe), means of verification refer to:",
    opts: [
      "The methods used to calculate the grant application fee.",
      "The financial contribution made by project partners.",
      "The reasons a project may be rejected.",
      "The sources or methods used to confirm whether indicators have been achieved."
    ],
    ans: 3
  },
  {
    q: "What does a baseline represent in project monitoring?",
    opts: [
      "The final achievement recorded after project completion.",
      "The starting measurement against which future progress is compared.",
      "The maximum amount a funder can contribute.",
      "The total number of people employed by the applicant."
    ],
    ans: 1
  },
  {
    q: "A project intends to reduce equipment downtime from 18% to below 8%. The 18% figure represents:",
    opts: [
      "The expected impact.",
      "The final project outcome.",
      "The baseline measurement.",
      "The project budget ceiling."
    ],
    ans: 2
  },
  {
    q: "Which of the following best describes an assumption in a logframe?",
    opts: [
      "An external condition expected to hold for the project logic to work.",
      "A confirmed financial contribution from the applicant.",
      "A completed project activity.",
      "A measurement already achieved."
    ],
    ans: 0
  },
  {
    q: "What is the main purpose of a theory of change?",
    opts: [
      "To determine the salaries of project staff.",
      "To calculate the depreciation of equipment.",
      "To identify the funder's preferred payment method.",
      "To explain how project inputs and activities are expected to produce desired results."
    ],
    ans: 3
  },
  {
    q: "Why should project partners and collaborators be identified during concept development?",
    opts: [
      "To increase the number of pages in the proposal.",
      "To demonstrate available skills, resources and shared responsibilities.",
      "To avoid preparing a project budget.",
      "To transfer all project responsibilities to external organisations."
    ],
    ans: 1
  },
  {
    q: "Which organisation could serve as a technical partner in a smart manufacturing project?",
    opts: [
      "A local engineering firm responsible for installation and maintenance.",
      "A random business without relevant technical expertise.",
      "An unrelated entertainment company.",
      "A customer who only purchases the finished product."
    ],
    ans: 0
  },
  {
    q: "In a cooperative-based project, which of the following best describes the role of a beneficiary?",
    opts: [
      "Approving the grant without reviewing the proposal.",
      "Setting national industrial policies.",
      "Hosting the pilot and contributing agreed resources such as labour or facilities.",
      "Conducting the funder's financial audit."
    ],
    ans: 2
  },
  {
    q: "Which of the following is most appropriate when selecting project implementation partners?",
    opts: [
      "Their popularity on social media.",
      "Their geographical distance from the project.",
      "Their ability to provide unrelated services.",
      "Their relevant expertise, capacity and commitment."
    ],
    ans: 3
  },
  {
    q: "What is the main purpose of a stakeholder map?",
    opts: [
      "To calculate the total cost of project equipment.",
      "To identify interested parties, their influence, contributions and benefits.",
      "To establish the funder's annual revenue.",
      "To replace the project work plan."
    ],
    ans: 1
  },
  {
    q: "Which stakeholder would be most directly relevant to product registration and regulatory standards in a food-processing project?",
    opts: [
      "NAFDAC.",
      "A social media influencer.",
      "A private transport operator.",
      "A general stationery supplier."
    ],
    ans: 0
  },
  {
    q: "A project depends on imported equipment whose price may increase due to exchange-rate changes. This is an example of:",
    opts: [
      "A guaranteed project output.",
      "A beneficiary contribution.",
      "A project assumption that requires no attention.",
      "A financial and procurement risk."
    ],
    ans: 3
  },
  {
    q: "Which of the following is the most appropriate response to the risk of poor internet connectivity?",
    opts: [
      "Stop all project activities.",
      "Remove the monitoring indicators.",
      "Introduce local data storage and alternative connectivity.",
      "Increase the number of imported machines."
    ],
    ans: 2
  },
  {
    q: "A project trains local technicians and establishes a maintenance fund before grant funding ends. These measures mainly support:",
    opts: [
      "Sustainability.",
      "Procurement competition.",
      "Eligibility assessment.",
      "Proposal formatting."
    ],
    ans: 0
  },
  {
    q: "Which Sustainable Development Goal is most directly associated with gender equality?",
    opts: [
      "SDG 7.",
      "SDG 5.",
      "SDG 9.",
      "SDG 12."
    ],
    ans: 1
  },
  {
    q: "A project introduces solar-powered machinery to reduce dependence on diesel generators. Which SDG is most directly supported?",
    opts: [
      "SDG 4 – Quality Education.",
      "SDG 5 – Gender Equality.",
      "SDG 7 – Affordable and Clean Energy.",
      "SDG 16 – Peace, Justice and Strong Institutions."
    ],
    ans: 2
  },
  {
    q: "What is the primary purpose of a proposal narrative?",
    opts: [
      "To present the project argument, demonstrate its relevance and explain how it will be implemented.",
      "To list only the names of project beneficiaries.",
      "To reproduce the funder's announcement word for word.",
      "To provide only the applicant's financial history."
    ],
    ans: 0
  },
  {
    q: "Which of the following would provide the strongest evidence of an identified industrial problem?",
    opts: [
      "A personal opinion without supporting information.",
      "A general statement that manufacturing is difficult.",
      "An unverified claim from an anonymous social media account.",
      "Verified production records, surveys and relevant official statistics."
    ],
    ans: 3
  },
  {
    q: "Why should a proposal demonstrate alignment with a funder's mission?",
    opts: [
      "To make the proposal longer.",
      "To show that the proposed project contributes to the funder's priorities.",
      "To avoid explaining the project problem.",
      "To eliminate the need for a realistic budget."
    ],
    ans: 1
  },
  {
    q: "Which of the following is most likely to weaken a proposal?",
    opts: [
      "Clearly defined project objectives.",
      "Credible evidence of the problem.",
      "Unsupported claims and unrealistic promises.",
      "A detailed implementation plan."
    ],
    ans: 2
  },
  {
    q: "What is the main purpose of an executive summary in a grant proposal?",
    opts: [
      "To provide a concise overview of the project and its major elements.",
      "To replace the complete proposal.",
      "To provide only the project's financial transactions.",
      "To introduce unrelated research findings."
    ],
    ans: 0
  },
  {
    q: "A proposal claims that a new machine will double production but provides no technical evidence. What is the main weakness?",
    opts: [
      "Excessive stakeholder participation.",
      "The absence of a procurement officer.",
      "The lack of a project title.",
      "Insufficient evidence supporting the proposed solution."
    ],
    ans: 3
  },
  {
    q: "Why is it important to explain the methodology in a grant proposal?",
    opts: [
      "To establish the applicant's personal interests.",
      "To show how the project will achieve its objectives.",
      "To avoid identifying the project beneficiaries.",
      "To eliminate the need for project indicators."
    ],
    ans: 1
  },
  {
    q: "Which of the following best demonstrates project feasibility?",
    opts: [
      "A proposal requesting unlimited funding.",
      "A project depending entirely on unconfirmed donations.",
      "A realistic work plan supported by qualified personnel and available resources.",
      "A proposal promising immediate national transformation."
    ],
    ans: 2
  },
  {
    q: "What is the primary purpose of a work plan?",
    opts: [
      "To show activities, responsibilities and their expected timelines.",
      "To determine the personal income of beneficiaries.",
      "To replace the project objectives.",
      "To calculate the funder's annual profit."
    ],
    ans: 0
  },
  {
    q: "A proposal contains excellent objectives but no explanation of how the objectives will be achieved. Which component is most clearly missing?",
    opts: [
      "Project title.",
      "Applicant's address.",
      "Funding announcement.",
      "Implementation methodology."
    ],
    ans: 3
  },
  {
    q: "Why should an applicant use credible data when describing a problem?",
    opts: [
      "To guarantee the highest possible grant amount.",
      "To establish the existence, scale and relevance of the problem.",
      "To avoid providing project objectives.",
      "To reduce the number of stakeholders."
    ],
    ans: 1
  },
  {
    q: "Which of the following is the best approach to writing a persuasive grant proposal?",
    opts: [
      "Focus entirely on the applicant's achievements.",
      "Use complex language to impress reviewers.",
      "Connect the problem, proposed solution, evidence, budget and expected results logically.",
      "Avoid discussing possible project challenges."
    ],
    ans: 2
  },
  {
    q: "What is the likely consequence of submitting a proposal that does not follow the required format?",
    opts: [
      "It may be rejected or disqualified during compliance screening.",
      "It automatically receives additional funding.",
      "It is guaranteed a second evaluation.",
      "It receives priority over compliant proposals."
    ],
    ans: 0
  },
  {
    q: "Why should a project proposal identify its beneficiaries clearly?",
    opts: [
      "To determine the applicant's personal expenses.",
      "To avoid preparing a monitoring plan.",
      "To replace the need for measurable objectives.",
      "To demonstrate who will benefit and how the project addresses their needs."
    ],
    ans: 3
  },
  {
    q: "What is the main purpose of a risk mitigation plan?",
    opts: [
      "To remove all uncertainties from the project.",
      "To identify potential problems and establish measures to reduce their effects.",
      "To increase the requested grant amount automatically.",
      "To transfer all project risks to beneficiaries."
    ],
    ans: 1
  },
  {
    q: "What is the primary purpose of a project budget?",
    opts: [
      "To demonstrate the applicant's personal wealth.",
      "To determine the funder's annual revenue.",
      "To estimate and organise the financial resources required to implement the project.",
      "To replace the project implementation plan."
    ],
    ans: 2
  },
  {
    q: "Which of the following is an example of a direct project cost?",
    opts: [
      "Sensors purchased specifically for the project.",
      "General corporate expenses unrelated to the project.",
      "Personal shopping expenses of the project manager.",
      "Unrelated business advertising costs."
    ],
    ans: 0
  },
  {
    q: "Which cost is most likely to be classified as an indirect cost?",
    opts: [
      "A machine purchased exclusively for the project.",
      "Training materials for project beneficiaries.",
      "Installation charges for project equipment.",
      "General administrative expenses shared across several organisational activities."
    ],
    ans: 3
  },
  {
    q: "What is the purpose of obtaining multiple quotations during procurement?",
    opts: [
      "To increase the project's administrative workload.",
      "To compare prices and support transparent purchasing decisions.",
      "To guarantee that the cheapest supplier is always selected.",
      "To avoid documenting procurement decisions."
    ],
    ans: 1
  },
  {
    q: "A project includes an estimated amount for unexpected price increases and unforeseen expenses. This is known as:",
    opts: [
      "Beneficiary income.",
      "Project revenue.",
      "Contingency.",
      "Depreciation."
    ],
    ans: 2
  },
  {
    q: "In the lecture's SmartGari 4.0 example, what contingency percentage is used as a mitigation measure for certain financial and procurement risks?",
    opts: [
      "7.5%.",
      "2%.",
      "15%.",
      "20%."
    ],
    ans: 0
  },
  {
    q: "Which of the following is the most appropriate basis for estimating equipment costs?",
    opts: [
      "The personal preference of the project manager.",
      "Prices from unrelated businesses.",
      "The amount remaining in the organisation's bank account.",
      "Current supplier quotations and relevant market prices."
    ],
    ans: 3
  },
  {
    q: "What is the main purpose of a budget justification?",
    opts: [
      "To introduce the applicant's personal background.",
      "To explain why each major budget item is necessary and reasonable.",
      "To replace the financial summary.",
      "To show that every expense must be equal."
    ],
    ans: 1
  },
  {
    q: "A project requests funds for expensive equipment that is not connected to any project activity. What is the main budget problem?",
    opts: [
      "The equipment is too modern.",
      "The proposal contains too many beneficiaries.",
      "The expenditure is not adequately linked to project requirements.",
      "The project has insufficient stakeholder participation."
    ],
    ans: 2
  },
  {
    q: "What does in-kind contribution mean?",
    opts: [
      "Non-cash resources contributed towards the project.",
      "Money borrowed from a commercial bank.",
      "Interest paid on a grant.",
      "Funds received after project completion."
    ],
    ans: 0
  },
  {
    q: "In the SmartGari 4.0 example, the cooperative and university contribute resources without requesting direct cash reimbursement. These contributions are best classified as:",
    opts: [
      "Loan repayments.",
      "Contingency expenses.",
      "Indirect grant income.",
      "In-kind contributions."
    ],
    ans: 3
  },
  {
    q: "Why should personnel costs be included in a project budget?",
    opts: [
      "Because every grant requires the same number of employees.",
      "Because project implementation may require staff time and specialised expertise.",
      "Because personnel expenses must always be the largest budget item.",
      "Because personnel costs replace equipment expenses."
    ],
    ans: 1
  },
  {
    q: "What is the main purpose of financial accountability in grant management?",
    opts: [
      "To ensure that all funding is spent immediately.",
      "To prevent beneficiaries from participating in project activities.",
      "To demonstrate that funds are used appropriately and according to approved conditions.",
      "To allow project managers to change expenses without documentation."
    ],
    ans: 2
  },
  {
    q: "A project receives funding for equipment but uses part of the money for unrelated personal expenses. Which principle has been violated?",
    opts: [
      "Financial accountability and proper grant utilisation.",
      "Industrial automation.",
      "Project sustainability.",
      "Stakeholder mapping."
    ],
    ans: 0
  },
  {
    q: "What is the most appropriate action when a major budget item becomes significantly more expensive after grant approval?",
    opts: [
      "Spend the additional money without informing anyone.",
      "Remove the project's monitoring activities.",
      "Ignore the approved budget.",
      "Review the implications and seek the funder's approval where required before making changes."
    ],
    ans: 3
  },
  {
    q: "What is the primary purpose of maintaining a good relationship with a grant funder?",
    opts: [
      "To avoid submitting progress reports.",
      "To support communication, accountability and long-term funding relationships.",
      "To obtain automatic approval for future proposals.",
      "To transfer project responsibilities to the funder."
    ],
    ans: 1
  },
  {
    q: "What does due diligence mean in grant management?",
    opts: [
      "Spending the grant before the deadline.",
      "Preparing promotional materials for beneficiaries.",
      "Conducting appropriate checks to verify credibility, risks and compliance.",
      "Increasing the number of project activities."
    ],
    ans: 2
  },
  {
    q: "Which of the following is most likely to be a compliance requirement for a grant applicant?",
    opts: [
      "Valid registration and required tax documentation.",
      "Ownership of an expensive personal vehicle.",
      "A large number of social media followers.",
      "Membership of an unrelated professional association."
    ],
    ans: 0
  },
  {
    q: "What is the main purpose of project monitoring?",
    opts: [
      "To determine whether the project manager deserves promotion.",
      "To establish the funder's annual budget.",
      "To replace the final evaluation.",
      "To regularly track project activities, progress and performance."
    ],
    ans: 3
  },
  {
    q: "Evaluation differs from routine monitoring because evaluation generally:",
    opts: [
      "Focuses only on recording daily attendance.",
      "Assesses the relevance, effectiveness and results of a project.",
      "Takes place only before funding is approved.",
      "Concentrates exclusively on purchasing equipment."
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of a monitoring indicator?",
    opts: [
      "The personal opinion of the project supervisor.",
      "The number of funding organisations in Nigeria.",
      "Percentage of scheduled machine operating hours achieved.",
      "The number of pages in the project proposal."
    ],
    ans: 2
  },
  {
    q: "A project reports that 30 operators have been trained, but there is no evidence of their attendance. What is the main problem?",
    opts: [
      "The achievement lacks adequate verification.",
      "The project has too many objectives.",
      "The project has exceeded its funding duration.",
      "The project has an unsuitable title."
    ],
    ans: 0
  },
  {
    q: "What is the purpose of a progress report?",
    opts: [
      "To request funding for an unrelated business.",
      "To replace the original grant agreement.",
      "To introduce new beneficiaries without approval.",
      "To communicate implementation progress, challenges and achievements."
    ],
    ans: 3
  },
  {
    q: "A project is behind schedule because imported equipment has not arrived. What should the project manager do?",
    opts: [
      "Conceal the delay from the funder.",
      "Document the challenge, communicate appropriately and propose corrective measures.",
      "Stop monitoring the project.",
      "Report that the project has been completed."
    ],
    ans: 1
  },
  {
    q: "What is the primary purpose of an audit in grant management?",
    opts: [
      "To advertise the project to potential beneficiaries.",
      "To assess the popularity of the project.",
      "To examine financial records and compliance with relevant requirements.",
      "To select new project partners."
    ],
    ans: 2
  },
  {
    q: "Which of the following best describes an effective monitoring and evaluation system?",
    opts: [
      "It uses defined indicators, reliable data collection and regular assessment.",
      "It depends entirely on verbal reports.",
      "It records only the amount of money received.",
      "It is introduced only after the grant has ended."
    ],
    ans: 0
  },
  {
    q: "Why should grant recipients communicate project challenges honestly?",
    opts: [
      "To avoid implementing the approved project.",
      "To increase the original grant amount automatically.",
      "To transfer all risks to beneficiaries.",
      "To maintain transparency and allow timely corrective action."
    ],
    ans: 3
  },
  {
    q: "Which of the following is an example of a sustainability measure after grant funding ends?",
    opts: [
      "Closing the project immediately after the final payment.",
      "Establishing a maintenance fund and training local technicians.",
      "Removing all equipment from the beneficiary organisation.",
      "Stopping all project activities without a transition plan."
    ],
    ans: 1
  },
  {
    q: "What is the likely consequence of consistently failing to submit required grant reports?",
    opts: [
      "Automatic extension of the funding period.",
      "Guaranteed approval for another grant.",
      "Possible suspension of funding or difficulty obtaining future grants.",
      "Automatic conversion of the grant into a loan."
    ],
    ans: 2
  },
  {
    q: "What is the purpose of an end-line survey?",
    opts: [
      "To measure the project's final results and compare them with baseline information.",
      "To identify the original funder.",
      "To determine the number of proposals rejected.",
      "To establish the project's initial objectives."
    ],
    ans: 0
  },
  {
    q: "What is the primary purpose of peer review in grant writing?",
    opts: [
      "To increase the amount of funding requested.",
      "To allow applicants to avoid external evaluation.",
      "To replace the funder's selection committee.",
      "To obtain independent feedback that improves proposal quality."
    ],
    ans: 3
  },
  {
    q: "Which of the following is the most useful feedback on a project proposal?",
    opts: [
      "The proposal looks attractive.",
      "The project objectives are not measurable, and the budget lacks supporting quotations.",
      "The applicant should use more complicated words.",
      "The proposal should contain more pages regardless of requirements."
    ],
    ans: 1
  },
  {
    q: "What is the main advantage of reviewing a proposal before submission?",
    opts: [
      "It guarantees funding approval.",
      "It removes all implementation risks.",
      "It helps identify errors, inconsistencies and missing requirements.",
      "It eliminates the need for supporting documents."
    ],
    ans: 2
  },
  {
    q: "A reviewer notices that the project objectives promise to train 100 people, but the budget only provides for 20 participants. This is an example of:",
    opts: [
      "Inconsistency between project objectives and budget.",
      "Successful stakeholder engagement.",
      "Effective financial sustainability.",
      "Proper project monitoring."
    ],
    ans: 0
  },
  {
    q: "What should an applicant do before final submission?",
    opts: [
      "Change the project objectives without reviewing the consequences.",
      "Remove all supporting documents.",
      "Submit multiple versions without checking them.",
      "Verify the application requirements, attachments, format and deadline."
    ],
    ans: 3
  },
  {
    q: "Why is it advisable to submit a proposal before the actual deadline?",
    opts: [
      "To increase the number of evaluation criteria.",
      "To reduce the risk of last-minute technical or administrative problems.",
      "To avoid receiving an acknowledgement.",
      "To prevent the funder from reviewing the proposal."
    ],
    ans: 1
  },
  {
    q: "A grant application portal closes at 12 noon, but the applicant starts uploading documents at 11:58 a.m. What was the main planning mistake?",
    opts: [
      "Failure to identify the project beneficiaries.",
      "Failure to prepare a theory of change.",
      "Failure to allow sufficient time for submission.",
      "Failure to identify technical partners."
    ],
    ans: 2
  },
  {
    q: "Which of the following is the most appropriate response to constructive peer-review criticism?",
    opts: [
      "Examine the comments and revise the proposal where justified.",
      "Reject all feedback immediately.",
      "Remove the sections criticised without replacement.",
      "Submit the proposal without further review."
    ],
    ans: 0
  },
  {
    q: "Why should a proposal undergo a final compliance check?",
    opts: [
      "To determine whether the applicant has enough social media followers.",
      "To increase the number of project activities.",
      "To guarantee that the funder will approve the proposal.",
      "To ensure that all administrative and technical submission conditions are satisfied."
    ],
    ans: 3
  },
  {
    q: "What is the main purpose of a letter of support from a project partner?",
    opts: [
      "To replace the project budget.",
      "To demonstrate the partner's commitment and support for the proposed project.",
      "To guarantee that the grant will be awarded.",
      "To remove the applicant's responsibility for implementation."
    ],
    ans: 1
  },
  {
    q: "In the SmartGari 4.0 concept note, what is the central purpose of the proposed project?",
    opts: [
      "To establish a new commercial bank in Kwara State.",
      "To provide financial loans to all cassava farmers.",
      "To introduce a solar-powered smart processing line for a women-led cassava cooperative.",
      "To construct a university research library."
    ],
    ans: 2
  },
  {
    q: "What is the planned duration of the SmartGari 4.0 project?",
    opts: [
      "12 months.",
      "6 months.",
      "18 months.",
      "24 months."
    ],
    ans: 0
  },
  {
    q: "How many cooperative members are identified in the SmartGari 4.0 concept note?",
    opts: [
      "30.",
      "45.",
      "90.",
      "60."
    ],
    ans: 3
  },
  {
    q: "What is the planned increase in daily gari production?",
    opts: [
      "From 300 kg to 500 kg.",
      "From 400 kg to 650 kg.",
      "From 500 kg to 750 kg.",
      "From 400 kg to 800 kg."
    ],
    ans: 1
  },
  {
    q: "What is the targeted reduction in machine downtime?",
    opts: [
      "From 18% to 15%.",
      "From 12% to 6%.",
      "From 18% to below 8%.",
      "From 20% to below 18%."
    ],
    ans: 2
  },
  {
    q: "How many operators are expected to receive training under the SmartGari 4.0 project?",
    opts: [
      "30 operators.",
      "20 operators.",
      "40 operators.",
      "60 operators."
    ],
    ans: 0
  },
  {
    q: "What percentage of trained operators should be women, according to the project's objective?",
    opts: [
      "At least 30%.",
      "At least 40%.",
      "At least 50%.",
      "At least 60%."
    ],
    ans: 3
  },
  {
    q: "What is the planned capacity of the solar photovoltaic system in the SmartGari 4.0 concept?",
    opts: [
      "5 kWp.",
      "10 kWp.",
      "15 kWp.",
      "20 kWp."
    ],
    ans: 1
  },
  {
    q: "What battery storage capacity is proposed for the SmartGari 4.0 project?",
    opts: [
      "5 kWh.",
      "10 kWh.",
      "20 kWh.",
      "30 kWh."
    ],
    ans: 2
  },
  {
    q: "How many sensors are planned for the SmartGari 4.0 processing line?",
    opts: [
      "24.",
      "12.",
      "18.",
      "30."
    ],
    ans: 0
  },
  {
    q: "What is the proposed total grant request for the SmartGari 4.0 project?",
    opts: [
      "₦24,220,000.",
      "₦46,760,220.",
      "₦50,000,000.",
      "₦40,760,220."
    ],
    ans: 1
  },
  {
    q: "How much is the cooperative's proposed in-kind contribution?",
    opts: [
      "₦2,000,000.",
      "₦8,000,000.",
      "₦6,000,000.",
      "₦10,000,000."
    ],
    ans: 2
  },
  {
    q: "What is the proposed maintenance contribution from sales to support the sustainability of the SmartGari 4.0 system?",
    opts: [
      "1%.",
      "2%.",
      "5%.",
      "3%."
    ],
    ans: 3
  },
  {
    q: "Which of the following is an expected result of the SmartGari 4.0 project?",
    opts: [
      "Reduction in product loss from 12% to 6%.",
      "Elimination of all cassava processing businesses.",
      "Reduction in the number of trained operators to 10.",
      "Replacement of all cooperative members with automated systems."
    ],
    ans: 0
  },
  {
    q: "What does OEE stand for in manufacturing performance measurement?",
    opts: [
      "Overall Energy Estimate.",
      "Operational Equipment Evaluation.",
      "Overall Equipment Effectiveness.",
      "Organisational Efficiency Examination."
    ],
    ans: 2
  },
  {
    q: "In the SmartGari 4.0 project, which activity is scheduled during months 1–2?",
    opts: [
      "Final audit and dissemination.",
      "Baseline survey.",
      "Final project evaluation.",
      "Completion of equipment installation."
    ],
    ans: 1
  },
  {
    q: "What is the main purpose of installing a production dashboard in the SmartGari 4.0 project?",
    opts: [
      "To replace the cooperative's management committee.",
      "To calculate the salaries of all beneficiaries.",
      "To provide internet services to surrounding communities.",
      "To monitor production, downtime and energy consumption."
    ],
    ans: 3
  },
  {
    q: "Which of the following best explains why the SmartGari 4.0 project includes a local technician training programme?",
    opts: [
      "To build local capacity for equipment maintenance and continued operation.",
      "To increase the number of grant applications.",
      "To eliminate the need for project monitoring.",
      "To transfer the ownership of the cooperative."
    ],
    ans: 0
  },
  {
    q: "If the SmartGari 4.0 project installs all the equipment but fails to train the operators, which project element is most directly affected?",
    opts: [
      "The grant application deadline.",
      "The funder's organisational structure.",
      "The project's expected capacity-building output and sustainability.",
      "The number of project partners."
    ],
    ans: 2
  },
  {
    q: "A reviewer argues that SmartGari 4.0 may not be sustainable because the cooperative depends entirely on grant funding for future maintenance. Which proposed measure best addresses this concern?",
    opts: [
      "Request another grant immediately after project completion.",
      "Establish a maintenance fund, train local technicians and arrange spare-parts supply.",
      "Reduce the number of project beneficiaries.",
      "Remove the monitoring system after installation."
    ],
    ans: 1
  }
];
