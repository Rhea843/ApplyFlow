import { z } from 'zod';

const companyIndustries = [
  'Technology',
  'Finance & Banking',
  'Healthcare',
  'Education',
  'Government & Public Sector',
  'Media & Entertainment',
  'Retail & E-commerce',
  'Manufacturing',
  'Telecommunications',
  'Real Estate & Construction',
  'Consulting & Professional Services',
  'Logistics & Transportation',
  'Energy & Utilities',
  'Hospitality & Tourism',
  'Agriculture',
  'Other'
];

export const createCompanyValidator = z.object({
  name: z.string().trim().min(1, 'Company name is required'),
  website: z.string().trim().pipe(z.url()).optional(),
  location : z.string().trim().optional(),
  industry: z.enum(companyIndustries, {
   error: 'Please select a valid industry'
  }),
});

export const updateCompanyValidator = z.object({
  name: z.string().trim().min(1).optional(),
  website: z.string().trim().pipe(z.url()).optional(),
  location : z.string().trim().optional(),
  industry: z.enum(companyIndustries, {
   error: 'Please select a valid industry'
 }).optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided'
});