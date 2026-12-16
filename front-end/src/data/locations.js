export const COUNTRY_CITY_MAP = {
  "United Kingdom": ["Bury", "Manchester", "Birmingham", "London", "Blackburn", "Bolton", "Leicester", "Dewsbury", "Other"],
  "United States": ["New York", "Chicago", "Houston", "Dallas", "Los Angeles", "Detroit", "Atlanta", "Other"],
  "Canada": ["Toronto", "Mississauga", "Montreal", "Calgary", "Ottawa", "Vancouver", "Other"],
  "Pakistan": ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Multan", "Other"],
  "India": ["Mumbai", "Delhi", "Hyderabad", "Bangalore", "Chennai", "Other"],
  "South Africa": ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Other"],
  "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Other"],
  "United Arab Emirates": ["Dubai", "Abu Dhabi", "Sharjah", "Other"],
  "Other": ["Other"],
};

export const COUNTRIES = Object.keys(COUNTRY_CITY_MAP);

export const COUNTRY_DIAL_CODES = [
  { code: "+1", label: "+1 (US/Canada)" },
  { code: "+44", label: "+44 (UK)" },
  { code: "+27", label: "+27 (South Africa)" },
  { code: "+61", label: "+61 (Australia)" },
  { code: "+91", label: "+91 (India)" },
  { code: "+92", label: "+92 (Pakistan)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+966", label: "+966 (Saudi Arabia)" },
  { code: "+880", label: "+880 (Bangladesh)" },
  { code: "+60", label: "+60 (Malaysia)" },
  { code: "+62", label: "+62 (Indonesia)" },
  { code: "+90", label: "+90 (Turkey)" },
  { code: "+20", label: "+20 (Egypt)" },
  { code: "+234", label: "+234 (Nigeria)" },
  { code: "+254", label: "+254 (Kenya)" },
  { code: "+353", label: "+353 (Ireland)" },
  { code: "+49", label: "+49 (Germany)" },
  { code: "+33", label: "+33 (France)" },
  { code: "+31", label: "+31 (Netherlands)" },
  { code: "+64", label: "+64 (New Zealand)" },
];

export const COUNTRY_TO_DIAL_CODE = {
  "United Kingdom": "+44",
  "United States": "+1",
  "Canada": "+1",
  "Pakistan": "+92",
  "India": "+91",
  "South Africa": "+27",
  "Australia": "+61",
  "United Arab Emirates": "+971",
};
