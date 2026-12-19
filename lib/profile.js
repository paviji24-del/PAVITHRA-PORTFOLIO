// Portfolio content, taken from "TEACH PROFILE 2024".
// Private details in the source (home address, phone, date of birth,
// family names, blood group) are intentionally left out of the public site.

const profile = {
  name: 'R. Pavithra',
  credentials: 'M.Tech.',
  currentRole: 'Training and Placement Officer, JJ College',
  discipline: 'Chemical and petrochemical engineer',
  location: 'Tiruchirappalli, Tamil Nadu',
  email: 'paviji24@gmail.com',

  summary:
    'Chemical engineer and educator who connects engineering students with industry. ' +
    'Since 2024 I have been Training and Placement Officer at JJ College, responsible for corporate relationships ' +
    'and alumni relationships. Before that I spent three years as an Assistant Professor of Petrochemical Engineering, ' +
    'teaching core chemical engineering subjects, with research in extraction, biofuels and wastewater treatment.',

  // The career as a process line: each stage is a unit operation in the hero diagram.
  education: [
    {
      degree: 'M.Tech, Chemical Engineering',
      institute: 'Anna University, ACTech Campus, Chennai',
      score: '89.98%',
      year: '2020',
    },
    {
      degree: 'B.Tech, Petrochemical Technology',
      institute: 'Anna University, BIT Campus, Tiruchirappalli',
      score: '85.0%',
      year: '2018',
      honour: 'Gold medalist',
    },
    {
      degree: 'Higher Secondary (HSC)',
      institute: 'Green Park Girls Matric. Hr. Sec. School, Namakkal',
      score: '93.8%',
      year: '2014',
    },
    {
      degree: 'Secondary (SSLC)',
      institute: 'Velammal Main Matric. Hr. Sec. School, Chennai',
      score: '93.4%',
      year: '2012',
    },
  ],

  experience: [
    {
      title: 'Training and Placement Officer',
      department: 'Corporate Relationship and Alumni Relationship',
      institute: 'JJ College',
      period: '2024 to present',
      years: '2024–now',
      current: true,
      responsibilities: [
        'Corporate relationships: building and maintaining partnerships with recruiting companies for campus placements and industrial training.',
        'Alumni relationships: engaging graduates and connecting the alumni network with current students.',
        'Training and placement: preparing students for recruitment and coordinating placement activities.',
      ],
    },
    {
      title: 'Assistant Professor',
      department: 'Department of Petrochemical Engineering',
      institute: 'Mahendra Institute of Engineering and Technology, Mahendrapuri, Namakkal',
      period: 'Sep 2020 to Nov 2023',
      years: '2020–23',
    },
  ],

  research: ['Extraction', 'Biofuels', 'Wastewater treatment'],

  teaching: [
    'Heat transfer',
    'Fluid flow operations',
    'Mass transfer operations',
    'Transport phenomena',
    'Thermodynamics',
    'Wastewater management',
    'Safety and risk management in industries',
  ],

  projects: [
    {
      title: 'Production of ultra-low-sulphur superior kerosene by hydrodesulphurization',
      context: 'Undergraduate project with CPCL',
    },
    {
      title: 'Extraction of bioactive components from Euphorbia hirta',
      context: 'Postgraduate project',
    },
  ],

  training: [
    {
      where: 'Kothari Petrochemicals Ltd., Manali, Chennai',
      what: 'Polyisobutylene manufacturing plant',
      when: '26 Dec 2016 to 2 Jan 2017',
    },
    {
      where: 'Chennai Petroleum Corporation Ltd. (CPCL), Manali, Chennai',
      what: 'Refinery in-plant training',
      when: '19 to 23 Jun 2017',
    },
    {
      where: 'Tamil Nadu Newsprint and Papers Ltd. (TNPL), Kagithapuram, Karur',
      what: 'Paper mill in-plant training',
      when: '15 May to 28 Jun 2019',
    },
  ],

  journal: [
    {
      authors: 'R. Pavithra, R. Srimathy, K. Anbarasi',
      year: '2018',
      title: 'Studies on bio-fuel production from lignocellulose (biomass) and utilizing it as eco-friendly renewable energy',
      venue: 'Engineering Reports, 7–10',
      doi: '10.26524/er1812',
    },
  ],

  conferences: [
    {
      year: '2020',
      scope: 'International',
      title: 'Qualitative analysis and biochemical characterization of bioactive constituents in solvent extracts of Euphorbia hirta',
      venue: 'International Conference on Green Energy for Environmental Sustainability, NIT Calicut',
    },
    {
      year: '2017',
      scope: 'National',
      title: 'Synthesis of biofuel as non-fossil fuel from elephant grass and utilizing it as renewable transport energy',
      venue: 'Emerging Trends in Chemical and Petrochemical Technology, BIT Campus, Anna University, Tiruchirappalli',
    },
    {
      year: '2017',
      scope: 'International',
      title: 'Components from cashew apple and cashew shell as lube oil waste',
      venue: 'Technology Development on Agriculture, Energy and Environmental Engineering for Green World, Vivekananda College of Engineering for Women, Tiruchengode',
    },
    {
      year: '2017',
      scope: 'International',
      title: 'Biofuel production from lignocellulose and utilizing it as eco-friendly renewable energy',
      venue: 'Trends and Innovations in Chemical and Pharmaceutical Technologies, BIT Campus, Anna University, Tiruchirappalli',
    },
    {
      year: '2016',
      scope: 'National',
      title: 'Microwave-assisted extraction and optimization of phenolic compounds from pineapple waste',
      venue: 'Emerging Trends in Chemical and Petrochemical Technology, BIT Campus, Anna University, Tiruchirappalli',
    },
    {
      year: '2014',
      scope: 'International',
      title: 'Extraction of value-added components from fruit wastes',
      venue: 'International Conference on Energy and Environmental Engineering, BIT Campus, Anna University, Tiruchirappalli',
    },
  ],

  awards: [
    { title: 'Gold medal, B.Tech Petrochemical Technology', year: '2018' },
    { title: 'National Service Scheme member, University College of Engineering, Anna University', year: '2014–2018' },
    { title: 'Third place, basketball zonal and intercollege tournaments, Colloseum ’16, SASTRA University', year: '2016' },
  ],

  events: [
    { year: '2022', kind: 'Webinar', title: 'Combating climate change in oil and gas industry', host: 'Nandha Engineering College, Erode' },
    { year: '2017', kind: 'Workshop', title: 'PETRO FUSION ’17, industrial workshop', host: 'BIT Campus, Anna University, Tiruchirappalli' },
    { year: '2016', kind: 'Seminar', title: 'AROMA ’16: Advancements in Refining Operations and Management of Alternate Sources', host: 'BIT Campus, Anna University, Tiruchirappalli' },
    { year: '2016', kind: 'Workshop', title: 'ETUPI ’16: Emerging Trends in Unit Processes in Petrochemical Industries', host: 'BIT Campus, Anna University, Tiruchirappalli' },
    { year: '2014', kind: 'Organizer', title: 'Student organizer, International Conference on Energy and Environmental Engineering', host: 'BIT Campus, Anna University, Tiruchirappalli' },
  ],

  skills: [
    'Project presentation',
    'Teamwork',
    'Time management',
    'Leadership',
    'Clear communication',
    'Documentation',
    'MS Office',
    'Adaptability',
  ],

  languages: ['Tamil', 'English', 'Telugu'],
};

export default profile;
