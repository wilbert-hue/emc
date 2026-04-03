'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Search, Download } from 'lucide-react'

// Column definitions per proposition
interface ColumnGroup {
  parent: string
  columns: { key: string; label: string }[]
}

const PROPOSITION_1_COLUMNS: ColumnGroup[] = [
  {
    parent: 'Customer Information',
    columns: [
      { key: 'customerName', label: 'Customer Name / Company Name' },
      { key: 'businessOverview', label: 'Business Overview' },
      { key: 'industryVertical', label: 'Industry Vertical' },
      { key: 'coreProductFocus', label: 'Core Product / System Focus' },
      { key: 'totalRevenue', label: 'Total Annual Revenue (US$ Mn)' },
      { key: 'customerSize', label: 'Customer Size / Scale' },
    ],
  },
  {
    parent: 'Contact Details',
    columns: [
      { key: 'contactPerson', label: 'Key Contact Person' },
      { key: 'designation', label: 'Designation / Role' },
      { key: 'email', label: 'Email Address' },
      { key: 'phone', label: 'Phone / WhatsApp' },
      { key: 'linkedin', label: 'LinkedIn Profile' },
      { key: 'website', label: 'Website URL' },
    ],
  },
]

const PROPOSITION_2_COLUMNS: ColumnGroup[] = [
  ...PROPOSITION_1_COLUMNS,
  {
    parent: 'EMC Testing Drivers (Europe-Specific)',
    columns: [
      { key: 'outsourcingCriteria', label: 'Key EMC Testing Criteria' },
      { key: 'painPoints', label: 'Core Compliance Pain Points' },
      { key: 'embeddedVsMechanical', label: 'Pre-Compliance vs Full Compliance (%)' },
      { key: 'outsourcingTriggers', label: 'Testing Triggers' },
      { key: 'budgetOwnership', label: 'Testing Budget Ownership' },
    ],
  },
  {
    parent: 'Outsourcing Behaviour Metrics',
    columns: [
      { key: 'procurementModel', label: 'Procurement Model' },
      { key: 'vendorCriteria', label: 'Vendor Selection Criteria' },
      { key: 'engagementModel', label: 'Preferred Engagement Model' },
      { key: 'outsourcingGeo', label: 'Preferred Outsourcing Geography' },
    ],
  },
]

const PROPOSITION_3_COLUMNS: ColumnGroup[] = [
  ...PROPOSITION_2_COLUMNS,
  {
    parent: 'Solution Requirements',
    columns: [
      { key: 'solutionType', label: 'Preferred Solution Type' },
      { key: 'deploymentModel', label: 'Preferred Deployment Model' },
      { key: 'performanceExpectations', label: 'Performance Expectations' },
    ],
  },
  {
    parent: 'CMI Insights',
    columns: [
      { key: 'benchmarkingSummary', label: 'Customer Benchmarking Summary' },
      { key: 'cmiComments', label: 'Additional Comments / Notes by CMI Team' },
    ],
  },
]

const SAMPLE_DATA: Record<string, string>[] = [
  { sNo: '1', customerName: 'Siemens AG', businessOverview: 'Global industrial manufacturing & automation conglomerate', industryVertical: 'Industrial & Automation', coreProductFocus: 'PLCs, Drives, Industrial IoT Devices', totalRevenue: '87,000', customerSize: 'Large Enterprise', contactPerson: 'Klaus Weber', designation: 'VP EMC Engineering', email: 'k.weber@siemens.com', phone: '+49 89 636 0', linkedin: 'linkedin.com/in/klausweber', website: 'www.siemens.com', outsourcingCriteria: 'CE Marking, IEC 61000 compliance', painPoints: 'Long certification lead times, multi-standard compliance', embeddedVsMechanical: '40 / 60', outsourcingTriggers: 'New product launch, EU regulatory update', budgetOwnership: 'R&D Division', procurementModel: 'Preferred vendor panel', vendorCriteria: 'Accreditation, turnaround time, proximity', engagementModel: 'Framework agreement', outsourcingGeo: 'Germany, Nordics', solutionType: 'Full compliance + certification', deploymentModel: 'In-Lab Testing', performanceExpectations: 'First-pass rate >90%, 5-day turnaround', benchmarkingSummary: 'Top-tier customer, high volume repeat testing', cmiComments: 'Strategic account - expand scope to automotive division' },
  { sNo: '2', customerName: 'Robert Bosch GmbH', businessOverview: 'Automotive parts, power tools, and IoT solutions', industryVertical: 'Automotive & E-Mobility', coreProductFocus: 'ECUs, Sensors, EV Chargers', totalRevenue: '91,600', customerSize: 'Large Enterprise', contactPerson: 'Hans Mueller', designation: 'Director EMC Testing', email: 'h.mueller@bosch.com', phone: '+49 711 811 0', linkedin: 'linkedin.com/in/hansmueller', website: 'www.bosch.com', outsourcingCriteria: 'CISPR 25, ISO 11452 compliance', painPoints: 'Automotive EMC complexity, EV-specific standards', embeddedVsMechanical: '30 / 70', outsourcingTriggers: 'EV platform development, ADAS integration', budgetOwnership: 'Central Engineering', procurementModel: 'Multi-vendor competitive', vendorCriteria: 'Automotive expertise, IATF 16949', engagementModel: 'Project-based with retainer', outsourcingGeo: 'Germany, France', solutionType: 'Automotive EMC full suite', deploymentModel: 'Hybrid (In-Lab + On-Site)', performanceExpectations: 'OEM-level reporting, PPAP support', benchmarkingSummary: 'Premium automotive customer, high complexity', cmiComments: 'Key growth account for automotive EMC segment' },
  { sNo: '3', customerName: 'Philips N.V.', businessOverview: 'Health technology and consumer electronics', industryVertical: 'Medical Devices', coreProductFocus: 'MRI Systems, Patient Monitors, Ultrasound', totalRevenue: '18,200', customerSize: 'Large Enterprise', contactPerson: 'Jan de Vries', designation: 'Head of Regulatory Affairs', email: 'j.devries@philips.com', phone: '+31 20 59 77 777', linkedin: 'linkedin.com/in/jandevries', website: 'www.philips.com', outsourcingCriteria: 'IEC 60601-1-2, FDA EMC requirements', painPoints: 'Medical device EMC stringency, global harmonization', embeddedVsMechanical: '25 / 75', outsourcingTriggers: 'MDR compliance deadline, new device class', budgetOwnership: 'Quality & Regulatory', procurementModel: 'Sole-source for critical devices', vendorCriteria: 'Medical device accreditation, GMP awareness', engagementModel: 'Long-term partnership', outsourcingGeo: 'Germany, U.K.', solutionType: 'Medical EMC + risk assessment', deploymentModel: 'In-Lab Testing', performanceExpectations: 'IEC 60601 expertise, notified body liaison', benchmarkingSummary: 'High-value medical device customer', cmiComments: 'Upsell opportunity for MDR transition support' },
  { sNo: '4', customerName: 'Ericsson AB', businessOverview: 'Telecom infrastructure and 5G network equipment', industryVertical: 'Telecom & IoT', coreProductFocus: '5G Base Stations, Radio Units, IoT Gateways', totalRevenue: '26,800', customerSize: 'Large Enterprise', contactPerson: 'Erik Lindgren', designation: 'EMC Manager', email: 'e.lindgren@ericsson.com', phone: '+46 10 719 0000', linkedin: 'linkedin.com/in/eriklindgren', website: 'www.ericsson.com', outsourcingCriteria: 'EN 301 489, ETSI standards', painPoints: '5G mmWave testing gaps, site-specific EMC', embeddedVsMechanical: '35 / 65', outsourcingTriggers: '5G rollout, spectrum allocation changes', budgetOwnership: 'Product Development', procurementModel: 'Global framework agreement', vendorCriteria: 'RF expertise, 5G test capability', engagementModel: 'Retainer + project-based', outsourcingGeo: 'Nordics, U.K.', solutionType: 'RF & EMC testing suite', deploymentModel: 'Hybrid (Lab + On-Site)', performanceExpectations: 'Sub-6GHz and mmWave capability', benchmarkingSummary: 'Key telecom customer, growing 5G demand', cmiComments: 'Expand into IoT device testing pipeline' },
  { sNo: '5', customerName: 'Stellantis N.V.', businessOverview: 'Multinational automotive manufacturer', industryVertical: 'Automotive & E-Mobility', coreProductFocus: 'EV Platforms, ADAS, Infotainment Systems', totalRevenue: '189,500', customerSize: 'Large Enterprise', contactPerson: 'Pierre Dubois', designation: 'EMC Validation Lead', email: 'p.dubois@stellantis.com', phone: '+33 1 41 42 10 00', linkedin: 'linkedin.com/in/pierredubois', website: 'www.stellantis.com', outsourcingCriteria: 'CISPR 12/25, ECE R10', painPoints: 'EV drivetrain EMI, multi-brand platform testing', embeddedVsMechanical: '20 / 80', outsourcingTriggers: 'EV transition, platform consolidation', budgetOwnership: 'Vehicle Engineering', procurementModel: 'Approved supplier list', vendorCriteria: 'Automotive OEM experience, capacity', engagementModel: 'Annual contract', outsourcingGeo: 'France, Italy, Germany', solutionType: 'Full vehicle + component EMC', deploymentModel: 'In-Lab Testing', performanceExpectations: 'OEM test plans, full vehicle chamber', benchmarkingSummary: 'Major automotive OEM, high volume', cmiComments: 'Cross-sell EV-specific testing packages' },
  { sNo: '6', customerName: 'ABB Ltd', businessOverview: 'Electrification, robotics, and automation technology', industryVertical: 'Industrial & Automation', coreProductFocus: 'Drives, Robotics, EV Chargers', totalRevenue: '32,200', customerSize: 'Large Enterprise', contactPerson: 'Anna Bergstrom', designation: 'Compliance Engineer Lead', email: 'a.bergstrom@abb.com', phone: '+41 43 317 7111', linkedin: 'linkedin.com/in/annabergstrom', website: 'www.abb.com', outsourcingCriteria: 'EN 61800, EN 55011', painPoints: 'Variable speed drive EMC, harmonic standards', embeddedVsMechanical: '45 / 55', outsourcingTriggers: 'New product portfolio, updated EN standards', budgetOwnership: 'Product Compliance Team', procurementModel: 'Preferred vendor', vendorCriteria: 'Industrial power electronics expertise', engagementModel: 'Framework agreement', outsourcingGeo: 'Nordics, Germany', solutionType: 'Pre-compliance + full compliance', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Conducted emissions expertise, power quality', benchmarkingSummary: 'Strong industrial customer', cmiComments: 'Growing EV charger testing opportunity' },
  { sNo: '7', customerName: 'Dyson Ltd', businessOverview: 'Consumer technology and home appliances', industryVertical: 'Consumer Electronics & Appliances', coreProductFocus: 'Vacuum Cleaners, Air Purifiers, Hair Dryers', totalRevenue: '7,800', customerSize: 'Mid-Large Enterprise', contactPerson: 'James Thompson', designation: 'Head of Product Compliance', email: 'j.thompson@dyson.com', phone: '+44 1666 827 000', linkedin: 'linkedin.com/in/jamesthompson', website: 'www.dyson.com', outsourcingCriteria: 'EN 55014, EN 55032', painPoints: 'High-speed motor EMI, global market access', embeddedVsMechanical: '50 / 50', outsourcingTriggers: 'New product launch, market expansion', budgetOwnership: 'Engineering Division', procurementModel: 'Dual-source', vendorCriteria: 'Consumer product expertise, speed', engagementModel: 'Project-based', outsourcingGeo: 'U.K.', solutionType: 'Full compliance + international marks', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Fast turnaround, multi-market certification', benchmarkingSummary: 'Innovation-driven consumer brand', cmiComments: 'Potential for bundled global certification services' },
  { sNo: '8', customerName: 'Thales Group', businessOverview: 'Aerospace, defense, and digital security systems', industryVertical: 'Others (Aerospace & Defense, etc.)', coreProductFocus: 'Avionics, Radar Systems, Military Comms', totalRevenue: '19,400', customerSize: 'Large Enterprise', contactPerson: 'Marc Laurent', designation: 'EMC Director - Defense Systems', email: 'm.laurent@thalesgroup.com', phone: '+33 1 57 77 80 00', linkedin: 'linkedin.com/in/marclaurent', website: 'www.thalesgroup.com', outsourcingCriteria: 'MIL-STD-461G, DO-160', painPoints: 'Military EMC stringency, classified programs', embeddedVsMechanical: '15 / 85', outsourcingTriggers: 'Defense contract requirements, platform upgrade', budgetOwnership: 'Program Management Office', procurementModel: 'Cleared facility vendors only', vendorCriteria: 'Security clearance, military standards expertise', engagementModel: 'Contract-specific', outsourcingGeo: 'France, U.K.', solutionType: 'Military/aerospace EMC full suite', deploymentModel: 'On-Site Testing', performanceExpectations: 'MIL-STD compliance, TEMPEST capability', benchmarkingSummary: 'High-value defense customer', cmiComments: 'Niche but high-margin defense segment' },
  { sNo: '9', customerName: 'Schneider Electric SE', businessOverview: 'Energy management and industrial automation', industryVertical: 'Industrial & Automation', coreProductFocus: 'Circuit Breakers, UPS, Building Automation', totalRevenue: '36,400', customerSize: 'Large Enterprise', contactPerson: 'Sophie Martin', designation: 'EMC Test Manager', email: 's.martin@se.com', phone: '+33 1 41 29 70 00', linkedin: 'linkedin.com/in/sophiemartin', website: 'www.se.com', outsourcingCriteria: 'IEC 61000-6 series, EN 50121', painPoints: 'Wide product portfolio, harmonized testing', embeddedVsMechanical: '40 / 60', outsourcingTriggers: 'Portfolio rationalization, standard updates', budgetOwnership: 'Global Quality', procurementModel: 'Global vendor panel', vendorCriteria: 'Multi-site capability, scalability', engagementModel: 'Master service agreement', outsourcingGeo: 'France, Germany, Spain', solutionType: 'Pre-compliance + full compliance', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Batch testing efficiency, consistent reporting', benchmarkingSummary: 'Large portfolio, steady recurring revenue', cmiComments: 'Deepen engagement across product families' },
  { sNo: '10', customerName: 'BMW Group', businessOverview: 'Premium automotive and motorcycle manufacturer', industryVertical: 'Automotive & E-Mobility', coreProductFocus: 'EV Powertrains, ADAS, Connected Car Systems', totalRevenue: '154,600', customerSize: 'Large Enterprise', contactPerson: 'Stefan Braun', designation: 'Senior EMC Engineer', email: 's.braun@bmw.de', phone: '+49 89 382 0', linkedin: 'linkedin.com/in/stefanbraun', website: 'www.bmw.com', outsourcingCriteria: 'BMW GS 95024, CISPR 25', painPoints: 'iDrive EMC, high-voltage component EMI', embeddedVsMechanical: '25 / 75', outsourcingTriggers: 'Neue Klasse EV platform, supplier qualification', budgetOwnership: 'Vehicle Integration', procurementModel: 'Tier-1 test partner', vendorCriteria: 'OEM-specific test plan capability', engagementModel: 'Annual framework', outsourcingGeo: 'Germany', solutionType: 'Component + vehicle-level EMC', deploymentModel: 'Hybrid (Lab + On-Site)', performanceExpectations: 'BMW-specific protocols, same-day reporting', benchmarkingSummary: 'Premium OEM, high complexity testing', cmiComments: 'Target Neue Klasse EV program testing budget' },
  { sNo: '11', customerName: 'Medtronic plc', businessOverview: 'Medical device and therapy solutions', industryVertical: 'Medical Devices', coreProductFocus: 'Pacemakers, Insulin Pumps, Surgical Robots', totalRevenue: '32,400', customerSize: 'Large Enterprise', contactPerson: 'Sarah O\'Brien', designation: 'Regulatory Compliance Manager', email: 's.obrien@medtronic.com', phone: '+353 1 438 1700', linkedin: 'linkedin.com/in/sarahobrien', website: 'www.medtronic.com', outsourcingCriteria: 'IEC 60601-1-2 4th Ed, FDA guidance', painPoints: 'Life-critical device immunity, wireless coexistence', embeddedVsMechanical: '20 / 80', outsourcingTriggers: 'FDA 510(k) submission, MDR transition', budgetOwnership: 'Regulatory Affairs', procurementModel: 'Validated test partners', vendorCriteria: 'Medical device specialization, ISO 17025', engagementModel: 'Long-term validated partnership', outsourcingGeo: 'U.K., Germany', solutionType: 'Medical EMC + wireless coexistence', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Risk-based EMC assessment, FDA-ready reports', benchmarkingSummary: 'Top medical device customer', cmiComments: 'High retention - expand wireless testing scope' },
  { sNo: '12', customerName: 'Vestas Wind Systems', businessOverview: 'Wind turbine manufacturing and energy solutions', industryVertical: 'Others (Aerospace & Defense, etc.)', coreProductFocus: 'Wind Turbines, Power Converters, SCADA', totalRevenue: '15,300', customerSize: 'Large Enterprise', contactPerson: 'Lars Jensen', designation: 'EMC Compliance Engineer', email: 'l.jensen@vestas.com', phone: '+45 97 30 00 00', linkedin: 'linkedin.com/in/larsjensen', website: 'www.vestas.com', outsourcingCriteria: 'EN 61000-6-4, grid code EMC', painPoints: 'High-power converter emissions, grid compatibility', embeddedVsMechanical: '30 / 70', outsourcingTriggers: 'New turbine platform, grid code changes', budgetOwnership: 'Technology R&D', procurementModel: 'Specialist vendor', vendorCriteria: 'High-power testing capability', engagementModel: 'Project-based', outsourcingGeo: 'Nordics, Germany', solutionType: 'High-power EMC testing', deploymentModel: 'On-Site Testing', performanceExpectations: 'MW-scale test capability, field measurements', benchmarkingSummary: 'Niche renewable energy customer', cmiComments: 'Growing segment with energy transition' },
  { sNo: '13', customerName: 'Nokia Oyj', businessOverview: 'Network infrastructure and technology licensing', industryVertical: 'Telecom & IoT', coreProductFocus: '5G RAN, Fixed Networks, IoT Platforms', totalRevenue: '24,900', customerSize: 'Large Enterprise', contactPerson: 'Mikko Virtanen', designation: 'EMC Test Lead', email: 'm.virtanen@nokia.com', phone: '+358 10 44 88 000', linkedin: 'linkedin.com/in/mikkovirtanen', website: 'www.nokia.com', outsourcingCriteria: 'EN 301 489, FCC Part 15/27', painPoints: '5G NR testing complexity, multi-band certification', embeddedVsMechanical: '35 / 65', outsourcingTriggers: '5G deployment acceleration, Open RAN', budgetOwnership: 'Product Engineering', procurementModel: 'Framework agreement', vendorCriteria: 'RF/EMC lab capability, 5G expertise', engagementModel: 'Retainer with project add-ons', outsourcingGeo: 'Nordics, France', solutionType: 'Telecom EMC + RF performance', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Sub-6GHz and mmWave, carrier acceptance', benchmarkingSummary: 'Core telecom customer', cmiComments: 'Private 5G / IoT testing is growth area' },
  { sNo: '14', customerName: 'Miele & Cie. KG', businessOverview: 'Premium domestic and commercial appliances', industryVertical: 'Consumer Electronics & Appliances', coreProductFocus: 'Washing Machines, Dishwashers, Ovens', totalRevenue: '5,400', customerSize: 'Mid-Large Enterprise', contactPerson: 'Thomas Fischer', designation: 'Product Safety Manager', email: 't.fischer@miele.de', phone: '+49 5241 89 0', linkedin: 'linkedin.com/in/thomasfischer', website: 'www.miele.com', outsourcingCriteria: 'EN 55014-1/2, EN 61000-3-2', painPoints: 'Inverter motor EMI, smart home connectivity', embeddedVsMechanical: '55 / 45', outsourcingTriggers: 'Smart appliance launches, Wi-Fi/BT integration', budgetOwnership: 'Product Development', procurementModel: 'Single preferred vendor', vendorCriteria: 'Household appliance expertise, proximity', engagementModel: 'Annual agreement', outsourcingGeo: 'Germany', solutionType: 'Full compliance + wireless modules', deploymentModel: 'In-Lab Testing', performanceExpectations: 'Appliance-specific expertise, fast feedback', benchmarkingSummary: 'Premium appliance brand, steady volume', cmiComments: 'IoT connectivity testing growing rapidly' },
  { sNo: '15', customerName: 'Leonardo S.p.A.', businessOverview: 'Aerospace, defense, and security systems', industryVertical: 'Others (Aerospace & Defense, etc.)', coreProductFocus: 'Helicopters, Radar, Cyber Security Systems', totalRevenue: '15,800', customerSize: 'Large Enterprise', contactPerson: 'Marco Rossi', designation: 'EMC & Environmental Testing Manager', email: 'm.rossi@leonardo.com', phone: '+39 06 324 731', linkedin: 'linkedin.com/in/marcorossi', website: 'www.leonardo.com', outsourcingCriteria: 'MIL-STD-461, DO-160G', painPoints: 'Multi-domain EMC (air/land/sea), TEMPEST', embeddedVsMechanical: '15 / 85', outsourcingTriggers: 'Defense program milestones, export certification', budgetOwnership: 'Engineering & Programs', procurementModel: 'Qualified vendor list', vendorCriteria: 'Defense clearance, DO-160 expertise', engagementModel: 'Program-linked contracts', outsourcingGeo: 'Italy, U.K.', solutionType: 'Military/aerospace EMC', deploymentModel: 'On-Site + In-Lab', performanceExpectations: 'ITAR-compatible, classified environment', benchmarkingSummary: 'Key defense account in Southern Europe', cmiComments: 'Leverage for broader European defense EMC market' },
]

interface PropositionTableProps {
  title: string
  subtitle: string
  columnGroups: ColumnGroup[]
  data: Record<string, string>[]
  accentColor: string
}

function PropositionTable({ title, subtitle, columnGroups, data, accentColor }: PropositionTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const rowsPerPage = 10

  // All flat columns
  const allColumns = columnGroups.flatMap(g => g.columns)

  // Filter data
  const filteredData = data.filter(row =>
    searchTerm === '' ||
    Object.values(row).some(val =>
      val.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0
    const aVal = a[sortColumn] || ''
    const bVal = b[sortColumn] || ''
    const numA = parseFloat(aVal)
    const numB = parseFloat(bVal)
    if (!isNaN(numA) && !isNaN(numB)) {
      return sortDirection === 'asc' ? numA - numB : numB - numA
    }
    return sortDirection === 'asc'
      ? aVal.localeCompare(bVal)
      : bVal.localeCompare(aVal)
  })

  // Paginate
  const totalPages = Math.ceil(sortedData.length / rowsPerPage)
  const paginatedData = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  )

  const handleSort = (key: string) => {
    if (sortColumn === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortColumn(key)
      setSortDirection('asc')
    }
  }

  // Compute column spans for parent headers
  const parentHeaders: { parent: string; colSpan: number; color: string }[] = []
  const groupColors = [
    'bg-blue-600', 'bg-teal-600', 'bg-purple-600',
    'bg-amber-600', 'bg-rose-600', 'bg-indigo-600',
  ]
  // Add S.No. parent header
  parentHeaders.push({ parent: 'S.No.', colSpan: 1, color: 'bg-gray-700' })
  columnGroups.forEach((group, idx) => {
    parentHeaders.push({
      parent: group.parent,
      colSpan: group.columns.length,
      color: groupColors[idx % groupColors.length],
    })
  })

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div
        className="px-5 py-4 border-b border-gray-200 rounded-t-lg"
        style={{ backgroundColor: accentColor }}
      >
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-white/80 mt-0.5">{subtitle}</p>
      </div>

      {/* Toolbar */}
      <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search across all columns..."
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1) }}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-xs text-gray-500">
          {filteredData.length} of {data.length} records
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Parent header row */}
          <thead>
            <tr>
              {parentHeaders.map((ph, idx) => (
                <th
                  key={idx}
                  colSpan={ph.colSpan}
                  className={`${ph.color} text-white text-xs font-semibold px-3 py-2 text-center border-r border-white/20 whitespace-nowrap`}
                >
                  {ph.parent}
                </th>
              ))}
            </tr>
            {/* Column header row */}
            <tr className="bg-gray-50">
              <th
                className="px-3 py-2 text-left text-xs font-semibold text-gray-700 border-b border-r border-gray-200 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('sNo')}
              >
                S.No.
                {sortColumn === 'sNo' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              {allColumns.map(col => (
                <th
                  key={col.key}
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 border-b border-r border-gray-200 whitespace-nowrap cursor-pointer hover:bg-gray-100 min-w-[150px]"
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  {sortColumn === col.key && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={allColumns.length + 1}
                  className="px-5 py-8 text-center text-gray-500"
                >
                  No records found
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                >
                  <td className="px-3 py-2 text-gray-700 border-r border-gray-100 text-center font-medium">
                    {row.sNo}
                  </td>
                  {allColumns.map(col => (
                    <td
                      key={col.key}
                      className="px-3 py-2 text-gray-700 border-r border-gray-100 whitespace-nowrap max-w-[250px] truncate"
                      title={row[col.key] || ''}
                    >
                      {row[col.key] || '-'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CustomerIntelligencePropositions() {
  const [activeProposition, setActiveProposition] = useState<1 | 2 | 3>(1)

  const propositions = [
    {
      id: 1 as const,
      label: 'Proposition 1 - Basic',
      shortLabel: 'Basic',
      subtitle: 'Customer directory with core business information and contact details',
      columns: PROPOSITION_1_COLUMNS,
      accentColor: '#2563eb',
    },
    {
      id: 2 as const,
      label: 'Proposition 2 - Advance',
      shortLabel: 'Advance',
      subtitle: 'Extended customer insights with outsourcing drivers and behaviour metrics',
      columns: PROPOSITION_2_COLUMNS,
      accentColor: '#0d9488',
    },
    {
      id: 3 as const,
      label: 'Proposition 3 - Premium',
      shortLabel: 'Premium',
      subtitle: 'Comprehensive customer intelligence with solution requirements and CMI insights',
      columns: PROPOSITION_3_COLUMNS,
      accentColor: '#7c3aed',
    },
  ]

  const activeProp = propositions.find(p => p.id === activeProposition)!

  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Customer Intelligence Database
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Europe EMC Testing Market
        </p>
      </div>

      {/* Proposition Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-0">
        {propositions.map(prop => (
          <button
            key={prop.id}
            onClick={() => setActiveProposition(prop.id)}
            className={`
              px-4 py-2.5 text-sm font-medium rounded-t-lg border border-b-0 transition-all
              ${activeProposition === prop.id
                ? 'text-white border-gray-200 -mb-px'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }
            `}
            style={
              activeProposition === prop.id
                ? { backgroundColor: prop.accentColor }
                : undefined
            }
          >
            {prop.label}
          </button>
        ))}
      </div>

      {/* Active Table */}
      <PropositionTable
        title={activeProp.label}
        subtitle={activeProp.subtitle}
        columnGroups={activeProp.columns}
        data={SAMPLE_DATA}
        accentColor={activeProp.accentColor}
      />
    </div>
  )
}
