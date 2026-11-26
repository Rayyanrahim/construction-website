// Three main service groups, each with a short list of services under it.
const groups = [
  {
    slug: 'heating', title: 'Heating', label: 'Furnace repair & installation', image: '/images/heating.jpg',
    imageAlt: 'Technician working on the controls of a wall-mounted heating unit', imagePosition: 'center 40%',
    short: 'Furnace repair and new furnace installation for homes and businesses.',
    heroTitle: 'Furnace repair and installation.',
    intro: 'We find the fault in your furnace, explain what it will take to fix, and agree on the price with you before any work starts.',
    servicesTitle: 'Furnace repair and furnace installation.',
    signsTitle: 'Signs your furnace needs attention.',
    signs: ['Cold or lukewarm air from the vents', 'The furnace starts and stops every few minutes', 'Banging, rattling, or squealing when it runs', 'Some rooms stay cold while others are warm', 'Heating bills rising without a change in use', 'The pilot or igniter keeps failing'],
    note: { title: 'Smell gas or think there is carbon monoxide?', text: 'Leave the building first. Then call 911 or your gas utility from outside. Contact us for the repair once the property has been made safe.' },
    replaceTitle: 'Repair the furnace, or replace it?',
    replace: [
      { title: 'Age of the furnace', text: 'An older furnace near the end of its expected life is often a weaker candidate for a large repair.' },
      { title: 'How often it breaks down', text: 'One repair is normal. Several in a couple of seasons usually points to wider wear.' },
      { title: 'Size of the repair', text: 'We give you the repair price and a replacement price side by side, so you can compare them.' },
      { title: 'Comfort that never improves', text: 'Cold rooms and short cycling after repeated repairs can mean the furnace is the wrong size for the home.' },
    ],
    faqs: [
      { q: 'My furnace is running but the house is still cold. What should I check?', a: 'Make sure the thermostat is set to heat and the filter is not clogged. If the air is still cool, switch the system off and call us so we can find the cause.' },
      { q: 'How often should a furnace be serviced?', a: 'Once a year, before the heating season, is the usual guidance. Follow the manufacturer’s schedule if it asks for more.' },
      { q: 'Will I know the price before the work starts?', a: 'Yes. We inspect the furnace, explain what we found, and give you the price. Work starts only after you agree.' },
      { q: 'Do you repair furnaces at night?', a: 'No. Our technicians work during office hours. Calls and messages received after hours are answered the next working day.' },
    ],
    services: [
      {
        slug: 'furnace-repair', title: 'Furnace Repair', label: 'No heat, noise, or short cycling', image: '/images/furnace-repair.jpg',
        imageAlt: 'Gloved hands adjusting the controls and pump of a heating unit', imagePosition: 'center 50%',
        short: 'Diagnosis and repair when the furnace blows cold air, makes noise, or will not start.',
        intro: 'We test the furnace, show you what has failed, and give you the repair price before we begin.',
        includes: ['Full check of ignition, burners, and safety controls', 'Thermostat and electrical troubleshooting', 'Blower, airflow, and filter inspection', 'A repair price you approve before work starts'],
        signs: ['No heat, or air that is only lukewarm', 'The furnace switches on and off repeatedly', 'New banging, rattling, or squealing sounds', 'The furnace will not start at all'],
        faqs: [
          { q: 'Can most furnace problems be repaired?', a: 'Many can. After the inspection we explain the repair and tell you plainly if replacement is worth considering instead.' },
          { q: 'Should I keep running a furnace that is making a new noise?', a: 'It is safer to switch it off and have it checked. A small fault can damage other parts if the furnace keeps running.' },
        ],
      },
      {
        slug: 'furnace-installation', title: 'Furnace Installation', label: 'Replacement and new installs', image: '/images/furnace-installation.jpg',
        imageAlt: 'Technician fitting the control panel of a new heating unit', imagePosition: 'center 40%',
        short: 'Replacement and new furnace installation, sized for your home and quoted up front.',
        intro: 'We size the new furnace from the house itself: its layout, insulation, and ductwork. Then we talk through your priorities and give you a written quote.',
        includes: ['Review of your home and current furnace', 'Sizing and equipment recommendations', 'Removal of the old furnace', 'Startup, testing, and a walkthrough of the controls'],
        signs: ['Frequent breakdowns in recent winters', 'A large repair on an older furnace', 'Rooms that never get warm enough', 'A renovation or addition that changes the heating load'],
        faqs: [
          { q: 'Is a bigger furnace better?', a: 'No. An oversized furnace heats unevenly and cycles too often. The right size depends on the home’s layout, insulation, and ductwork.' },
          { q: 'How long does an installation take?', a: 'It depends on the equipment and the home. We give you an expected schedule with the quote, before you decide.' },
        ],
      },
    ],
  },
  {
    slug: 'cooling', title: 'Cooling', label: 'AC repair & installation', image: '/images/hvac-repair.jpg',
    imageAlt: 'Technician repairing the exposed components of an outdoor AC unit', imagePosition: 'center 48%',
    short: 'Air conditioner repair and new AC installation for homes and businesses.',
    heroTitle: 'AC repair and installation.',
    intro: 'When the AC runs but the house stays warm, we find the cause, explain your options, and confirm the price before the work begins.',
    servicesTitle: 'AC repair and AC installation.',
    signsTitle: 'Signs your AC needs attention.',
    signs: ['Warm air coming from the vents', 'Weak airflow in one or more rooms', 'Water pooling around the indoor unit', 'The system turns on and off in short bursts', 'Grinding, buzzing, or clicking sounds', 'The house feels humid even with the AC on'],
    note: { title: 'While you wait for a visit', text: 'If the AC is leaking water or has ice on the lines, switch it off at the thermostat. Running it in that state can damage the compressor.' },
    replaceTitle: 'Repair the AC, or replace it?',
    replace: [
      { title: 'Age of the system', text: 'A large repair on an air conditioner near the end of its life is often harder to justify.' },
      { title: 'Repeat repairs', text: 'If the same system has needed several repairs, the money may be better spent on a new one.' },
      { title: 'Size of the repair', text: 'We price the repair and a replacement together, so the comparison is in front of you.' },
      { title: 'Rooms that stay warm', text: 'Uneven cooling that survives several repairs can mean the system does not suit the home.' },
    ],
    faqs: [
      { q: 'My AC is running but not cooling. What should I do?', a: 'Check that the thermostat is set to cool and that the filter is clean. If the air is still warm, switch the system off and call us.' },
      { q: 'How often should an air conditioner be serviced?', a: 'Once a year, ahead of summer, is the usual guidance. Follow the manufacturer’s schedule if it differs.' },
      { q: 'Will I know the price before the work starts?', a: 'Yes. We inspect the system, explain the fault, and give you the price. Work starts only after you agree.' },
      { q: 'Do you repair air conditioners at night?', a: 'No. Our technicians work during office hours. Calls and messages received after hours are answered the next working day.' },
    ],
    services: [
      {
        slug: 'ac-repair', title: 'AC Repair', label: 'Warm air, leaks, or no start', image: '/images/hvac-repair.jpg',
        imageAlt: 'Technician repairing the exposed components of an outdoor AC unit', imagePosition: 'center 48%',
        short: 'Diagnosis and repair when the AC blows warm air, leaks, or will not start.',
        intro: 'We test the air conditioner, explain what needs fixing, and agree on the repair with you before we begin.',
        includes: ['Cooling performance and airflow checks', 'Electrical and thermostat troubleshooting', 'Drain line and leak inspection', 'A repair price you approve before work starts'],
        signs: ['Warm air from the vents', 'Unusual noises or repeated cycling', 'Water around the indoor unit', 'A system that will not start'],
        faqs: [
          { q: 'Can every AC problem be repaired?', a: 'Many can. After checking the system we explain the repair and tell you plainly if replacement is worth considering.' },
          { q: 'Is it safe to keep running an AC that is leaking water?', a: 'Switch it off. A blocked drain or frozen coil can damage the system and the area around it if it keeps running.' },
        ],
      },
      {
        slug: 'ac-installation', title: 'AC Installation', label: 'Replacement and new installs', image: '/images/ac-installation.jpg',
        imageAlt: 'Outdoor air conditioning condenser installed on wall brackets', imagePosition: 'center 60%',
        short: 'Replacement and new AC installation, sized for your home and quoted up front.',
        intro: 'We measure the home, recommend a system size, and give you a written quote before you decide.',
        includes: ['Review of your home and current equipment', 'Sizing and equipment recommendations', 'Removal of the old system', 'Startup, testing, and a walkthrough of the controls'],
        signs: ['Frequent breakdowns', 'A large repair on an older system', 'A renovation or new living space', 'Uneven cooling through the home'],
        faqs: [
          { q: 'Is a bigger AC always better?', a: 'No. An oversized unit cools unevenly and leaves the air humid. The right size depends on the home’s layout and insulation.' },
          { q: 'How long does an installation take?', a: 'It depends on the equipment and the home. We give you an expected schedule with the quote, before you decide.' },
        ],
      },
    ],
  },
  {
    slug: 'air-duct', title: 'Air Duct', label: 'Duct cleaning & indoor air', image: '/images/air-ducts.jpg',
    imageAlt: 'Exposed metal ventilation ducts and connections inside a building', imagePosition: 'center 50%',
    short: 'Air duct cleaning and indoor air quality help for dusty vents and stale rooms.',
    heroTitle: 'Air duct cleaning and indoor air quality.',
    intro: 'Your furnace and AC push air through the same ducts all year. We inspect them, tell you honestly whether cleaning will help, and explain the options for the air you breathe.',
    servicesTitle: 'Duct cleaning and indoor air quality.',
    signsTitle: 'Signs your ducts need a look.',
    signs: ['Dust building up around the vents', 'Weak airflow in certain rooms', 'A musty smell when the system starts', 'More dust on surfaces soon after cleaning', 'Visible debris inside the registers', 'Recent renovation work in the home'],
    note: { title: 'We inspect before we recommend cleaning', text: 'Not every home needs its ducts cleaned. We inspect first, and if cleaning will not make a difference we tell you so.' },
    faqs: [
      { q: 'How often should air ducts be cleaned?', a: 'There is no fixed schedule. It depends on the home, pets, renovation work, and what an inspection shows.' },
      { q: 'Will duct cleaning lower my energy bill?', a: 'It can help airflow where ducts are heavily blocked, but we do not promise savings. Leaks and a dirty filter often matter more.' },
      { q: 'Will I know the price before the work starts?', a: 'Yes. We inspect the ductwork, explain what we found, and give you the price. Work starts only after you agree.' },
    ],
    services: [
      {
        slug: 'air-duct-cleaning', title: 'Air Duct Cleaning', label: 'Ducts, vents, and registers', image: '/images/air-ducts.jpg',
        imageAlt: 'Exposed metal ventilation ducts and connections inside a building', imagePosition: 'center 50%',
        short: 'Inspection and cleaning of supply and return ducts, vents, and registers.',
        intro: 'Dust and debris settle in ductwork over the years. We inspect the accessible ducts, show you their condition, and clean them where it will make a difference.',
        includes: ['Inspection of accessible ductwork', 'Cleaning of supply and return ducts', 'Vent and register cleaning', 'A check for visible leaks and loose connections'],
        signs: ['Visible dust around the registers', 'Weak airflow in particular rooms', 'A musty smell from the vents', 'Recent construction or renovation'],
        faqs: [
          { q: 'Will all my ductwork need replacing?', a: 'Rarely. Cleaning, sealing, or a small repair is usually enough. We recommend replacement only where the ducts are damaged.' },
          { q: 'How long does duct cleaning take?', a: 'It depends on the size of the home and the number of vents. We give you an estimate of the time with the price.' },
        ],
      },
      {
        slug: 'indoor-air-quality', title: 'Indoor Air Quality', label: 'Filters, humidity, ventilation', image: '/images/indoor-air-quality.jpg',
        imageAlt: 'Air purifier with a circular air outlet in a furnished room', imagePosition: 'center 68%',
        short: 'Filtration, humidity, and ventilation options for the air in your home.',
        intro: 'We look at filtration, humidity, and ventilation in your home, then explain which changes are worth making.',
        includes: ['A conversation about your indoor air concerns', 'Filter and system compatibility review', 'Humidifier and dehumidifier options', 'Ventilation and air purification options'],
        signs: ['Indoor air feels stale or stuffy', 'Air is too dry in winter or too damp in summer', 'You are comparing filter or purifier options', 'Allergy symptoms feel worse indoors'],
        faqs: [
          { q: 'Do I need an air purifier?', a: 'It depends on the problem. A better filter, more ventilation, or humidity control may do more. We help you compare them.' },
          { q: 'Can a better filter damage my system?', a: 'A filter that is too restrictive can reduce airflow. We check what your system can handle before recommending one.' },
        ],
      },
    ],
  },
]

export const categories = groups.map(group => ({
  ...group,
  path: '/' + group.slug,
  services: group.services.map(service => ({ ...service, category: group.slug, path: '/' + group.slug + '/' + service.slug })),
}))
export const services = categories.flatMap(category => category.services)
export const categoryBySlug = (slug) => categories.find(category => category.slug === slug)
export const serviceBySlug = (slug) => services.find(service => service.slug === slug)
