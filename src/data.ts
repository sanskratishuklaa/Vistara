import {
  BadgeIndianRupee,
  BriefcaseBusiness,
  Building2,
  Code2,
  Factory,
  FileCheck2,
  House,
  Landmark,
  ReceiptText,
  Rocket,
  Scale,
  ShoppingBag,
  Store,
  TrendingUp,
} from 'lucide-react'

export const firm = {
  name: 'Vistara Advisors',
  type: 'Chartered Accountants',
  founder: '[CA Name]',
  established: '[Establishment Year]',
  frn: '[ICAI Firm Registration Number]',
  address: '[Complete Office Address]',
  city: '[City]',
  state: '[State]',
  country: 'India',
  phone: '[Phone Number]',
  email: '[Official Email]',
  website: '[Domain]',
  hours: '[Office Working Hours]',
  maps: '#',
  linkedin: '#',
}

export const services = [
  {
    title: 'Audit & Assurance',
    short: 'Structured assurance engagements based on applicable professional standards.',
    icon: FileCheck2,
    items: ['Statutory Audit', 'Internal Audit', 'Tax Audit', 'Internal Financial Controls'],
  },
  {
    title: 'Direct Taxation',
    short: 'Support for tax compliance, documentation and professional representation.',
    icon: ReceiptText,
    items: ['Income Tax Compliance', 'Tax Return Preparation', 'Tax Planning', 'Tax Representation'],
  },
  {
    title: 'GST & Indirect Tax',
    short: 'Practical assistance across GST processes and regulatory records.',
    icon: Landmark,
    items: ['GST Registration', 'GST Return Compliance', 'GST Advisory', 'GST Reconciliation'],
  },
  {
    title: 'Accounting & Bookkeeping',
    short: 'Reliable financial records and reporting for informed operational decisions.',
    icon: BadgeIndianRupee,
    items: ['Financial Statements', 'Accounting Management', 'Reconciliation', 'MIS Reporting'],
  },
  {
    title: 'Corporate & Regulatory',
    short: 'Professional support for company and statutory compliance requirements.',
    icon: Building2,
    items: ['ROC Compliance', 'Company Incorporation', 'Statutory Compliance', 'Corporate Documentation'],
  },
  {
    title: 'Financial Advisory',
    short: 'Clear financial analysis for planning and business evaluation.',
    icon: TrendingUp,
    items: ['Financial Planning', 'Business Analysis', 'Budgeting', 'Financial Reporting'],
  },
  {
    title: 'Business Consultancy',
    short: 'Advice aligned with the structure and operating needs of a business.',
    icon: BriefcaseBusiness,
    items: ['Business Structuring', 'Startup Compliance', 'Management Consultancy', 'Process Improvement'],
  },
  {
    title: 'Other Professional Services',
    short: 'Additional services subject to professional scope and applicability.',
    icon: Scale,
    items: ['Payroll Compliance', 'Due Diligence', 'Regulatory Support', 'Other Applicable Services'],
  },
]

export const industries = [
  { name: 'Manufacturing', icon: Factory },
  { name: 'Retail & Trading', icon: ShoppingBag },
  { name: 'Real Estate', icon: House },
  { name: 'Information Technology', icon: Code2 },
  { name: 'Professional Services', icon: BriefcaseBusiness },
  { name: 'Startups', icon: Rocket },
  { name: 'Small & Medium Enterprises', icon: Store },
  { name: 'Corporate Businesses', icon: Building2 },
]

export const approach = [
  ['01', 'Understand', 'Review the engagement requirements and the information available.'],
  ['02', 'Examine', 'Assess financial records, processes and applicable requirements.'],
  ['03', 'Evaluate', 'Apply professional judgement based on relevant facts and standards.'],
  ['04', 'Document', 'Prepare the required workpapers, filings or financial documentation.'],
  ['05', 'Support', 'Provide continued professional support for follow-up requirements.'],
]

export const articles = [
  {
    id: 1,
    title: 'Understanding the Purpose of a Tax Audit',
    category: 'Income Tax',
    date: 'Demo · 12 June 2026',
    excerpt: 'A general introduction to when tax audits are required and how records are examined.',
  },
  {
    id: 2,
    title: 'A Practical GST Reconciliation Checklist',
    category: 'GST',
    date: 'Demo · 28 May 2026',
    excerpt: 'Key areas to review when reconciling outward supplies and input tax records.',
  },
  {
    id: 3,
    title: 'Building a Reliable Month-End Close',
    category: 'Accounting',
    date: 'Demo · 10 May 2026',
    excerpt: 'An overview of controls that support timely and accurate financial reporting.',
  },
  {
    id: 4,
    title: 'Internal Controls for Growing Businesses',
    category: 'Audit',
    date: 'Demo · 22 April 2026',
    excerpt: 'How businesses can structure approvals, documentation and periodic reviews.',
  },
  {
    id: 5,
    title: 'Corporate Filings: Maintaining a Compliance Calendar',
    category: 'Corporate Law',
    date: 'Demo · 08 April 2026',
    excerpt: 'A framework for tracking statutory and corporate filing responsibilities.',
  },
  {
    id: 6,
    title: 'Financial Information for Management Decisions',
    category: 'Finance',
    date: 'Demo · 19 March 2026',
    excerpt: 'How management information can support operational planning and oversight.',
  },
]
