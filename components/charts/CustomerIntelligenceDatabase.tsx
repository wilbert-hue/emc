'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  sNo: number
  customerPlantOrganizationName: string
  parentGroupHoldingCompany: string
  country: string
  cityIndustrialCluster: string
  endUseIndustry: string
  facilityType: string
  // EMC Testing Information
  primaryTestType: string
  complianceScope: string
  keyStandards: string
  annualTestVolume: string
  // Contact Details
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Needs & Pain Points
  primaryNeedFocus: string
  keyTestingNeeds: string
  keyCertificationNeeds: string
  // Purchasing Behaviour (for Proposition 3)
  decisionMakers: string
  currentSupplierSetup: string
  currentTestingModel: string
  // Opportunity & Project Status (for Proposition 3)
  priorityLevel: string
  expectedOpportunitySize: string
  plannedProjects: string
  // CMI Insights (for Proposition 3)
  customerBenchmarkingSummary: string
}

// Sample data for EMC Testing Industry - Europe
const sampleCustomerData: CustomerData[] = [
  {
    sNo: 1,
    customerPlantOrganizationName: 'Siemens AG - Erlangen R&D Center',
    parentGroupHoldingCompany: 'Siemens AG',
    country: 'Germany',
    cityIndustrialCluster: 'Erlangen Technology Park',
    endUseIndustry: 'Industrial & Automation',
    facilityType: 'R&D / Product Development',
    primaryTestType: 'Emissions & Immunity Testing',
    complianceScope: 'Full Compliance + CE Marking',
    keyStandards: 'EN 61000-6-2/4, EN 55011',
    annualTestVolume: '350+ tests / year',
    keyContactPerson: 'Klaus Weber',
    designation: 'VP EMC Engineering',
    emailAddress: 'k.weber@siemens.com',
    phoneNumber: '+49 89 636 0',
    linkedInProfile: 'linkedin.com/in/klausweber',
    websiteUrl: 'www.siemens.com',
    primaryNeedFocus: 'Both',
    keyTestingNeeds: 'Conducted/radiated emissions, ESD, surge immunity',
    keyCertificationNeeds: 'CE marking, IEC CB scheme, multi-market approval',
    decisionMakers: 'VP Engineering, EMC Lab Manager, Global Procurement',
    currentSupplierSetup: 'In-house lab + external overflow',
    currentTestingModel: 'Mixed (In-house + outsourced)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€500K+/yr)',
    plannedProjects: 'New PLC platform launch, Industry 4.0 devices',
    customerBenchmarkingSummary: 'Top-tier strategic account - high volume'
  },
  {
    sNo: 2,
    customerPlantOrganizationName: 'Robert Bosch GmbH - Automotive Division',
    parentGroupHoldingCompany: 'Robert Bosch GmbH',
    country: 'Germany',
    cityIndustrialCluster: 'Stuttgart Automotive Cluster',
    endUseIndustry: 'Automotive & E-Mobility',
    facilityType: 'Automotive R&D Center',
    primaryTestType: 'Automotive EMC & Specialized Testing',
    complianceScope: 'Full Compliance + OEM Approval',
    keyStandards: 'CISPR 25, ISO 11452, ECE R10',
    annualTestVolume: '500+ tests / year',
    keyContactPerson: 'Hans Mueller',
    designation: 'Director EMC Testing',
    emailAddress: 'h.mueller@bosch.com',
    phoneNumber: '+49 711 811 0',
    linkedInProfile: 'linkedin.com/in/hansmueller',
    websiteUrl: 'www.bosch.com',
    primaryNeedFocus: 'Testing',
    keyTestingNeeds: 'Automotive EMC, EV drivetrain EMI, ADAS sensor immunity',
    keyCertificationNeeds: 'OEM type approval, ECE R10, global homologation',
    decisionMakers: 'Director EMC, Central Engineering, Procurement',
    currentSupplierSetup: 'In-house + approved external labs',
    currentTestingModel: 'Mixed (capacity overflow outsourced)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€750K+/yr)',
    plannedProjects: 'EV platform qualification, ADAS module launch',
    customerBenchmarkingSummary: 'Premium automotive - highest complexity'
  },
  {
    sNo: 3,
    customerPlantOrganizationName: 'Philips Healthcare - Best Campus',
    parentGroupHoldingCompany: 'Koninklijke Philips N.V.',
    country: 'Netherlands',
    cityIndustrialCluster: 'Eindhoven High Tech Campus',
    endUseIndustry: 'Medical Devices',
    facilityType: 'Medical Device R&D',
    primaryTestType: 'Medical Device EMC',
    complianceScope: 'Full Compliance + FDA/MDR',
    keyStandards: 'IEC 60601-1-2 4th Ed, EN 55011',
    annualTestVolume: '180+ tests / year',
    keyContactPerson: 'Jan de Vries',
    designation: 'Head of Regulatory Affairs',
    emailAddress: 'j.devries@philips.com',
    phoneNumber: '+31 20 59 77 777',
    linkedInProfile: 'linkedin.com/in/jandevries',
    websiteUrl: 'www.philips.com',
    primaryNeedFocus: 'Certification',
    keyTestingNeeds: 'Medical EMC immunity, wireless coexistence, MRI compatibility',
    keyCertificationNeeds: 'MDR technical file, FDA 510(k) support, CB certificate',
    decisionMakers: 'Regulatory Affairs Head, Quality VP, Program Manager',
    currentSupplierSetup: 'Validated external test partners',
    currentTestingModel: 'Outsourced (validated partners)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€400K+/yr)',
    plannedProjects: 'MDR transition, new patient monitor platform',
    customerBenchmarkingSummary: 'High-value medical device customer'
  },
  {
    sNo: 4,
    customerPlantOrganizationName: 'Stellantis - Poissy Technical Center',
    parentGroupHoldingCompany: 'Stellantis N.V.',
    country: 'France',
    cityIndustrialCluster: 'Paris Automotive Region',
    endUseIndustry: 'Automotive & E-Mobility',
    facilityType: 'Vehicle Engineering Center',
    primaryTestType: 'Full Vehicle & Component EMC',
    complianceScope: 'Full Compliance + Type Approval',
    keyStandards: 'CISPR 12, CISPR 25, ECE R10',
    annualTestVolume: '400+ tests / year',
    keyContactPerson: 'Pierre Dubois',
    designation: 'EMC Validation Lead',
    emailAddress: 'p.dubois@stellantis.com',
    phoneNumber: '+33 1 41 42 10 00',
    linkedInProfile: 'linkedin.com/in/pierredubois',
    websiteUrl: 'www.stellantis.com',
    primaryNeedFocus: 'Both',
    keyTestingNeeds: 'Full vehicle EMC, EV powertrain emissions, component qualification',
    keyCertificationNeeds: 'ECE type approval, multi-brand platform certification',
    decisionMakers: 'EMC Lead, Vehicle Integration VP, Central Procurement',
    currentSupplierSetup: 'Approved supplier panel',
    currentTestingModel: 'Mixed (in-house chamber + external)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Large (€600K+/yr)',
    plannedProjects: 'BEV platform launch, supplier EMC qualification',
    customerBenchmarkingSummary: 'Major OEM - multi-brand high volume'
  },
  {
    sNo: 5,
    customerPlantOrganizationName: 'Dyson Technology Ltd - Malmesbury HQ',
    parentGroupHoldingCompany: 'Dyson Ltd',
    country: 'U.K.',
    cityIndustrialCluster: 'Wiltshire Technology Corridor',
    endUseIndustry: 'Consumer Electronics & Appliances',
    facilityType: 'Product Development Center',
    primaryTestType: 'Emissions Testing & Pre-Compliance',
    complianceScope: 'Full Compliance + Global Market Access',
    keyStandards: 'EN 55014-1/2, EN 61000-3-2, FCC Part 15',
    annualTestVolume: '120+ tests / year',
    keyContactPerson: 'James Thompson',
    designation: 'Head of Product Compliance',
    emailAddress: 'j.thompson@dyson.com',
    phoneNumber: '+44 1666 827 000',
    linkedInProfile: 'linkedin.com/in/jamesthompson',
    websiteUrl: 'www.dyson.com',
    primaryNeedFocus: 'Both',
    keyTestingNeeds: 'High-speed motor EMI, Wi-Fi/BT coexistence, harmonic emissions',
    keyCertificationNeeds: 'CE, UKCA, FCC, multi-market certification bundles',
    decisionMakers: 'Compliance Head, Engineering Director, Procurement',
    currentSupplierSetup: 'Dual-source test labs',
    currentTestingModel: 'Outsourced (pre-compliance in-house)',
    priorityLevel: 'High',
    expectedOpportunitySize: 'Medium (€200-400K/yr)',
    plannedProjects: 'New product launches, smart home IoT integration',
    customerBenchmarkingSummary: 'Innovation-driven, fast product cycles'
  }
]

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Preposition 1 Table - Customer Information + Contact Details
  const renderPreposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={4} className="bg-[#C4D7A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              EMC Testing Profile
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Facility Type</th>
            {/* EMC Testing Profile */}
            <th className="bg-[#E0EDCC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Primary Test Type</th>
            <th className="bg-[#E0EDCC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Compliance Scope</th>
            <th className="bg-[#E0EDCC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Key Standards</th>
            <th className="bg-[#E0EDCC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[120px]">Annual Test Volume</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">Phone Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website URL</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {/* Customer Information */}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              {/* EMC Testing Profile */}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryTestType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.complianceScope}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyStandards}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualTestVolume}</td>
              {/* Contact Details */}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Preposition 2 Table - Customer Information + Contact Details + Needs & Pain Points
  const renderPreposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#A0D2A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              EMC Testing Needs & Pain Points
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Facility Type</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">Phone Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website URL</th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Primary Need Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Testing / Certification / Both)</div>
            </th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Key Testing Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(emissions, immunity, ESD, surge, automotive EMC, etc.)</div>
            </th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Certification Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(CE, UKCA, FCC, type approval, CB scheme, etc.)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryNeedFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyTestingNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyCertificationNeeds}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Preposition 3 Table - Full EMC Customer Intelligence
  const renderPreposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#A0D2A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              EMC Testing Needs & Pain Points
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour
            </th>
            <th colSpan={3} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Opportunity & Project Status
            </th>
            <th colSpan={1} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer / Organization Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Parent Group / Holding Company</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[100px]">Country</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">City / Industrial Cluster</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">End-use Industry</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Facility Type</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Designation / Department</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">Phone Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website URL</th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Primary Need Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Testing / Certification / Both)</div>
            </th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Key Testing Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(emissions, immunity, ESD, surge, automotive EMC, etc.)</div>
            </th>
            <th className="bg-[#C8E6C8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Certification Needs</div>
              <div className="font-normal text-[10px] text-gray-600">(CE, UKCA, FCC, type approval, CB scheme, etc.)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Decision Makers</div>
              <div className="font-normal text-[10px] text-gray-600">(EMC manager, compliance head, procurement, etc.)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Current Supplier Setup</div>
              <div className="font-normal text-[10px] text-gray-600">(in-house lab / external lab / multi-vendor / sole-source)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Current Testing Model</div>
              <div className="font-normal text-[10px] text-gray-600">(in-house / outsourced / mixed)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Priority Level</div>
              <div className="font-normal text-[10px] text-gray-600">(Low / Medium / High)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Expected Opportunity Size</div>
              <div className="font-normal text-[10px] text-gray-600">(annual testing spend range)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Planned Projects / Triggers</div>
              <div className="font-normal text-[10px] text-gray-600">(new product, regulatory change, EV launch, etc.)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential / Peer Group)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerPlantOrganizationName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.parentGroupHoldingCompany}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.country}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cityIndustrialCluster}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.endUseIndustry}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryNeedFocus}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyTestingNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyCertificationNeeds}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.decisionMakers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.currentSupplierSetup}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.currentTestingModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.priorityLevel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.expectedOpportunitySize}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.plannedProjects}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarkingSummary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Preposition
        title="Proposition 1 - Basic"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderPreposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 - Advanced"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderPreposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderPreposition3Table()}
      </Preposition>
    </div>
  )
}
