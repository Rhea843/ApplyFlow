export const getCompanies = async (token) => {
  const response = await fetch('/api/companies', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

   if (!response.ok) {
    throw new Error(result.message || 'Error fetching companies');
  }

  return result.data;
};

export const createCompany = async ({ companyData, token }) => {
  const response = await fetch('/api/companies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(companyData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Error creating company');
  }

  return result.data;

};

export const deleteCompany = async (id, token) => {
  const response = await fetch(`/api/companies/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

   if (!response.ok) {
    throw new Error(data.message || 'Error deleting company');
  }

  return data;
};

export const updateCompany = async ({ id, companyData, token }) => {
  const response = await fetch(`/api/companies/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(companyData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Error editing company');
  }

  return result.data;
};
